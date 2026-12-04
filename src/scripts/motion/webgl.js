import {
  BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments,
  OrthographicCamera, Points, Scene, ShaderMaterial, WebGLRenderer,
} from 'three';
import { createGraph } from './graph.js';

const cameraDistance = 4;

const nodeVertex = /* glsl */ `
  attribute float accent;
  uniform float scale;
  varying float front;
  varying float bright;

  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    front = smoothstep(-0.95, 0.95, eye.z + 4.0);
    bright = accent;
    gl_PointSize = scale * (mix(2.4, 4.1, front) + accent * 2.8);
    gl_Position = projectionMatrix * eye;
  }
`;
const nodeFragment = /* glsl */ `
  varying float front;
  varying float bright;

  void main() {
    float circle = 1.0 - smoothstep(0.29, 0.5, length(gl_PointCoord - vec2(0.5)));
    if (circle < 0.01) discard;
    vec3 tint = mix(vec3(0.45, 0.59, 0.94), vec3(0.88, 0.92, 1.0), front * 0.7 + bright * 0.25);
    gl_FragColor = vec4(tint, circle * mix(0.54, 0.98, front));
  }
`;
const linkVertex = /* glsl */ `
  varying float front;

  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    front = smoothstep(-0.95, 0.95, eye.z + 4.0);
    gl_Position = projectionMatrix * eye;
  }
`;
const linkFragment = /* glsl */ `
  varying float front;

  void main() {
    vec3 tint = mix(vec3(0.41, 0.52, 0.81), vec3(0.55, 0.66, 1.0), front);
    gl_FragColor = vec4(tint, mix(0.22, 0.58, front));
  }
`;

function fieldGeometry() {
  const positions = [];
  const segment = ([x, y], [u, v]) => positions.push(x, y - 0.04, -1.05, u, v - 0.04, -1.05);

  for (const [radiusX, radiusY, rotation] of [
    [1.28, 1.28, 0], [1.46, 0.54, -0.42], [1.46, 0.54, 0.51],
  ]) {
    const sin = Math.sin(rotation);
    const cos = Math.cos(rotation);
    const slices = 96;
    const vertex = (index) => {
      const angle = index * Math.PI * 2 / slices;
      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY;
      return [x * cos - y * sin, x * sin + y * cos];
    };
    for (let i = 0; i < slices; i += 1) segment(vertex(i), vertex(i + 1));
  }

  segment([-1.53, 0], [1.53, 0]);
  segment([0, -1.34], [0, 1.34]);
  for (const [x, y] of [[-1.14, -0.425], [1.2, 0.395]]) {
    segment([x - 0.028, y], [x + 0.028, y]);
    segment([x, y - 0.028], [x, y + 0.028]);
  }
  return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(positions, 3));
}

function graphGeometries(count) {
  const { nodes, edges } = createGraph(count);
  const coordinates = nodes.flat().map((coordinate) => coordinate * 1.04);
  const points = new BufferGeometry();
  points.setAttribute('position', new Float32BufferAttribute(coordinates, 3));
  points.setAttribute('accent', new Float32BufferAttribute(nodes.map((_, index) => index % 17 === 0 ? 1 : 0), 1));
  const links = new BufferGeometry();
  links.setAttribute('position', new Float32BufferAttribute(coordinates, 3));
  links.setIndex(edges.flat());
  return { points, links };
}

export function createWebGL(canvas, context) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true, depth: false });
  let shaderFailed = false;
  renderer.debug.onShaderError = () => { shaderFailed = true; };
  renderer.setClearColor(0x000000, 0);

  const camera = new OrthographicCamera(-1.8, 1.8, 1.55, -1.55, 0.1, 12);
  camera.position.z = cameraDistance;
  const scene = new Scene();
  const backdrop = new LineSegments(fieldGeometry(), new LineBasicMaterial({
    color: 0x91a6dd, transparent: true, opacity: 0.26, depthTest: false, depthWrite: false,
  }));
  scene.add(backdrop);

  const network = new Group();
  network.position.y = -0.04;
  scene.add(network);
  const geometry = graphGeometries(180);
  const points = new Points(geometry.points, new ShaderMaterial({
    vertexShader: nodeVertex, fragmentShader: nodeFragment,
    uniforms: { scale: { value: 1 } }, transparent: true, depthTest: false, depthWrite: false,
  }));
  const links = new LineSegments(geometry.links, new ShaderMaterial({
    vertexShader: linkVertex, fragmentShader: linkFragment,
    transparent: true, depthTest: false, depthWrite: false,
  }));
  backdrop.renderOrder = 0;
  links.renderOrder = 1;
  points.renderOrder = 2;
  network.add(links, points);

  return {
    resize(width, height, pixelRatio) {
      const cameraScale = Math.max(3.6 / width, 3.1 / height);
      camera.left = -width * cameraScale / 2;
      camera.right = -camera.left;
      camera.top = height * cameraScale / 2;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      const fieldScale = Math.min(width / 720, height / 620);
      points.material.uniforms.scale.value = Math.max(0.55, fieldScale) * pixelRatio;
      renderer.setDrawingBufferSize(width, height, pixelRatio);
    },

    draw(yaw, pitch) {
      network.rotation.set(pitch, yaw, -0.09);
      renderer.render(scene, camera);
      if (shaderFailed || context.isContextLost()) throw new Error('The neural scene could not render.');
    },

    dispose() {
      for (const element of [backdrop, points, links]) {
        element.geometry.dispose();
        element.material.dispose();
      }
      scene.clear();
      renderer.dispose();
    },
  };
}
