const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function sequence(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

export function createGraph(count) {
  const random = sequence(1729);
  const nodes = Array.from({ length: count }, (_, index) => {
    const y = 1 - (2 * (index + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const angle = index * GOLDEN_ANGLE + (random() - 0.5) * 0.22;
    const shell = 0.79 + 0.2 * random();
    return [Math.cos(angle) * ring * shell, y * shell, Math.sin(angle) * ring * shell];
  });
  const edges = [];
  const pairs = new Set();

  nodes.forEach(([x, y, z], index) => {
    const near = nodes
      .map(([a, b, c], other) => ({ other, distance: (x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 }))
      .filter(({ other, distance }) => other !== index && distance <= 0.26)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, index % 5 === 0 ? 3 : 2);
    for (const { other } of near) {
      const first = Math.min(index, other);
      const second = Math.max(index, other);
      const key = first * count + second;
      if (!pairs.has(key)) {
        pairs.add(key);
        edges.push([first, second]);
      }
    }
  });
  return { nodes, edges };
}
