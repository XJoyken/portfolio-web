import {
  BufferGeometry, Float32BufferAttribute, Group, LineSegments, PerspectiveCamera,
  Points, Scene, ShaderMaterial, Vector2, WebGLRenderer,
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
  attribute vec3 rail;
  attribute float signalCoordinate;
  uniform vec3 morph;
  uniform float drift;
  uniform vec2 pointer;
  uniform vec2 anchorY;
  varying float depth;
  varying float signal;

  vec4 project() {
    vec3 shape = mix(position, lattice, morph.x);
    shape = mix(shape, sheets, morph.y);
    vec3 handoff = vec3(rail.x, rail.y * anchorY.y + anchorY.x, rail.z);
    shape = mix(shape, handoff, morph.z);
    shape.z += (sin(shape.x * 2.5 + shape.y * 2.0 + drift) * 0.033
      + dot(pointer, shape.xy) * 0.23) * (1.0 - morph.z * 0.9);
    vec4 eye = modelViewMatrix * vec4(shape, 1.0);
    depth = smoothstep(-1.1, 1.1, eye.z + 5.0);
    signal = signalCoordinate;
    return projectionMatrix * eye;
  }
`;

const pointVertex = /* glsl */ `
  ${positionGLSL}
  attribute float accent;
  attribute float anchor;
  uniform float pointScale;
  uniform float settle;
  varying float highlight;

  void main() {
    gl_Position = project();
    highlight = mix(accent, anchor, settle);
    gl_PointSize = pointScale * (2.35 + depth * 2.5 + highlight * 6.2);
  }
`;
const pointFragment = /* glsl */ `
  varying float depth;
  varying float signal;
  varying float highlight;
  uniform float signalHead;
  uniform float signalPower;
  uniform float settle;

  void main() {
    float radius = length(gl_PointCoord - 0.5);
    float body = 1.0 - smoothstep(0.31, 0.48, radius);
    if (body < 0.01) discard;
    float front = depth * 0.71 + highlight * 0.32;
    float pulse = (1.0 - smoothstep(0.02, 0.10, abs(signal - signalHead))) * signalPower * highlight;
    vec3 tint = mix(vec3(0.46, 0.61, 0.99), vec3(0.96, 0.97, 1.0), front + pulse * 0.2);
    gl_FragColor = vec4(tint, body * (0.57 + front * 0.43 + pulse * 0.15) * (1.0 - settle * (1.0 - highlight) * 0.47));
  }
`;
const lineVertex = /* glsl */ `
  ${positionGLSL}
  attribute vec4 edgeRole;
  varying vec4 role;
  void main() {
    gl_Position = project();
    role = edgeRole;
  }
`;
const lineFragment = /* glsl */ `
  varying float depth;
  varying float signal;
  varying vec4 role;
  uniform vec3 morph;
  uniform float signalHead;
  uniform float signalPower;

  void main() {
    float cloudInk = role.x * (1.0 - morph.x) * (0.21 + depth * depth * 0.68);
    float gridInk = role.y * morph.x * (1.0 - morph.z) * (0.43 + depth * 0.47);
    float railInk = role.z * morph.z * 0.51;
    float pulse = role.w * signalPower * (0.42 + 0.58 * (1.0 - smoothstep(0.015, 0.13, abs(signal - signalHead))));
    float opacity = max(max(cloudInk, gridInk), max(railInk, pulse));
    if (opacity < 0.01) discard;
    vec3 tint = mix(vec3(0.36, 0.52, 0.86), vec3(0.84, 0.90, 1.0), depth * 0.68 + pulse * 0.37);
    gl_FragColor = vec4(tint, opacity);
  }
`;

function makeGeometry(topology, edges) {
  const geometry = new BufferGeometry();
  const indices = edges ? topology.connections.flatMap(({ a, b }) => [a, b]) : topology.nodes;
  for (const [name, coordinates] of [
    ['position', topology.cloud], ['lattice', topology.lattice], ['sheets', topology.sheets], ['rail', topology.rail],
  ]) {
    geometry.setAttribute(name, new Float32BufferAttribute(indices.flatMap(i => coordinates.slice(i * 3, i * 3 + 3)), 3));
  }
  geometry.setAttribute('signalCoordinate', new Float32BufferAttribute(indices.map(i => topology.signals[i]), 1));
  if (edges) {
    const roles = topology.connections.flatMap(({ cloud, grid, rail, signal }) => [
      cloud, grid, rail, signal, cloud, grid, rail, signal,
    ]);
    geometry.setAttribute('edgeRole', new Float32BufferAttribute(roles, 4));
  } else {
    geometry.setAttribute('accent', new Float32BufferAttribute(topology.accents, 1));
    geometry.setAttribute('anchor', new Float32BufferAttribute(topology.anchors, 1));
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
    anchorY: { value: new Vector2(0, 1) },
    morph: { value: new Float32Array(3) },
    drift: { value: 0 },
    signalHead: { value: 0 },
    signalPower: { value: 0 },
    pointScale: { value: 1 },
    settle: { value: 0 },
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
      renderer.setDrawingBufferSize(width, height, pixelRatio);
    },

    draw(progress, elapsed, pointerX, pointerY, handoff) {
      const lattice = phase(progress, 0.065, 0.36);
      const sheets = phase(progress, 0.30, 0.55);
      const settle = phase(progress, 0.65, 0.98);
      const morph = uniforms.morph.value;
      morph[0] = lattice;
      morph[1] = sheets;
      morph[2] = settle;
      uniforms.drift.value = elapsed * 0.00064;
      uniforms.pointer.value.set(pointerX, pointerY);
      uniforms.signalHead.value = mix(-0.12, 1.12, phase(progress, 0.34, 0.74));
      uniforms.signalPower.value = phase(progress, 0.33, 0.48) * (1 - phase(progress, 0.65, 0.87));
      uniforms.settle.value = settle;

      const cameraFit = Math.max(1, 1.19 / camera.aspect);
      camera.position.z = mix(cameraDistance + 0.32, cameraDistance - 0.18, lattice) * cameraFit;
      if (handoff) {
        const viewHeight = 2 * camera.position.z * Math.tan(camera.fov * Math.PI / 360);
        uniforms.anchorY.value.set(handoff.center * viewHeight, handoff.span * viewHeight / 0.828);
      }
      network.position.x = mix(mix(0.13, -0.1, sheets), -0.9, settle);
      network.rotation.set(
        (mix(0.02, -0.13, lattice) + pointerY * 0.09) * (1 - settle),
        (mix(-0.29, 0.08, sheets) + pointerX * 0.15) * (1 - settle),
        mix(-0.04, 0.04, lattice) * (1 - settle),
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
