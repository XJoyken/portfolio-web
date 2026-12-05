import { createGraph } from './graph.js';

const columns = 8;
const rows = 7;
const layers = 3;
const sheetSize = columns * rows;
const count = sheetSize * layers;

const indexOf = (sheet, row, column) => sheet * sheetSize + row * columns + column;

export function createTopology() {
  const seed = createGraph(count);
  const nodes = [];
  const cloud = [];
  const lattice = [];
  const sheets = [];
  const rail = [];
  const accents = [];
  const signals = [];
  const anchors = [];
  const connections = new Map();

  function join(first, second, role) {
    const a = Math.min(first, second);
    const b = Math.max(first, second);
    const key = a * count + b;
    if (!connections.has(key)) connections.set(key, { a, b, cloud: 0, grid: 0, rail: 0, signal: 0 });
    connections.get(key)[role] = 1;
  }

  const graphOrder = seed.nodes.map((_, index) => index)
    .sort((a, b) => seed.nodes[a][0] - seed.nodes[b][0]);
  const cloudToNode = [];
  graphOrder.forEach((seedIndex, index) => { cloudToNode[seedIndex] = index; });
  seed.edges.forEach(([a, b]) => join(cloudToNode[a], cloudToNode[b], 'cloud'));

  for (let sheet = 0; sheet < layers; sheet++) {
    const level = sheet - 1;
    for (let row = 0; row < rows; row++) {
      const v = 2 * row / (rows - 1) - 1;
      for (let column = 0; column < columns; column++) {
        const u = 2 * column / (columns - 1) - 1;
        const index = indexOf(sheet, row, column);
        const [x, y, z] = seed.nodes[graphOrder[index]];
        const wobble = Math.sin(index * 7.3);
        const depth = (0.75 + 0.25 * Math.cos(index * 9.8)) * z;
        const inward = index % 7 < 3 ? 0.56 + index % 11 * 0.035 : 1;
        cloud.push(
          (x * 1.71 + y * 0.32 + 0.17 * Math.sin(y * 4.2 + x * 3)) * inward,
          (y * (0.78 + 0.36 * (x + 1)) + x * 0.37 + 0.15 * Math.cos(z * 5.5)) * inward,
          depth * 1.18,
        );
        lattice.push(u * 1.28 + level * 0.36, v * 0.8 + u * 0.32 + level * 0.08, level * 0.54 - u * 0.47);
        sheets.push(level * 1.16 + u * 0.36, v * 0.79 + u * 0.33 + level * 0.13, -u * 0.67 + level * 0.15);

        const sheetIndex = row * columns + column;
        const lineY = 0.69 - sheetIndex * 1.38 / (sheetSize - 1);
        const band = 1 - Math.min(1, Math.abs(Math.abs(lineY) - 0.414) * 4.5);
        const tip = level === 0 && (sheetIndex === 11 || sheetIndex === 44);
        rail.push(level * (0.035 + 0.31 * band) + level * 0.015 * wobble, lineY, level * band * 0.11);
        accents.push(index % 13 === 0 ? 1 : index % 5 === 0 ? 0.58 : 0);
        anchors.push(tip ? 1 : 0);
        signals.push((sheet * columns + column) / (layers * columns - 1));
        nodes.push(index);

        if (column > 0 && (row % 2 === 0 || column % 2 === 0)) join(index, index - 1, 'grid');
        if (row > 0 && (column % 2 === 0 || row % 2 === 0)) join(index, index - columns, 'grid');
        if (row > 0 && column > 0 && (row + column + sheet) % 3 === 0) {
          join(index, index - columns - 1, 'grid');
        }
        if (index % sheetSize !== 0) join(index, index - 1, 'rail');
      }
    }
  }

  // One continuous signal follows selected anchors through each layer.
  let previous;
  for (let sheet = 0; sheet < layers; sheet++) {
    for (let column = 0; column < columns; column++) {
      const row = 3 + Math.round(0.64 * Math.sin(column * 0.43 + sheet * 1.6));
      const index = indexOf(sheet, row, column);
      if (previous !== undefined) join(previous, index, 'signal');
      previous = index;
    }
  }

  return { nodes, cloud, lattice, sheets, rail, accents, signals, anchors, connections: [...connections.values()] };
}
