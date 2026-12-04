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

export function createRenderer(context, graph) {
  const { canvas } = context;
  const { nodes, edges } = graph;
  const projected = new Float32Array(nodes.length * 3);
  let backdrop;

  function drawField() {
    if (!backdrop) {
      backdrop = context.createRadialGradient(360, 316, 0, 360, 316, 300);
      backdrop.addColorStop(0, 'rgba(39, 52, 90, .48)');
      backdrop.addColorStop(1, 'rgba(9, 11, 19, 0)');
    }
    context.fillStyle = backdrop;
    context.fillRect(60, 16, 600, 600);

    context.lineWidth = 1;
    context.strokeStyle = 'rgba(120, 147, 218, .24)';
    context.beginPath();
    for (const rotation of [-0.42, 0.51]) {
      context.moveTo(360 + 291 * Math.cos(rotation), 318 + 291 * Math.sin(rotation));
      context.ellipse(360, 318, 291, 108, rotation, 0, Math.PI * 2);
    }
    context.moveTo(617, 318);
    context.arc(360, 318, 257, 0, Math.PI * 2);
    context.moveTo(54, 318);
    context.lineTo(666, 318);
    context.moveTo(360, 46);
    context.lineTo(360, 584);
    context.stroke();

    context.strokeStyle = 'rgba(194, 208, 255, .50)';
    context.beginPath();
    for (const [x, y] of [[600, 239], [132, 403]]) {
      context.moveTo(x + 4, y);
      context.arc(x, y, 4, 0, Math.PI * 2);
    }
    context.stroke();
  }

  function project(yaw, pitch) {
    const sinY = Math.sin(yaw);
    const cosY = Math.cos(yaw);
    const sinX = Math.sin(pitch);
    const cosX = Math.cos(pitch);
    nodes.forEach(([x, y, z], index) => {
      const horizontal = x * cosY + z * sinY;
      const turnedZ = z * cosY - x * sinY;
      const vertical = y * cosX - turnedZ * sinX;
      const depth = y * sinX + turnedZ * cosX;
      const radius = 211 * (1 + depth * 0.17);
      const offset = index * 3;
      projected[offset] = 360 + horizontal * radius;
      projected[offset + 1] = 318 + vertical * radius;
      projected[offset + 2] = depth;
    });
  }

  function drawGraph() {
    const depthBand = (depth) => depth < -0.2 ? 0 : depth < 0.36 ? 1 : 2;
    context.lineWidth = 1;
    for (let band = 0; band < 3; band += 1) {
      context.beginPath();
      for (const [first, second] of edges) {
        const a = first * 3;
        const b = second * 3;
        if (depthBand((projected[a + 2] + projected[b + 2]) / 2) === band) {
          context.moveTo(projected[a], projected[a + 1]);
          context.lineTo(projected[b], projected[b + 1]);
        }
      }
      context.strokeStyle = ['rgba(108, 140, 231, .22)', 'rgba(121, 157, 255, .35)', 'rgba(146, 176, 255, .51)'][band];
      context.stroke();

      context.beginPath();
      for (let index = 0; index < nodes.length; index += 1) {
        const offset = index * 3;
        const depth = projected[offset + 2];
        if (depthBand(depth) === band) {
          const radius = (index % 17 === 0 ? 3 : 1.2) + band * 0.3;
          context.moveTo(projected[offset] + radius, projected[offset + 1]);
          context.arc(projected[offset], projected[offset + 1], radius, 0, Math.PI * 2);
        }
      }
      context.fillStyle = ['rgba(137, 166, 255, .55)', 'rgba(166, 188, 255, .77)', 'rgba(217, 227, 255, .97)'][band];
      context.fill();
    }
  }

  return (yaw, pitch) => {
    const scale = Math.min(canvas.width / 720, canvas.height / 620);
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.setTransform(scale, 0, 0, scale, (canvas.width - 720 * scale) / 2, (canvas.height - 620 * scale) / 2);
    drawField();
    project(yaw, pitch);
    drawGraph();
  };
}
