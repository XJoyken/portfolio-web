import { writeFile } from 'node:fs/promises';
import { createTopology } from '../src/scripts/motion/topology.js';

const out = new URL('../public/art/', import.meta.url);

function project(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" fill="none">
<defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" stroke="#93a7df" stroke-opacity=".11"/></pattern><radialGradient id="wash"><stop stop-color="#273453"/><stop offset="1" stop-color="#10131c"/></radialGradient></defs>
<path fill="url(#wash)" d="M0 0h800v480H0z"/><path fill="url(#grid)" d="M0 0h800v480H0z"/>
<path d="M32 54V32h22m692 0h22v22M32 426v22h22m692 0h22v-22" stroke="#8da8ff" stroke-opacity=".65"/>
${content}
</svg>`;
}

const elevation = [[-3,-2,38],[-2,-2,61],[-1,-2,80],[0,-2,34],[-3,-1,58],[-2,-1,110],[-1,-1,133],[0,-1,72],[1,-1,39],[-2,0,49],[-1,0,92],[0,0,132],[1,0,76],[-2,1,38],[-1,1,58],[0,1,64],[1,1,37],[-1,2,34],[0,2,42]];
function block([x,y,height]) {
  const u = 418 + (x - y) * 49;
  const v = 312 + (x + y) * 24;
  return `<path d="M${u} ${v-height}l42-21 42 21-42 21-42-21v${height}l42 21 42-21v-${height}m-42 21v${height}" fill="#131b2e" stroke="#9cb2ff" stroke-opacity=".71"/><path d="M${u+42} ${v-height+21}l42-21v${height}l-42 21z" fill="#526aa7" fill-opacity=".3"/>`;
}
const city = project(`<g stroke="#859bda" stroke-opacity=".39">
<path d="m98 316 295-143 310 147-313 140zM157 314l237-114 249 118-252 112zM220 312l174-85 187 89-190 84z"/>
<path d="M102 133c140-83 218-57 346-20s175 68 266 45M142 113c115-56 199-42 307-11s178 52 239 31"/>
</g>${elevation.sort(([x,y],[a,b])=>(x+y)-(a+b)).map(block).join('')}
<g stroke="#c5d2ff" fill="#273453"><circle cx="367" cy="134" r="13"/><path d="M367 147v32"/><circle cx="367" cy="134" r="3" fill="#c5d2ff"/><circle cx="550" cy="157" r="13"/><path d="M550 170v24"/><circle cx="550" cy="157" r="3" fill="#c5d2ff"/></g>`);

const branchPoints = [[152,240], [272,146], [272,240], [272,334], [407,105], [407,188], [407,292], [407,375], [529,146], [529,240], [529,334], [648,240]];
const branchEdges = [[0,1],[0,2],[0,3],[1,4],[1,5],[2,5],[2,6],[3,6],[3,7],[4,8],[5,8],[5,9],[6,9],[6,10],[7,10],[8,11],[9,11],[10,11]];
const router = project(`<g stroke="#91a9ff" stroke-width="1.3" stroke-opacity=".72">
${branchEdges.map(([a,b]) => {const [x,y]=branchPoints[a];const [u,v]=branchPoints[b];return `<path d="M${x} ${y}C${(x+u)/2} ${y} ${(x+u)/2} ${v} ${u} ${v}"/>`;}).join('')}
</g><g stroke="#a8baff" fill="#182341">${branchPoints.map(([x,y], index) => `<circle cx="${x}" cy="${y}" r="${index === 0 || index === 11 ? 21 : 12}"/><circle cx="${x}" cy="${y}" r="3" fill="#d4ddff"/>`).join('')}</g>
<path d="M101 240H72m656 0h-29M400 44v22m0 348v22" stroke="#849eff" stroke-opacity=".8"/>`);

const modules = project(`<g stroke="#8da8ff" stroke-opacity=".8" stroke-width="1.3">
<path fill="#131b2e" d="m400 88 108 54-108 54-108-54 108-54zm-108 54v107l108 55 108-55V142M400 196v108"/>
<path fill="#1c2a47" d="m260 203 108 54-108 54-108-54 108-54zm-108 54v87l108 55 108-55v-87M260 311v88"/>
<path fill="#263655" d="m540 203 108 54-108 54-108-54 108-54zm-108 54v87l108 55 108-55v-87M540 311v88"/>
<path d="m400 113 59 29-59 30-59-30zm-140 113 62 31-62 31-62-31zm280 0 62 31-62 31-62-31z" stroke="#c4d0ff"/>
<path d="m399 344 30 16-30 16-30-16z" stroke-dasharray="3 5"/></g>`);

const tile = (x,y) => {
  const u = 400 + (x-y)*32;
  const v = 90 + (x+y)*20;
  return `<path d="M${u} ${v}l32 20-32 20-32-20z" fill="${(x+y)%2 ? '#344569' : '#151e33'}" stroke="#7289cc" stroke-opacity=".58"/>`;
};
const chess = project(`<path d="M400 91 656 250 400 410 144 250z" stroke="#8da8ff"/>
${Array.from({length:64}, (_,index) => tile(index%8,Math.floor(index/8))).join('')}
<path d="M305 301V202q0-55 110-62q80 0 80 63v77" stroke="#b8c9ff" stroke-width="2" stroke-dasharray="5 6"/>
<path d="M305 301v-41m190 20v-41" stroke="#c1cfff" stroke-width="3"/>
<g fill="#bdceff"><circle cx="305" cy="255" r="9"/><circle cx="495" cy="234" r="9"/></g>`);

const topology = createTopology();
const round = value => Number(value.toFixed(2));
// Project the shared opening cloud with the same oblique bias as the desktop scene.
const yaw = -0.29;
const pitch = 0.02;
const roll = -0.04;
const nodes = topology.nodes.map(index => {
  const [x, y, z] = topology.cloud.slice(index * 3, index * 3 + 3);
  const horizontal = x * Math.cos(yaw) + z * Math.sin(yaw);
  const yawDepth = z * Math.cos(yaw) - x * Math.sin(yaw);
  const vertical = y * Math.cos(pitch) - yawDepth * Math.sin(pitch);
  const depth = y * Math.sin(pitch) + yawDepth * Math.cos(pitch);
  const perspective = 164 / (1 - depth / 6.4);
  return {
    depth,
    x: round(360 + (horizontal * Math.cos(roll) - vertical * Math.sin(roll)) * perspective),
    y: round(310 - (vertical * Math.cos(roll) + horizontal * Math.sin(roll)) * perspective),
    accent: topology.accents[index],
  };
});

const paths = ['', '', ''];
for (const { a, b, cloud } of topology.connections) {
  if (!cloud) continue;
  const first = nodes[a];
  const second = nodes[b];
  const depth = (first.depth + second.depth) / 2;
  const tone = depth > 0.29 ? 2 : depth > -0.22 ? 1 : 0;
  paths[tone] += `M${first.x} ${first.y}L${second.x} ${second.y}`;
}
const edgeStyle = [[0.25, '#5476bb'], [0.43, '#7998e2'], [0.68, '#a6baff']];
const neural = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 620" fill="none">
${paths.map((d, index) => {
  const [opacity, color] = edgeStyle[index];
  return `<path d="${d}" stroke="${color}" stroke-width="1.35" stroke-opacity="${opacity}"/>`;
}).join('\n')}
${[...nodes].sort((a, b) => a.depth - b.depth).map(({ x, y, depth, accent }) => {
  const near = Math.min(1, Math.max(0, (depth + 1.1) / 2.2));
  const radius = round(1.7 + near * 1.2 + accent * 3.0);
  const opacity = round(0.48 + near * 0.35 + accent * 0.17);
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${accent ? '#ccdaff' : '#91aaff'}" fill-opacity="${opacity}"/>`;
}).join('')}
</svg>`;

for (const [name, svg] of Object.entries({ almatynest:city, nir:router, 'university-management-system':modules, 'online-chess-platform':chess, neural })) {
  await writeFile(new URL(`${name}.svg`,out), svg);
}
