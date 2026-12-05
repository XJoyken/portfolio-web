import {
  BufferGeometry, Float32BufferAttribute, Group, LineSegments, PerspectiveCamera,
  Points, Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { createTopology } from './topology.js';

const cameraDistance = 5;
const mix = (a, b, t) => a + (b - a) * t;
const phase = (value, start, end) => {
  const ratio = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return ratio * ratio * (3 - 2 * ratio);
};

const positionGLSL = /* glsl */ `
  attribute vec3 lattice;
  attribute vec3 sheets;
  attribute float signalCoordinate;
  attribute float outputNode;
  uniform vec3 morph;
  uniform vec3 outlet;
  uniform float drift;
  uniform vec2 pointer;
  varying float depth;
  varying float signal;

  vec4 project() {
    vec3 shape = mix(position, lattice, morph.x);
    shape = mix(shape, sheets, morph.y);
    float delay = signalCoordinate * 0.22 + abs(shape.y) * 0.07;
    float gather = smoothstep(delay, 1.0, morph.z);
    gather = mix(gather, smoothstep(0.0, 0.7, morph.z), outputNode);
    float arc = sin(gather * 3.14159) * (1.0 - outputNode);
    shape = mix(shape, outlet, gather);
    shape.y += arc * (0.14 + signalCoordinate * 0.18);
    shape.z += arc * (0.23 - signalCoordinate * 0.42);
    shape.z += (sin(shape.x * 2.5 + shape.y * 2.0 + drift) * 0.033
      + dot(pointer, shape.xy) * 0.23) * (1.0 - gather);
    vec4 eye = modelViewMatrix * vec4(shape, 1.0);
    depth = smoothstep(-1.1, 1.1, eye.z + 5.0);
    signal = signalCoordinate;
    return projectionMatrix * eye;
  }
`;

const pointVertex = /* glsl */ `
  ${positionGLSL}
  attribute float accent;
  uniform float pointScale;
  uniform float pixelRatio;
  uniform float focus;
  varying float highlight;
  varying float core;

  void main() {
    gl_Position = project();
    core = outputNode * focus;
    highlight = mix(accent, 1.0, core);
    gl_PointSize = mix(pointScale * (2.35 + depth * 2.5 + accent * 6.2), pixelRatio * 16.0, core);
  }
`;
const pointFragment = /* glsl */ `
  varying float depth;
  varying float signal;
  varying float highlight;
  varying float core;
  uniform float signalHead;
  uniform float signalPower;
  uniform float residue;
  uniform float outputInk;
  uniform float drift;

  void main() {
    float radius = length(gl_PointCoord - 0.5);
    float body = 1.0 - smoothstep(0.31, 0.48, radius);
    float front = depth * 0.71 + highlight * 0.32;
    float pulse = (1.0 - smoothstep(0.02, 0.10, abs(signal - signalHead))) * signalPower * highlight;
    float shimmer = 0.96 + 0.04 * sin(drift * 1.9 + signal * 36.0);
    vec3 tint = mix(vec3(0.46, 0.61, 0.99), vec3(0.96, 0.97, 1.0), front + pulse * 0.2);
    float glow = (1.0 - smoothstep(0.47, 0.5, radius)) * 0.15;
    float nucleus = 1.0 - smoothstep(0.138, 0.183, radius);
    float density = body * (0.57 + front * 0.43 + pulse * 0.15) * residue * shimmer;
    float alpha = mix(density, mix(glow, 1.0, nucleus) * outputInk, core);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(mix(tint, mix(vec3(0.576, 0.686, 1.0), vec3(0.761, 0.824, 1.0), nucleus), core), alpha);
  }
`;
const lineVertex = /* glsl */ `
  ${positionGLSL}
  attribute vec3 edgeRole;
  varying vec3 role;
  void main() {
    gl_Position = project();
    role = edgeRole;
  }
`;
const lineFragment = /* glsl */ `
  varying float depth;
  varying float signal;
  varying vec3 role;
  uniform vec3 morph;
  uniform float signalHead;
  uniform float signalPower;
  uniform float residue;

  void main() {
    float cloudInk = role.x * (1.0 - morph.x) * (0.21 + depth * depth * 0.68);
    float gridInk = role.y * morph.x * (0.43 + depth * 0.47);
    float pulse = role.z * signalPower * (0.42 + 0.58 * (1.0 - smoothstep(0.015, 0.13, abs(signal - signalHead))));
    float opacity = max(max(cloudInk, gridInk), pulse) * residue;
    if (opacity < 0.01) discard;
    vec3 tint = mix(vec3(0.36, 0.52, 0.86), vec3(0.84, 0.90, 1.0), depth * 0.68 + pulse * 0.37);
    gl_FragColor = vec4(tint, opacity);
  }
`;

function makeGeometry(topology, edges) {
  const geometry = new BufferGeometry();
  const indices = edges ? topology.connections.flatMap(({ a, b }) => [a, b]) : topology.nodes;
  for (const [name, coordinates] of [
    ['position', topology.cloud], ['lattice', topology.lattice], ['sheets', topology.sheets],
  ]) {
    geometry.setAttribute(name, new Float32BufferAttribute(indices.flatMap(i => coordinates.slice(i * 3, i * 3 + 3)), 3));
  }
  geometry.setAttribute('signalCoordinate', new Float32BufferAttribute(indices.map(i => topology.signals[i]), 1));
  geometry.setAttribute('outputNode', new Float32BufferAttribute(indices.map(i => Number(i === topology.output)), 1));
  if (edges) {
    const roles = topology.connections.flatMap(({ cloud, grid, signal }) => [
      cloud, grid, signal, cloud, grid, signal,
    ]);
    geometry.setAttribute('edgeRole', new Float32BufferAttribute(roles, 3));
  } else {
    geometry.setAttribute('accent', new Float32BufferAttribute(topology.accents, 1));
  }
  return geometry;
}

export function createWebGL(canvas, context) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true, depth: false });
  let shaderFailed = false;
  renderer.debug.onShaderError = () => { shaderFailed = true; };
  renderer.setClearColor(0x000000, 0);

  const camera = new PerspectiveCamera(38, 1, 0.1, 18);
  const scene = new Scene();
  const network = new Group();
  scene.add(network);
  const topology = createTopology();
  const uniforms = {
    pointer: { value: new Vector2() },
    outlet: { value: new Vector3() },
    morph: { value: new Float32Array(3) },
    drift: { value: 0 },
    signalHead: { value: 0 },
    signalPower: { value: 0 },
    pointScale: { value: 1 },
    pixelRatio: { value: 1 },
    focus: { value: 0 },
    residue: { value: 1 },
    outputInk: { value: 1 },
  };
  const materialOptions = { uniforms, transparent: true, depthTest: false, depthWrite: false };
  const links = new LineSegments(makeGeometry(topology, true), new ShaderMaterial({
    ...materialOptions, vertexShader: lineVertex, fragmentShader: lineFragment,
  }));
  const points = new Points(makeGeometry(topology, false), new ShaderMaterial({
    ...materialOptions, vertexShader: pointVertex, fragmentShader: pointFragment,
  }));
  for (const item of [links, points]) item.frustumCulled = false;
  points.renderOrder = 1;
  network.add(links, points);

  return {
    resize(width, height, pixelRatio) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      uniforms.pointScale.value = Math.max(0.72, Math.min(1.28, width / 580)) * pixelRatio;
      uniforms.pixelRatio.value = pixelRatio;
      renderer.setDrawingBufferSize(width, height, pixelRatio);
    },

    draw(progress, elapsed, pointerX, pointerY, output) {
      const lattice = phase(progress, 0.15, 0.32);
      const sheets = phase(progress, 0.23, 0.39);
      const gather = 1 - (1 - phase(progress, 0.35, 0.56)) ** 1.6;
      const settle = 1 - phase(progress, 0.38, 0.55);
      const idle = 1 - phase(progress, 0.15, 0.33);
      const morph = uniforms.morph.value;
      morph[0] = lattice;
      morph[1] = sheets;
      morph[2] = gather;
      uniforms.drift.value = elapsed * 0.00064;
      uniforms.pointer.value.set(pointerX, pointerY);
      // Sweep the highlighted connections back toward the output side of the sheets.
      uniforms.signalHead.value = mix(1.06, 0.12, phase(progress, 0.22, 0.52));
      uniforms.signalPower.value = phase(progress, 0.21, 0.32) * (1 - phase(progress, 0.46, 0.56));
      uniforms.focus.value = phase(progress, 0.385, 0.55);
      uniforms.residue.value = 1 - phase(progress, 0.43, 0.58);
      uniforms.outputInk.value = 1 - (output?.blend ?? 0);

      const cameraFit = Math.max(1, 1.10 / camera.aspect);
      const activeDistance = mix(cameraDistance - 0.52, cameraDistance - 0.32, lattice);
      camera.position.z = activeDistance * cameraFit;
      if (output) {
        // Invert the perspective projection on z=0. Once the pose settles the
        // output is exactly at this fraction of the canvas in both renderers.
        const halfHeight = camera.position.z * Math.tan(camera.fov * Math.PI / 360);
        uniforms.outlet.value.set((output.x * 2 - 1) * halfHeight * camera.aspect,
          (1 - output.y * 2) * halfHeight, 0);
      }
      network.position.x = mix(0.13, -0.09, sheets) * settle;
      network.rotation.set(
        (mix(0.02, -0.20, lattice) + pointerY * 0.09 + Math.sin(elapsed / 2800) * .06 * idle) * settle,
        (mix(-0.29, 0.17, sheets) + pointerX * 0.15 + Math.sin(elapsed / 3500) * .21 * idle) * settle,
        mix(-0.04, 0.08, lattice) * settle,
      );
      renderer.render(scene, camera);
      if (shaderFailed || context.isContextLost()) throw new Error('The neural scene could not render.');
    },

    dispose() {
      for (const element of [points, links]) {
        element.geometry.dispose();
        element.material.dispose();
      }
      scene.clear();
      renderer.dispose();
    },
  };
}
