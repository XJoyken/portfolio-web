import { writeFile } from 'node:fs/promises';

const out = new URL('../public/art/', import.meta.url);

function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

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

const rng = random(79221);
const count = 182;
const nodes = Array.from({length: count}, (_,index) => {
  const y = 1 - 2 * (index+.5)/count;
  const radius = Math.sqrt(1-y*y);
  const theta = index * 2.399963 + rng()*.38;
  const z = radius * Math.sin(theta);
  const zoom = 1 + z*.17;
  return [360 + radius*Math.cos(theta)*198*zoom, 318+y*196*zoom, z];
});
const edgePaths = nodes.flatMap(([x,y,z], index) => nodes.slice(index+1).filter(([u,v,w]) => Math.hypot(x-u,y-v,(z-w)*160)<61).map(([u,v]) => `M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}`));
const neural = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 620" fill="none">
<defs><radialGradient id="field"><stop stop-color="#27345a" stop-opacity=".48"/><stop offset="1" stop-color="#090b13" stop-opacity="0"/></radialGradient></defs>
<circle cx="360" cy="316" r="300" fill="url(#field)"/>
<g stroke="#7893da" stroke-opacity=".23"><circle cx="360" cy="318" r="257"/><circle cx="360" cy="318" r="225" stroke-dasharray="1 7"/><ellipse cx="360" cy="318" rx="294" ry="111" transform="rotate(-24 360 318)"/><ellipse cx="360" cy="318" rx="291" ry="108" transform="rotate(29 360 318)"/><path d="M54 318h612M360 46v538M108 136h48m-24-24v48m434 336h48m-24-24v48"/></g>
<g stroke="#c2d0ff" stroke-opacity=".53"><path d="M360 52v22m0 487v22M94 318h22m488 0h22"/><circle cx="600" cy="239" r="4"/><circle cx="132" cy="403" r="4"/></g>
<path d="${edgePaths.join(' ')}" stroke="#7797ff" stroke-opacity=".25"/>
${nodes.sort((a,b)=>a[2]-b[2]).map(([x,y,z],index)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${index%17===0 ? 3.4 : (1.1+(z+1)*.55).toFixed(2)}" fill="${index%17===0 ? '#edf1ff' : '#91aaff'}" fill-opacity="${(.39+(z+1)*.28).toFixed(2)}"/>`).join('')}
</svg>`;

for (const [name, svg] of Object.entries({ almatynest:city, nir:router, 'university-management-system':modules, 'online-chess-platform':chess, neural })) {
  await writeFile(new URL(`${name}.svg`,out), svg);
}
