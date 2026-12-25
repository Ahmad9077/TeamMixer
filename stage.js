// Everything that is drawn: paper shapes, the beasts and their fire, the two wheels,
// the reveal and the flight to the team list. No draw rules live here (see app.js).

const TAU = Math.PI * 2;
const INK = "#0c465c";
const ACCENT = "#ff8147";
const TEAL = "#79bfc1";
const PALE = "#8fb2be";
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const lerp = (a, b, t) => a + (b - a) * t;
const radians = (degrees) => (degrees * Math.PI) / 180;
const wide = window.matchMedia("(min-width: 1000px) and (min-aspect-ratio: 1/1)");
const tablet = window.matchMedia("(min-width: 600px) and (max-aspect-ratio: 1/1)");
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const calm = () => lessMotion.matches;

// Shapes only: a fixed seed keeps every paper edge the same on every render.
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hash = (text) => {
  let h = 9;
  for (const char of String(text)) h = Math.imul(h ^ char.charCodeAt(0), 387420489);
  return h >>> 0;
};
const n1 = (value) => value.toFixed(1);

/* ------------------------------ groups ------------------------------ */

// look: which way the picture faces (-1 left, 1 right). see: how much of it shows above the wheel.
const BEASTS = {
  "dragon-slayer": { look: -1, see: [0.4, 0.37] },
  "dragon-red": { look: -1, see: [0.47, 0.42], fire: true, eye: [0.5, 0.86], grow: 0.45 },
  "lion-yellow": { look: 1, see: [0.48, 0.43], fire: true, eye: [0.5, 0.92], grow: 1 },
  "wolf-blue": { look: -1, see: [0.56, 0.5], fire: true, eye: [0.5, 0.92], grow: 1 },
  "penguin-black": { look: 1, see: [0.84, 0.84] },
};
// Setup steps: strongest group darkest and highest.
const STEPS = [
  { paper: "#0c465c", text: "#fff", line: "#5f93a5", soft: "#ffffff14", phone: 204, wide: "min(37vh,25vw)" },
  { paper: "#1c5d74", text: "#fff", line: "#74a5b5", soft: "#ffffff18", phone: 128, wide: "min(28.5vh,19.2vw)" },
  { paper: "#37778d", text: "#fff", line: "#93bccb", soft: "#ffffff1c", phone: 114, wide: "min(24.5vh,16.4vw)" },
  { paper: "#8fbccb", text: "#0c465c", line: "#4c899d", soft: "#ffffff3a", phone: 104, wide: "min(20.5vh,13.6vw)" },
  { paper: "#cfe1e8", text: "#0c465c", line: "#7fa9b8", soft: "#ffffff7a", phone: 92, wide: "min(16.5vh,10.8vw)" },
];
const poolOf = (player) => pools.find((pool) => pool.id === player.poolId);
const beastOf = (player) => poolOf(player)?.beast;
const headUrl = (beast) => `assets/beasts/${beast}-head.webp`;
const headImage = (beast, title = "", face = 0) =>
  `<img class="head${face && face !== BEASTS[beast].look ? " flip" : ""}" src="${headUrl(beast)}" alt="${title}" draggable="false" />`;
const sticker = (beast, face = 0) => {
  const cut = CUTS[beast];
  return `<span class="sticker${face && face !== BEASTS[beast].look ? " flip" : ""}" style="--ar:${cut.w}/${cut.h}"><svg viewBox="0 0 ${cut.w} ${cut.h}" aria-hidden="true"><path class="s" d="${cut.d}"/><path class="k" d="${cut.d}"/></svg><img src="assets/beasts/${beast}.webp" alt="" draggable="false" /></span>`;
};
function playersText(count) {
  if (!count) return "ما فيه لاعبين";
  if (count === 1) return "لاعب واحد";
  if (count === 2) return "لاعبين";
  return count <= 10 ? `${count} لاعبين` : `${count} لاعب`;
}

/* ------------------------------ cut paper ------------------------------ */

(function printGrain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 520;
  const pen = canvas.getContext("2d");
  const random = seeded(7);
  for (let k = 0; k < 26; k += 1) {
    const cx = random() * 520;
    const cy = random() * 520;
    const spread = 30 + random() * 80;
    for (let i = 0; i < 70; i += 1) {
      const angle = random() * TAU;
      const distance = random() ** 0.6 * spread;
      pen.fillStyle = `rgba(255,255,255,${0.05 + random() * 0.2})`;
      const size = 0.5 + random() * 1.1;
      pen.fillRect((cx + Math.cos(angle) * distance + 520) % 520, (cy + Math.sin(angle) * distance + 520) % 520, size, size);
    }
  }
  const url = canvas.toDataURL();
  $("#grainImage").setAttribute("href", url);
  $("defs").insertAdjacentHTML("beforeend", `<pattern id="grainSmall" width="86" height="86" patternUnits="userSpaceOnUse"><image href="${url}" width="86" height="86"/></pattern>`);
})();

function smooth(points) {
  const count = points.length;
  let path = `M${n1(points[0][0])} ${n1(points[0][1])}`;
  for (let i = 0; i < count; i += 1) {
    const a = points[(i - 1 + count) % count];
    const b = points[i];
    const c = points[(i + 1) % count];
    const e = points[(i + 2) % count];
    const length = Math.hypot(c[0] - b[0], c[1] - b[1]) / 3;
    const u = length / (Math.hypot(c[0] - a[0], c[1] - a[1]) || 1);
    const v = length / (Math.hypot(e[0] - b[0], e[1] - b[1]) || 1);
    path += `C${[b[0] + (c[0] - a[0]) * u, b[1] + (c[1] - a[1]) * u, c[0] - (e[0] - b[0]) * v, c[1] - (e[1] - b[1]) * v, c[0], c[1]].map(n1).join(" ")}`;
  }
  return `${path}Z`;
}

// A rounded rectangle cut with scissors: every corner and edge is a little off.
function cutPath(x0, y0, x1, y1, radii, wobble, seed) {
  const random = seeded(seed);
  const jitter = (k) => (random() - 0.5) * 2 * k;
  const r = radii.map((value) => Math.min(value, (y1 - y0) / 2 - 0.5, (x1 - x0) / 2 - 0.5));
  const points = [];
  const corners = [
    [x0 + r[0], y0 + r[0], 180, r[0]],
    [x1 - r[1], y0 + r[1], 270, r[1]],
    [x1 - r[2], y1 - r[2], 0, r[2]],
    [x0 + r[3], y1 - r[3], 90, r[3]],
  ].map((c) => [c[0] + jitter(wobble), c[1] + jitter(wobble * 1.2), c[2], c[3]]);
  corners.forEach((c, i) => {
    for (let k = 0; k <= 4; k += 1) {
      const angle = radians(c[2] + k * 22.5);
      const q = c[3] + jitter(wobble * 0.35);
      points.push([c[0] + Math.cos(angle) * q, c[1] + Math.sin(angle) * q]);
    }
    const from = points[points.length - 1];
    const next = corners[(i + 1) % 4];
    const angle = radians(next[2]);
    const to = [next[0] + Math.cos(angle) * next[3], next[1] + Math.sin(angle) * next[3]];
    const middle = Math.floor(Math.hypot(to[0] - from[0], to[1] - from[1]) / 64);
    for (let k = 1; k <= middle; k += 1) {
      const t = k / (middle + 1);
      points.push([lerp(from[0], to[0], t) + (i % 2 ? jitter(wobble * 0.7) : 0), lerp(from[1], to[1], t) + (i % 2 ? 0 : jitter(wobble * 0.7))]);
    }
  });
  return smooth(
    points.filter((p, i) => {
      const q = points[(i + 1) % points.length];
      return Math.hypot(p[0] - q[0], p[1] - q[1]) > Math.min(5.2, (y1 - y0) * 0.15, Math.max(...r) * 0.3);
    })
  );
}

function roundPath(w, h, wobble, seed) {
  const random = seeded(seed);
  return smooth(
    Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * TAU;
      const k = (random() - 0.5) * 2 * wobble;
      return [w / 2 + Math.cos(angle) * (w / 2 + k), h / 2 + Math.sin(angle) * (h / 2 + k)];
    })
  );
}

// data-cut="radius|wobble|white edge|shadow|side that runs off the screen (l, r or b)"
function dress(el) {
  let svg = $(":scope > .paper", el);
  if (!svg) {
    el.insertAdjacentHTML("afterbegin", '<svg class="paper" aria-hidden="true"><path class="s"/><path class="k"/><path class="f"/><path class="g"/></svg>');
    svg = el.firstElementChild;
  }
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  if (!w || !h) return;
  const key = `${w}x${h}${el.dataset.cut}${el.dataset.seed}`;
  if (el.paperKey === key) return;
  el.paperKey = key;
  const [radius = 14, wobble = 1.6, edge = 3, shadow = 5, bleed = ""] = (el.dataset.cut || "").split("|");
  const r = Math.min(+radius, h / 2);
  const far = 180;
  const seed = hash(el.dataset.seed || w);
  let d;
  if (+radius >= 900) d = roundPath(w, h, +wobble, seed);
  else if (bleed === "r") d = cutPath(0, 0, w + far, h, [r, 0, 0, r], +wobble, seed);
  else if (bleed === "l") d = cutPath(-far, 0, w, h, [0, r, r, 0], +wobble, seed);
  else if (bleed === "b") d = cutPath(0, 0, w, h + far, [r, r, 0, 0], +wobble, seed);
  else d = cutPath(0, 0, w, h, [r, r, r, r], +wobble, seed);
  const [s, k, f, g] = svg.children;
  [s, k, f, g].forEach((path) => path.setAttribute("d", d));
  s.setAttribute("transform", `translate(${-shadow * 0.55} ${shadow})`);
  s.setAttribute("stroke-width", edge * 2);
  k.setAttribute("stroke-width", edge * 2);
  s.style.display = +shadow ? "" : "none";
}
const paperWatcher = new ResizeObserver((entries) => entries.forEach((entry) => dress(entry.target)));
function dressAll(root = document) {
  $$(".cut", root).forEach((el) => {
    if (!el.paperWatched) {
      el.paperWatched = true;
      paperWatcher.observe(el);
    }
    dress(el);
  });
}

// The tapered mark from the wordmark, as a path and on a canvas.
function markPath(x0, y0, x1, y1, r0, r1) {
  const normal = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
  const c = Math.cos(normal);
  const s = Math.sin(normal);
  return `M${n1(x0 + c * r0)} ${n1(y0 + s * r0)}A${n1(r0)} ${n1(r0)} 0 0 1 ${n1(x0 - c * r0)} ${n1(y0 - s * r0)}L${n1(x1 - c * r1)} ${n1(y1 - s * r1)}A${n1(r1)} ${n1(r1)} 0 0 1 ${n1(x1 + c * r1)} ${n1(y1 + s * r1)}Z`;
}
function paintMark(pen, x0, y0, x1, y1, r0, r1) {
  const angle = Math.atan2(y1 - y0, x1 - x0);
  pen.beginPath();
  pen.arc(x0, y0, r0, angle + Math.PI / 2, angle - Math.PI / 2);
  pen.arc(x1, y1, r1, angle - Math.PI / 2, angle + Math.PI / 2);
  pen.closePath();
  pen.fill();
}
const levelMarks = (level) =>
  `<span class="rays" role="img" aria-label="المستوى ${level}"><svg viewBox="0 0 ${level * 13} 26">${Array.from({ length: level }, (_, i) => {
    const o = i - (level - 1) / 2;
    return `<path d="${markPath(level * 6.5 + o * 12.2, 4 + Math.abs(o) * 1.7, level * 6.5 + o * 8, 23 - Math.abs(o) * 0.3, 3.5, 1.9)}"/>`;
  }).join("")}</svg></span>`;

/* ------------------------------ living fire ------------------------------ */

// One WebGL canvas: clean cut-out + fire-only layer + body mask per beast. If anything is
// missing (no WebGL, file://, lost context) the still picture stays in its place.
const Fire = (() => {
  const canvas = document.createElement("canvas");
  let gl = null;
  let uniforms = null;
  let current = null;
  let ready = false;
  const cache = {};
  let turn = 0;
  const vertex = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0,1);}`;
  const fragment = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform sampler2D uB,uF,uM;uniform float t,heat,b[16];uniform vec2 eye;uniform float ar,grow;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.6+n(p*2.1+7.)*.28+n(p*4.3+3.)*.12;}
vec4 tx(sampler2D s,vec2 q){vec2 e=step(vec2(0),q)*step(q,vec2(1));vec4 c=texture(s,q);c.a*=e.x*e.y;return c;}
void main(){
  vec2 p=vec2(v.x*1.7-.35,v.y*1.53-.38);
  float m=texture(uM,clamp(p,.002,.998)).r;
  vec2 d=p-eye;d.x*=ar;float an=(atan(d.x,-d.y)/6.2831853+.5)*16.;
  int i0=int(floor(an))%16;int i1=(i0+1)%16;float f=fract(an);f=f*f*(3.-2.*f);float lev=mix(b[i0],b[i1],f);
  float r=length(d);
  float up=fbm(vec2(p.x*7.,p.y*5.+t*2.2)),sd=fbm(vec2(p.x*5.+9.,p.y*4.+t*1.6));
  float reach=smoothstep(.12,.62,r);
  float upw=mix(.12,1.,smoothstep(-.35,.75,-d.y/max(r,.001)));
  float g=grow*reach*upw*(heat*.10+lev*.19)+(up-.5)*(.11+.12*heat+.08*lev)*reach*upw;
  vec2 q=eye+(p-eye)/(1.+max(g,-.08));
  q.x+=(sd-.5)*(.03+.03*heat+.018*lev)*reach;
  vec4 fl=tx(uF,q);
  float un=smoothstep(.55,1.,texture(uM,clamp(q,.002,.998)).r),nn=fbm(vec2(q.x*17.+3.+sd*2.,q.y*6.+t*2.8));
  fl.a*=mix(1.,smoothstep(.50,.62,nn),un);fl.rgb=mix(fl.rgb,mix(fl.rgb*fl.rgb,min(fl.rgb*1.5+.12,1.),smoothstep(.5,.78,nn)),un);
  vec2 q2=eye+(p-eye)/(1.+max(g,-.05)*1.3+.035*upw*grow);q2.x+=(up-.5)*.06*reach;
  vec4 f2=tx(uF,q2);float lick=smoothstep(.50,.60,up+f2.a*.05)*(.5+heat*.5+lev);f2.a*=smoothstep(.3,.75,f2.a)*clamp(lick,0.,1.);
  fl.rgb=mix(fl.rgb,fl.rgb*fl.rgb*.2+fl.rgb*1.12,clamp(heat*.5+lev*.6,0.,1.));
  float fa=fl.a+f2.a*(1.-fl.a);vec3 fc=(fl.rgb*fl.a+f2.rgb*f2.a*(1.-fl.a))/max(fa,1e-4);
  vec4 bo=tx(uB,p);bo.a*=m;
  float a=bo.a+fa*(1.-bo.a);vec3 c=bo.rgb*bo.a+fc*fa*(1.-bo.a);
  o=vec4(c,a);
}`;

  function start() {
    if (ready || gl === false) return ready;
    try {
      gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" }) || false;
      if (!gl) return false;
      const compile = (type, source) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error("shader");
        return shader;
      };
      const program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
      gl.linkProgram(program);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(program, "a");
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      uniforms = Object.fromEntries(["t", "heat", "eye", "ar", "grow"].map((name) => [name, gl.getUniformLocation(program, name)]));
      uniforms.b = gl.getUniformLocation(program, "b[0]");
      ["uB", "uF", "uM"].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(program, name), i));
      gl.clearColor(0, 0, 0, 0);
      ready = true;
    } catch {
      gl = false;
    }
    return ready;
  }

  function texture(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        try {
          const id = gl.createTexture();
          gl.activeTexture(gl.TEXTURE3); // units 0-2 belong to the animal on screen
          gl.bindTexture(gl.TEXTURE_2D, id);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          resolve(id);
        } catch (error) {
          reject(error);
        }
      };
      image.onerror = reject;
      image.src = url;
    });
  }

  const api = {
    canvas,
    prepare(beast) {
      if (!BEASTS[beast].fire || !start()) return Promise.resolve(null);
      cache[beast] ||= Promise.all(["", "-fire", "-mask"].map((part) => texture(`assets/beasts/${beast}${part}.webp`))).catch(() => null);
      return cache[beast];
    },
    async use(beast) {
      current = null;
      const mine = (turn += 1);
      const textures = await api.prepare(beast);
      if (mine !== turn || !textures || !ready) return false;
      textures.forEach((id, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, id);
      });
      gl.uniform2f(uniforms.eye, ...BEASTS[beast].eye);
      gl.uniform1f(uniforms.ar, CUTS[beast].w / CUTS[beast].h);
      gl.uniform1f(uniforms.grow, BEASTS[beast].grow);
      current = beast;
      return true;
    },
    size(w, h) {
      const width = Math.round(w);
      const height = Math.round(h);
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
    },
    draw(time, heat, bands) {
      if (!current || !ready) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uniforms.t, time);
      gl.uniform1f(uniforms.heat, heat);
      gl.uniform1fv(uniforms.b, bands);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    ready = false;
    gl = false;
    current = null;
    $(".beast")?.classList.remove("alive");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    gl = null;
    Object.keys(cache).forEach((name) => (cache[name] = null));
    const name = beast.name;
    beast.name = "";
    if (name) setBeast(name);
  });
  return api;
})();

/* ------------------------------ the sound, as something to look at ------------------------------ */

const voice = { level: 0, wave: new Float32Array(1024), time: 0 };
function listen(dt) {
  voice.time += dt;
  const target = show || voiceIsPlaying() ? readSoundWave(voice.wave) : 0;
  voice.level = lerp(voice.level, target, target > voice.level ? 0.5 : 0.16);
  if (voice.level < 0.004) voice.level = 0;
}

/* ------------------------------ wheel ------------------------------ */

const TONES = ["#f1f7f9", "#d9e8ee", "#c5dbe4"];
const toneOf = (i, count) => {
  if (count % 2 === 0) return TONES[i % 2];
  return TONES[count % 3 === 1 && count > 1 && i === count - 1 ? 1 : i % 3];
};
// Odd per slice, so the middle of a slice always rests between two pegs.
const pegCount = (slices) => (slices >= 9 ? slices : Math.max(1, slices) * [23, 11, 7, 5, 5, 3, 3, 3][Math.min(Math.max(1, slices), 8) - 1]);
const onWheel = (radius, degrees) => [radius * Math.sin(radians(degrees)), -radius * Math.cos(radians(degrees))];

function slicePath(start, end) {
  const r = 89.6;
  if (end - start > 359.9) return `M0 ${-r}A${r} ${r} 0 1 1 -.01 ${-r}Z`;
  if (end - start < 0.05) return "";
  const [x0, y0] = onWheel(r, start);
  const [x1, y1] = onWheel(r, end);
  return `M0 0L${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${end - start > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`;
}
const rimPath = (() => {
  const random = seeded(31);
  const outer = Array.from({ length: 40 }, (_, i) => {
    const q = 100 + (random() - 0.5) * 1.1;
    return [Math.cos((i / 40) * TAU) * q, Math.sin((i / 40) * TAU) * q];
  });
  const inner = Array.from({ length: 40 }, (_, i) => [Math.cos((-i / 40) * TAU) * 89.4, Math.sin((-i / 40) * TAU) * 89.4]);
  return smooth(outer) + smooth(inner);
})();
const measure = (() => {
  const pen = document.createElement("canvas").getContext("2d");
  return (text, weight = 700) => {
    pen.font = `${weight} 100px "IBM Plex Sans Arabic", system-ui, sans-serif`;
    return pen.measureText(text).width / 100;
  };
})();

// One set of marks around the rim: dots at rest, dashes at speed, rays on landing, a shout with the voice.
const RIM_MARKS = Array.from({ length: 44 }, (_, i) => {
  const random = seeded(i * 91 + 5);
  return { a: ((i + 0.5) * 360) / 44 + (random() - 0.5) * 2.4, z: 0.75 + random() * 0.6, c: i % 4 === 1 ? 1 : i % 4 === 3 ? 2 : 0, ph: random() * 9 };
});

class Wheel {
  constructor(el, { hub, text }) {
    this.el = el;
    this.text = text;
    this.items = [];
    this.slices = [];
    this.rotation = 0;
    this.won = -1;
    this.run = null;
    this.key = "";
    this.pointer = { a: 0, v: 0 };
    this.speed = 0;
    this.burst = 0;
    this.team = null;
    this.R = 0;
    el.innerHTML = `<canvas class="ring"></canvas><div class="behind"></div>
      <div class="disc"><svg class="under" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="103.6" cx="-3" cy="5.6"/><circle r="102.8" class="w"/></svg>
      <div class="rot face"></div><div class="light"></div><div class="rimlight"></div><div class="rot labels" aria-hidden="true"></div>
      <div class="hub cut" data-cut="999|1.3|3|3" data-seed="hub"><span>${hub}</span></div></div>
      <canvas class="pegs"></canvas><svg class="crown" aria-hidden="true"></svg>`;
    this.face = $(".face", el);
    this.labels = $(".labels", el);
    this.ring = $(".ring", el);
    this.pegs = $(".pegs", el);
    this.crown = $(".crown", el);
  }

  get visible() {
    return this.R > 0 && this.el.offsetWidth > 0;
  }

  resize(R, cx, cy) {
    this.R = R;
    this.cx = cx;
    this.cy = cy;
    this.el.style.setProperty("--R", `${R}px`);
    this.el.style.setProperty("--cx", `${cx}px`);
    this.el.style.setProperty("--cy", `${cy}px`);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.half = R * 1.46;
    [this.ring, this.pegs].forEach((canvas) => {
      canvas.width = canvas.height = Math.round(this.half * 2 * this.dpr);
      canvas.style.width = canvas.style.height = `${this.half * 2}px`;
    });
    const main = markPath(0, -1.15 * R, 0, -0.945 * R, 0.072 * R, 0.024 * R);
    const edge = `stroke-width="${0.045 * R}" stroke-linejoin="round"`;
    const side = (x) => `<path d="${markPath(0.225 * x * R, -1.2 * R, 0.135 * x * R, -1.095 * R, 0.036 * R, 0.02 * R)}" fill="#fff" stroke="#fff" stroke-width="${0.03 * R}"/><path d="${markPath(0.225 * x * R, -1.2 * R, 0.135 * x * R, -1.095 * R, 0.036 * R, 0.02 * R)}" fill="${ACCENT}"/>`;
    this.crown.innerHTML = `<g>${this.text ? side(1) + side(-1) : ""}</g><g class="ptr"><g transform="translate(${-0.02 * R} ${0.035 * R})"><path d="${main}" fill="${PALE}" stroke="${PALE}" opacity=".6" ${edge}/></g><path d="${main}" fill="#fff" stroke="#fff" ${edge}/><path d="${main}" fill="${ACCENT}"/><circle cy="${-1.15 * R}" r="${0.028 * R}" fill="${INK}"/></g>`;
    this.tip();
    this.paint();
  }

  // items: [{ label, beast }]. Rebuilds only when something changed.
  set(items, rotation, won = -1) {
    const key = JSON.stringify([items, won, this.text ? rotation : 0]);
    this.rotation = rotation;
    this.won = won;
    if (key !== this.key) {
      this.key = key;
      this.items = items;
      this.build();
    }
    this.turn();
    this.paint();
  }

  build() {
    const count = this.items.length || 1;
    const size = 360 / count;
    this.slices = this.items.map((item, i) => ({ a: i * size, b: (i + 1) * size, s: 1, ...this.fit(item, count) }));
    this.face.innerHTML = `<svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="91" fill="#fff"/>${this.items
      .map((_, i) => `<path class="slice" fill="${this.won === i ? "#fff" : toneOf(i, count)}"/>`)
      .join("")}${this.won >= 0 && count > 1 ? '<path class="won"/>' : ""}<circle r="88.2" class="inner"/><path fill-rule="evenodd" fill="var(--ink)" d="${rimPath}"/><path fill-rule="evenodd" fill="url(#grainSmall)" d="${rimPath}"/><circle r="90.6" fill="none" stroke="#fff" stroke-width="1.5"/></svg>`;
    this.labels.innerHTML = this.items
      .map((item, i) => {
        const slice = this.slices[i];
        const picture = item.beast ? `<span class="pic" style="width:${slice.w / 2}%">${this.standing(item, count) ? sticker(item.beast) : headImage(item.beast)}</span>` : "";
        return `${picture}<span class="lab" dir="rtl" lang="ar" style="font-size:calc(var(--R) * ${(slice.size / 100).toFixed(4)})">${escapeHtml(item.label)}</span>`;
      })
      .join("");
    this.place();
  }

  // Whole body, or the head alone when the slice is narrow. A last player's picture must end above the badge.
  standing(item, count) {
    return count <= 4 && !(count === 1 && item.beast === "dragon-slayer");
  }

  // Name size and picture box that fit one slice.
  fit(item, count) {
    if (this.text) {
      const lane = 2 * 44 * Math.tan(Math.PI / Math.max(count, 3)) * 0.62;
      return { size: Math.min(13, lane, 57 / measure(item.label, 600)) };
    }
    const chord = count === 1 ? 999 : 2 * 72 * Math.tan(Math.PI / Math.max(count, 2.4));
    const size = Math.min(count <= 4 ? 21 : count <= 6 ? 17.5 : 14.5, Math.min(chord * 0.84, 78) / measure(item.label));
    if (!item.beast) return { size, w: 0, rp: 0 };
    const cut = this.standing(item, count) ? CUTS[item.beast] : { w: 220, h: 196 };
    const top = count <= 4 ? 65.5 : 66;
    const slayer = item.beast === "dragon-slayer" && count > 1 && count <= 4;
    const h0 = slayer ? 74 : count === 1 ? 41 : count <= 3 ? 48 : count <= 4 ? 42 : count <= 6 ? 32 : 24;
    const w0 = count === 1 ? 82 : Math.min(66, 2 * (top - h0 * 0.5) * Math.tan(Math.PI / Math.max(count, 2.6)) * 0.86);
    const k = Math.min(h0 / cut.h, w0 / cut.w);
    return { size, rp: top - (cut.h * k) / 2, w: cut.w * k };
  }

  place() {
    const paths = $$(".slice", this.face);
    const names = $$(".lab", this.labels);
    const pictures = $$(".pic", this.labels);
    this.slices.forEach((slice, i) => {
      const middle = (slice.a + slice.b) / 2;
      paths[i]?.setAttribute("d", slicePath(slice.a, slice.b));
      const [x, y] = onWheel((this.text ? 55.5 : 75.6) / 2, middle);
      const tilt = this.text ? uprightWheelLabelRotation(middle + this.upright) - this.upright : middle;
      if (names[i]) {
        names[i].style.left = `${50 + x}%`;
        names[i].style.top = `${50 + y}%`;
        names[i].style.transform = `translate(-50%,-50%) rotate(${tilt}deg) scale(${slice.s})`;
      }
      if (pictures[i]) {
        const [u, v] = onWheel(slice.rp / 2, middle);
        pictures[i].style.left = `${50 + u}%`;
        pictures[i].style.top = `${50 + v}%`;
        pictures[i].style.transform = `translate(-50%,-50%) rotate(${middle}deg) scale(${slice.s})`;
      }
    });
    const winner = this.slices[this.won];
    if (winner) $(".won", this.face)?.setAttribute("d", slicePath(winner.a + 0.8, winner.b - 0.8));
  }

  // The angle the wheel will rest at: text labels are laid out to be upright there.
  get upright() {
    return this.run ? this.run.from + this.run.delta : this.rotation;
  }

  turn() {
    this.face.style.transform = this.labels.style.transform = `rotate(${this.rotation}deg)`;
  }

  // keep(oldIndex) -> new index or -1. A slice that left folds shut like a fan while the wheel gathers speed.
  start({ items, from, delta, keep }) {
    const travel = calm() ? delta % 360 : delta;
    this.won = -1;
    this.burst = 0;
    this.team = null;
    this.rotation = from;
    this.run = { from, delta: travel, t0: performance.now(), morph: null };
    this.key = "";
    const old = this.slices.map((slice) => ({ ...slice }));
    const goal = old.map((_, i) => keep(i));
    if (old.length > items.length && goal.filter((i) => i >= 0).length === items.length) {
      const size = 360 / items.length;
      let edge = 0;
      const target = goal.map((i) => {
        if (i < 0) return [edge, edge];
        edge = (i + 1) * size;
        return [i * size, edge];
      });
      $$(".slice", this.face).forEach((path, i) => path.setAttribute("fill", toneOf(i, old.length)));
      $(".won", this.face)?.remove();
      this.run.morph = { time: 600, step: (t) => old.forEach((slice, i) => Object.assign(this.slices[i], { a: lerp(slice.a, target[i][0], t), b: lerp(slice.b, target[i][1], t), s: goal[i] < 0 ? Math.max(0, 1 - t * 1.7) : 1 })) };
      this.nextItems = items;
    } else {
      this.items = items;
      this.nextItems = null;
      this.build();
      if (old.length && !calm()) this.run.morph = { time: 420, step: (t) => this.slices.forEach((slice) => (slice.s = t)) };
    }
    if (calm() && this.nextItems) this.endMorph();
    wake();
  }

  endMorph() {
    if (this.nextItems) {
      this.items = this.nextItems;
      this.nextItems = null;
      this.build();
    }
    if (this.run) this.run.morph = null;
  }

  // Called by the rule timer: whatever the animation was doing, the wheel now rests on the pick.
  land(items, rotation, won) {
    this.endMorph();
    this.run = null;
    this.speed = 0;
    this.set(items, rotation, won);
    if (!calm()) this.burst = 1;
    wake();
  }

  step(now, dt) {
    let busy = false;
    const before = this.rotation;
    if (this.run) {
      const run = this.run;
      const spent = now - run.t0;
      const progress = clamp(spent / (SPIN_SECONDS * 1000), 0, 1);
      if (run.morph) {
        const t = clamp(spent / run.morph.time, 0, 1);
        run.morph.step(t * t * (3 - 2 * t));
        this.place();
        if (t >= 1) this.endMorph();
      }
      const travelled = calm() ? run.delta * (1 - (1 - progress) ** 2) : wheelTravel(progress, run.delta);
      this.rotation = run.from + travelled;
      this.speed = lerp(this.speed, progress >= 1 ? 0 : Math.abs(this.rotation - before) / dt, 0.5);
      this.turn();
      busy = progress < 1;
    }
    const spring = this.pointer;
    if (this.run || Math.abs(spring.a) > 0.002 || Math.abs(spring.v) > 0.02) {
      this.push(before, this.rotation, dt);
      busy = true;
    } else spring.a = spring.v = 0;
    this.tip();
    if (this.burst > 0.01) {
      this.burst *= 0.02 ** dt;
      busy = true;
    } else this.burst = 0;
    if (this.team && voice.level > 0) busy = true;
    this.paint();
    return busy;
  }

  // The pointer is a sprung blade: every real peg pushes it aside and lets go.
  push(from, to, dt) {
    const step = 360 / pegCount(this.slices.length);
    const count = Math.max(1, Math.ceil(dt / 0.0016));
    const h = dt / count;
    const w = TAU * 10.5;
    const spring = this.pointer;
    for (let i = 1; i <= count; i += 1) {
      const angle = lerp(from, to, i / count);
      let d = ((angle % step) + step) % step;
      if (d > step / 2) d -= step;
      spring.v += (-w * w * spring.a - 0.3 * w * spring.v) * h;
      spring.a += spring.v * h;
      if (d > -2.1 && d < 4.3 && from !== to) {
        const need = (0.95 * radians(d + 2.1)) / 0.205;
        if (spring.a < need) {
          spring.a = need;
          spring.v = Math.max(spring.v, ((0.95 * radians((to - from) / dt)) / 0.205) * 0.35);
        }
      }
      spring.a = clamp(spring.a, -0.5, 0.62);
    }
  }

  tip() {
    $(".ptr", this.crown)?.setAttribute("transform", `rotate(${n1(-this.pointer.a * 57.3)} 0 ${-1.15 * this.R})`);
  }

  paint() {
    if (!this.R) return;
    const { R, dpr, half } = this;
    const pen = this.ring.getContext("2d");
    pen.setTransform(dpr, 0, 0, dpr, 0, 0);
    pen.clearRect(0, 0, half * 2, half * 2);
    pen.translate(half, half);
    const fast = clamp(this.speed / 900, 0, 1);
    const colors = this.team === "two" ? ["#4b9ea1", INK, TEAL] : this.team === "one" ? [INK, INK, "#7fb0c0"] : [INK, ACCENT, "#7fb0c0"];
    const tight = wide.matches && window.innerWidth < 1100 ? 0.5 : 1;
    const reach = tight * Math.max(R * 0.05, Math.min(R * 0.22, this.el.offsetWidth / 2 - R * 1.16));
    for (const mark of RIM_MARKS) {
      const off = (((mark.a % 360) + 540) % 360) - 180;
      if (Math.abs(off) < 19) continue;
      const s = Math.sin(radians(off));
      const k = -Math.cos(radians(off));
      const base = 1.135 * R;
      const z = R * 0.0135 * mark.z + 0.7;
      pen.fillStyle = colors[mark.c];
      if (fast > 0.02) {
        const tail = radians(off) - radians(2 + 9 * fast * mark.z);
        pen.globalAlpha = 0.35 + 0.65 * fast;
        paintMark(pen, s * base, k * base, Math.sin(tail) * base, -Math.cos(tail) * base, z * 1.15, z * 0.6);
        pen.globalAlpha = 1;
        continue;
      }
      const shout = this.team ? voice.level * (0.3 + 0.7 * Math.abs(Math.sin(mark.ph + voice.time * 8.5 + Math.sin(mark.a * 0.09 + voice.time * 3.3) * 2))) : 0;
      const length = reach * clamp(shout * 1.1 + this.burst * 0.9 * mark.z, 0, 1);
      if (length > 1.5) {
        const out = base + this.burst * R * 0.02;
        paintMark(pen, s * (out + length), k * (out + length), s * (out - z), k * (out - z), z * 1.62, z * 0.95);
      } else {
        pen.beginPath();
        pen.arc(s * base, k * base, z * 1.05, 0, TAU);
        pen.fill();
      }
    }
    const pin = this.pegs.getContext("2d");
    pin.setTransform(dpr, 0, 0, dpr, 0, 0);
    pin.clearRect(0, 0, half * 2, half * 2);
    pin.translate(half, half);
    const count = pegCount(this.slices.length);
    const smear = radians(clamp(this.speed / 60, 0, 12));
    const size = R * 0.0235;
    const at = R * 0.948;
    for (let i = 0; i < count; i += 1) {
      const angle = radians((i * 360) / count + this.rotation);
      const x = Math.sin(angle) * at;
      const y = -Math.cos(angle) * at;
      if (smear > 0.03) {
        pin.lineCap = "round";
        pin.lineWidth = size * 1.9;
        pin.strokeStyle = ACCENT;
        pin.globalAlpha = clamp(1.1 - smear * 3, 0.45, 1);
        pin.beginPath();
        pin.arc(0, 0, at, angle - Math.PI / 2 - smear, angle - Math.PI / 2);
        pin.stroke();
        pin.globalAlpha = 1;
        continue;
      }
      // The light never moves with the wheel: crescent and glint keep their side.
      pin.fillStyle = "#04222f8c";
      pin.beginPath();
      pin.arc(x - size * 0.45, y + size * 0.75, size * 1.08, 0, TAU);
      pin.fill();
      pin.fillStyle = ACCENT;
      pin.beginPath();
      pin.arc(x, y, size, 0, TAU);
      pin.fill();
      pin.fillStyle = "#fff3d6";
      pin.beginPath();
      pin.arc(x + size * 0.3, y - size * 0.34, size * 0.36, 0, TAU);
      pin.fill();
    }
  }

  center() {
    const box = this.el.getBoundingClientRect();
    return { x: box.left + this.cx, y: box.top + this.cy };
  }
}

const nameWheel = new Wheel($("#nameStage"), { hub: "سين<br>جيم", text: false });
const categoryWheel = new Wheel($("#categoryStage"), { hub: "الفئات", text: true });
$(".disc", nameWheel.el).setAttribute("role", "img");
$(".disc", nameWheel.el).setAttribute("aria-label", "عجلة سحب الأسماء");
$(".disc", categoryWheel.el).setAttribute("role", "img");
$(".disc", categoryWheel.el).setAttribute("aria-label", "عجلة سحب الفئات");
const emptyWheel = ["جاهز", "قرعة", "اسم", "سحب"].map((label) => ({ label }));

/* ------------------------------ the beast ------------------------------ */

// There is one big beast. It stands behind the wheel, ducks, and comes out in front with the name.
const beast = { el: document.createElement("div"), name: null, place: "down", w: 0, h: 0, heat: 0.15, painted: 0, slow: 0, scale: 1 };
beast.el.className = "beast";
beast.el.innerHTML = '<div class="beast-in"><svg class="outline" aria-hidden="true"><path/></svg><img alt="" draggable="false" /></div>';
$(".beast-in", beast.el).append(Fire.canvas);

function setBeast(name) {
  if (beast.name === name) return;
  beast.name = name;
  const cut = CUTS[name];
  $("img", beast.el).src = `assets/beasts/${name}.webp`;
  const outline = $(".outline", beast.el);
  outline.setAttribute("viewBox", `0 0 ${cut.w} ${cut.h}`);
  outline.firstChild.setAttribute("d", cut.d);
  beast.el.dataset.beast = name;
  if (beast.place === "up") layBeastBehind(); // every animal has its own shape
  beast.el.classList.remove("alive");
  if (calm()) return;
  Fire.use(name).then((alive) => {
    if (beast.name !== name) return;
    beast.el.classList.toggle("alive", alive);
    beast.painted = 0;
    wake();
  });
}

function sizeBeast(w, h) {
  beast.w = w;
  beast.h = h;
  beast.el.style.width = `${w}px`;
  beast.el.style.height = `${h}px`;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6) * beast.scale;
  const fit = Math.min(1, 1300 / (w * 1.7 * dpr));
  Fire.size(w * 1.7 * dpr * fit, h * 1.53 * dpr * fit);
  beast.painted = 0;
}

function layBeastBehind() {
  if (!beast.name || beast.place === "front") return;
  const { R, cx, cy } = nameWheel;
  const info = BEASTS[beast.name];
  const cut = CUTS[beast.name];
  const see = info.see[wide.matches ? 1 : 0];
  const ratio = cut.w / cut.h;
  const wheelTop = cy - R;
  const over = wide.matches ? 12 : 20;
  let h = (wheelTop + over) / see;
  h = Math.min(h, (R * (wide.matches ? 2.5 : 2.3)) / ratio, R * 3.1);
  h = Math.max(h, R * 1.05);
  sizeBeast(h * ratio, h);
  const top = Math.max(-over, wheelTop - h * see);
  Object.assign(beast.el.style, { left: `${cx - (h * ratio) / 2}px`, top: `${top}px` });
  beast.duck = `translateY(${cy - top - h / 2}px) scale(${Math.min(0.55, (R * 1.3) / Math.hypot(h * ratio, h))})`;
}

function beastBehind(up, quick = false) {
  if (!beast.name) return;
  const holder = $(".behind", nameWheel.el);
  const wasUp = beast.place === "up";
  if (beast.el.parentNode !== holder) holder.append(beast.el);
  beast.place = up ? "up" : "down";
  layBeastBehind();
  beast.el.getAnimations().forEach((animation) => animation.cancel());
  beast.el.style.visibility = up ? "visible" : "hidden";
  if (calm() || quick || wasUp === up) return;
  beast.el.style.visibility = "visible";
  if (up) {
    beast.el.animate([{ transform: beast.duck }, { transform: "translateY(-3.5%) scale(1.03)", offset: 0.62 }, { transform: "none" }], { duration: 560, easing: "cubic-bezier(.3,.8,.4,1)" });
  } else {
    beast.el.animate([{ transform: "none" }, { transform: beast.duck }], { duration: 250, easing: "cubic-bezier(.5,0,.8,.5)" }).onfinish = () => {
      if (beast.place === "down") beast.el.style.visibility = "hidden";
    };
  }
}

const bands = new Float32Array(16);
function stepFire(now) {
  const seen = beast.place !== "down" && beast.el.classList.contains("alive") && beast.el.offsetWidth > 0;
  if (!seen || calm()) return false;
  const gap = now - beast.painted;
  if (gap < 30) return true;
  // A phone that cannot keep up gets a softer picture, never a slower wheel.
  if (beast.painted && gap > 70) beast.slow += 1;
  if (beast.slow > 25 && beast.scale > 0.5) {
    beast.slow = 0;
    beast.scale *= 0.72;
    sizeBeast(beast.w, beast.h);
  }
  beast.painted = now;
  const goal = 0.16 + voice.level * 0.7 + (show?.phase === "front" ? 0.18 : 0);
  beast.heat = lerp(beast.heat, goal, 0.12);
  for (let i = 0; i < 16; i += 1) bands[i] = voice.level * (0.55 + 0.45 * Math.sin(i * 1.7 + voice.time * 7));
  Fire.draw(now / 1000, beast.heat, bands);
  return true;
}

/* ------------------------------ reveal ------------------------------ */

nameWheel.el.insertAdjacentHTML(
  "beforeend",
  `<div class="hero" aria-hidden="true"><svg class="blob"><path class="sh"/><path class="kl"/><path class="fl"/><path class="gr"/></svg><div class="big"></div>
   <div class="ban cut" data-seed="ban"><span class="ban-name" dir="rtl"></span><canvas class="wave"></canvas></div><div class="to cut" data-seed="to"><span></span></div></div>`
);
const hero = $(".hero", nameWheel.el);
const waveCanvas = $(".wave", hero);

// show = the pick now on stage. hold -> front -> (flight) -> null
let show = null;
let livePlayer = null;
let resultsTimer = 0;
const later = (ms, job) => window.setTimeout(job, ms);

function stagePlayerSpin({ from, delta, count }) {
  try {
    window.clearTimeout(resultsTimer);
    if (show) settle(true);
    const queue = currentQueue();
    const items = queue.map((player) => ({ label: player.name, beast: beastOf(player) }));
    const sameGroup = nameWheel.items.length === count + 1 && nameWheel.group === queue[0].poolId && nameWheel.won >= 0;
    const won = nameWheel.won;
    const name = beastOf(queue[0]);
    nameWheel.group = queue[0].poolId;
    nameWheel.start({ items, from, delta, keep: (i) => (!sameGroup || i === won ? -1 : i > won ? i - 1 : i) });
    if (beast.name !== name && beast.place === "up") {
      beastBehind(false);
      later(calm() ? 0 : 240, () => {
        setBeast(name);
        beastBehind(true);
      });
    } else {
      setBeast(name);
      beastBehind(true);
    }
  } catch (error) {
    console.error(error);
  }
  return pegTiming(from, count);
}

function pegTiming(from, count) {
  const step = 360 / pegCount(count);
  return { step, first: step - (((from % step) + step) % step) };
}

function stagePlayerLanded(info) {
  try {
    if (show) settle(true);
    const items = wheelItems().map((player) => ({ label: player.label, beast: beastOf(player) }));
    if (typeof undoData === "string") hideToast(); // an old undo must not take back this pick
    nameWheel.land(items, state.rotation, info.index);
    show = { ...info, phase: "hold", timers: [] };
    livePlayer = info.player;
    show.timers.push(later(calm() ? 60 : 90, () => beastBehind(false)), later(calm() ? 80 : 330, bringForward));
  } catch (error) {
    console.error(error);
  }
}

function bringForward() {
  if (!show) return;
  show.phase = "front";
  const { player, team } = show;
  const { R } = nameWheel;
  const name = beastOf(player);
  const cut = CUTS[name];
  nameWheel.team = team;
  hero.dataset.team = team;
  const slayer = name === "dragon-slayer";
  const tall = slayer ? 2 : name === "penguin-black" ? 1.06 : 1.26;
  const k = Math.min((R * tall) / cut.h, (R * 1.74) / cut.w);
  setBeast(name);
  beast.place = "front";
  $(".big", hero).append(beast.el);
  beast.el.getAnimations().forEach((animation) => animation.cancel());
  sizeBeast(cut.w * k, cut.h * k);
  Object.assign(beast.el.style, { left: `${(-cut.w * k) / 2}px`, top: `${slayer ? -0.6 * R : 0.05 * R - (cut.h * k) / 2}px`, visibility: "visible" });

  const banner = $(".ban", hero);
  const label = $(".ban-name", hero);
  label.textContent = player.name;
  const size = Math.min(0.32, 1.62 / measure(player.name));
  label.style.fontSize = `${size * R}px`;
  banner.dataset.cut = `${0.13 * R}|${0.013 * R}|${0.026 * R}|${0.045 * R}`;
  const to = $(".to", hero);
  $("span", to).textContent = `مع ${teamLabel(team)}`;
  to.dataset.cut = `${0.09 * R}|${0.008 * R}|${0.014 * R}|${0.03 * R}`;
  hero.classList.add("on");
  nameWheel.el.classList.add("showing");
  $$(".pic", nameWheel.labels)[show.index]?.classList.add("out");
  dressAll(hero);
  waveCanvas.width = waveCanvas.clientWidth * nameWheel.dpr;
  waveCanvas.height = waveCanvas.clientHeight * nameWheel.dpr;
  stepHero(true);
  renderDraw();
  const stay = show.finished ? 3000 : 2500;
  show.timers.push(later(calm() ? 1700 : stay, () => settle(false)));
  if (calm()) return;
  const back = { fill: "backwards" };
  const pop = "cubic-bezier(.2,1.5,.4,1)";
  $(".blob", hero).animate([{ transform: "scale(0) rotate(-40deg)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,1.35,.4,1)", ...back });
  $(".big", hero).animate([{ transform: `translateY(${-0.42 * R}px) scale(.3)` }, { transform: `translateY(${-0.14 * R}px) scale(1.12)`, offset: 0.55 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.25,.9,.35,1)", ...back });
  banner.animate([{ clipPath: "inset(-30% -10% -60% 110%)", transform: "translateX(12%)" }, { clipPath: "inset(-30% -10% -60% -10%)", transform: "none" }], { duration: 420, delay: 240, easing: "cubic-bezier(.2,.8,.2,1)", ...back });
  to.animate([{ transform: "scale(0) rotate(9deg)" }, { transform: "none" }], { duration: 360, delay: 480, easing: pop, ...back });
  if (state.activeScreen === "randomize") throwMarks(nameWheel.center(), nameWheel.R, team);
  wake();
}

// The paper behind the beast breathes with the clip; the line under the name is the clip itself.
function stepHero(force = false) {
  if (show?.phase !== "front") return false;
  const { R, dpr } = nameWheel;
  const level = voice.level;
  const t = voice.time;
  const points = Array.from({ length: 30 }, (_, i) => {
    const angle = (i / 30) * TAU;
    const q = R * 0.64 * (1 + 0.022 * Math.sin(i * 2.7 + 1) + 0.016 * Math.sin(i * 5.1) + level * (0.04 + 0.06 * Math.sin(i * 2.09 + t * 11) * Math.sin(i * 0.8 + t * 4.2)));
    return [Math.cos(angle) * q * 1.24, R * 0.08 + Math.sin(angle) * q];
  });
  const d = smooth(points);
  const [shadow, edge, fill, grain] = $$(".blob path", hero);
  [shadow, edge, fill, grain].forEach((path) => path.setAttribute("d", d));
  shadow.setAttribute("transform", `translate(${-0.03 * R} ${0.055 * R})`);
  shadow.style.strokeWidth = `${0.06 * R}px`;
  edge.style.strokeWidth = `${0.055 * R}px`;
  $(".beast-in", beast.el).style.transform = `scale(${1 + level * 0.05})`;

  const pen = waveCanvas.getContext("2d");
  const w = waveCanvas.width / dpr;
  const h = waveCanvas.height / dpr;
  pen.setTransform(dpr, 0, 0, dpr, 0, 0);
  pen.clearRect(0, 0, w, h);
  pen.strokeStyle = ACCENT;
  pen.lineCap = pen.lineJoin = "round";
  pen.lineWidth = Math.max(4, R * 0.03);
  pen.beginPath();
  const steps = 26;
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const ends = Math.sin(Math.PI * u) ** 0.7;
    const sample = voice.wave[Math.floor(u * 700) + 40] || 0;
    const y = h / 2 + clamp(sample * 3.4, -1, 1) * ends * (h / 2 - pen.lineWidth / 2) * clamp(level * 3, 0, 1);
    const x = pen.lineWidth / 2 + u * (w - pen.lineWidth);
    if (i) pen.lineTo(x, y);
    else pen.moveTo(x, y);
  }
  pen.stroke();
  return !force;
}

// The player leaves the wheel for the line that is waiting in the team list.
function settle(fast) {
  if (!show) return;
  const pick = show;
  pick.timers.forEach((id) => window.clearTimeout(id));
  const wasFront = pick.phase === "front";
  let row = $(`.team.${pick.team} .row.pending`);
  const arrive = () => {
    if (flightPlayer === pick.player) flightPlayer = null;
    renderTeams();
    const landed = $(`.team.${pick.team} [data-key="${state.teams[pick.team].indexOf(pick.player)}"]`);
    if (landed && !calm() && state.activeScreen === "randomize") {
      const hidden = pick.team === "one" ? "-40% -60px -40% 100%" : "-40% 100% -40% -60px";
      $(".paper", landed)?.animate([{ clipPath: `inset(${hidden})` }, { clipPath: "inset(-40% -60px)" }], { duration: 360, easing: "cubic-bezier(.2,.8,.2,1)" });
      const head = $(".head", landed);
      head?.animate([{ scale: "1.4" }, { scale: "1" }], { duration: 420, easing: "cubic-bezier(.2,1.7,.4,1)" });
      const box = head?.getBoundingClientRect();
      if (box) popMarks(box.left + box.width / 2, box.top + box.height / 2, box.height * 0.6);
    }
    if (pick.finished) finishDraw();
    wake();
  };
  const head = headImage(beastOf(pick.player));
  const from = wasFront ? $(".big .beast", hero).getBoundingClientRect() : null;
  const bannerBox = wasFront ? $(".ban-name", hero).getBoundingClientRect() : null;
  show = null;
  nameWheel.team = null;
  hero.classList.remove("on");
  nameWheel.el.classList.remove("showing");
  $$(".pic.out", nameWheel.labels).forEach((el) => el.classList.remove("out"));
  if (laid.late) layDraw();
  if (!state.spinning && !pick.finished && groupNow()) setBeast(groupNow().beast);
  if (beast.place === "front") {
    beast.place = "down";
    $(".beast-in", beast.el).style.transform = "";
    if (state.spinning || pick.finished) beastBehind(false, true);
    else beastBehind(true);
  } else if (!pick.finished && beast.place === "down" && !state.spinning) beastBehind(true);
  if (calm() || !row || !from || !row.offsetWidth) {
    arrive();
    return renderDraw();
  }

  flightPlayer = pick.player;
  renderDraw();
  row = $(`.team.${pick.team} .row.pending`); // the lists were just drawn again
  if (!row) {
    arrive();
    return renderDraw();
  }
  const slot = $(".slot", row).getBoundingClientRect();
  const words = document.createRange();
  words.selectNodeContents($(".nm", row));
  const nameSpot = words.getBoundingClientRect();
  const headEl = document.createElement("div");
  headEl.className = "fly";
  headEl.innerHTML = head;
  const size = slot.height * 1.2;
  const big = Math.min(from.height * 0.7, nameWheel.R);
  headEl.style.height = `${big}px`;
  const nameEl = document.createElement("div");
  nameEl.className = "fly fly-name";
  nameEl.textContent = pick.player.name;
  nameEl.style.fontSize = $(".ban-name", hero).style.fontSize;
  document.body.append(headEl, nameEl); // the name stays readable in front of the animal
  const center = (box) => ({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  const lift = Math.min(slot.top, from.top + from.height / 2) - nameWheel.R * (wide.matches ? 0.4 : 0.16);
  const duration = fast ? 420 : 760;
  const rowName = parseFloat(getComputedStyle($(".nm", row)).fontSize) / parseFloat(nameEl.style.fontSize);
  fly(headEl, center(from), center(slot), { duration, lift, scale: size / big, tilt: pick.team === "one" ? 14 : -14, done: arrive });
  fly(nameEl, center(bannerBox), center(nameSpot), { duration, lift: lift + nameWheel.R * 0.3, scale: rowName, tilt: 0, fade: true });
}
let flightPlayer = null;

function finishDraw() {
  resultsTimer = later(calm() ? 300 : 700, () => {
    if (state.activeScreen === "randomize" && !remainingPlayers().length && allPlayers().length) {
      partyPending = true;
      navigateTo("results");
      render();
    }
  });
}
let partyPending = false;

// A reset or an edited roster ends whatever was on stage.
function clearStage() {
  window.clearTimeout(resultsTimer);
  if (show) {
    show.timers.forEach((id) => window.clearTimeout(id));
    show = null;
  }
  flights.length = 0;
  $$(".fly").forEach((el) => el.remove());
  flightPlayer = livePlayer = null;
  nameWheel.team = null;
  nameWheel.run = null;
  nameWheel.nextItems = null;
  nameWheel.speed = nameWheel.burst = 0;
  nameWheel.key = "";
  hero.classList.remove("on");
  nameWheel.el.classList.remove("showing");
  if (beast.place === "front") {
    beast.place = "down";
    $(".beast-in", beast.el).style.transform = "";
  }
  if (laid.late) relayout();
}

const flights = [];
function fly(el, from, to, options) {
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  el.style.transform = `translate(${from.x - w / 2}px,${from.y - h / 2}px)`;
  flights.push({ el, from, to, t0: performance.now(), w, h, ...options });
  wake();
}
function stepFlights(now) {
  for (let i = flights.length - 1; i >= 0; i -= 1) {
    const f = flights[i];
    const x = clamp((now - f.t0) / f.duration, 0, 1);
    const e = x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
    const q = 1 - e;
    const mx = (f.from.x + f.to.x) / 2;
    const px = q * q * f.from.x + 2 * q * e * mx + e * e * f.to.x;
    const py = q * q * f.from.y + 2 * q * e * f.lift + e * e * f.to.y;
    const bump = Math.sin(Math.PI * e);
    f.el.style.transform = `translate(${px - f.w / 2}px,${py - f.h / 2}px) rotate(${f.tilt * bump}deg) scale(${lerp(1, f.scale, e) * (1 + 0.1 * bump)})`;
    if (f.fade) f.el.style.opacity = clamp((1 - e) * 5, 0, 1);
    if (x >= 1) {
      flights.splice(i, 1);
      f.el.remove();
      f.done?.();
    }
  }
  return flights.length > 0;
}

/* ------------------------------ categories on stage ------------------------------ */

let categoryShow = null;
function stageCategorySpin({ from, delta, count }) {
  try {
    settleCategory(true);
    const queue = availableCategoryQueue();
    const ids = queue.map((category) => category.id);
    const old = categoryWheel.ids || [];
    categoryWheel.start({ items: queue.map((category) => ({ label: category.title })), from, delta, keep: (i) => ids.indexOf(old[i]) });
    categoryWheel.ids = ids;
  } catch (error) {
    console.error(error);
  }
  return pegTiming(from, count);
}

function stageCategoryLanded({ category, index }) {
  try {
    if (typeof undoData === "string") hideToast();
    categoryWheel.land(categoryWheel.nextItems || categoryWheel.items, state.categoryRotation, index);
    categoryShow = { category, timers: [] };
    categoryShow.timers.push(later(calm() ? 60 : 320, bringCard));
  } catch (error) {
    console.error(error);
  }
}

function bringCard() {
  if (!categoryShow) return;
  const { category } = categoryShow;
  const card = document.createElement("div");
  card.className = "bigcard";
  card.innerHTML = cardHtml(category);
  categoryWheel.el.append(card);
  categoryShow.card = card;
  if (!calm()) {
    card.animate([{ transform: "translate(-50%,-50%) translateY(-60%) scale(.15) rotate(-14deg)" }, { transform: "translate(-50%,-50%) scale(1.06) rotate(3deg)", offset: 0.6 }, { transform: "translate(-50%,-50%) rotate(-2deg)" }], { duration: 480, easing: "cubic-bezier(.25,.9,.35,1)" });
    if (state.activeScreen === "categories") throwMarks(categoryWheel.center(), categoryWheel.R, null);
  }
  categoryShow.timers.push(later(calm() ? 1200 : 1500, () => settleCategory(false)));
  wake();
}

function settleCategory(fast) {
  if (!categoryShow) return;
  const { category, card, timers } = categoryShow;
  timers.forEach((id) => window.clearTimeout(id));
  categoryShow = null;
  const slot = $(`#selectedCategories [data-id="${category.id}"]`);
  const arrive = () => {
    if (flyingCategory === category.id) flyingCategory = null;
    renderCategories();
    const landed = $(`#selectedCategories [data-id="${category.id}"] .art`);
    if (landed && !calm() && state.activeScreen === "categories") {
      landed.animate([{ scale: "1.12" }, { scale: "1" }], { duration: 380, easing: "cubic-bezier(.2,1.7,.4,1)" });
      const box = landed.getBoundingClientRect();
      popMarks(box.left + box.width / 2, box.top + box.height / 2, box.height * 0.6);
    }
    if (state.selectedCategories.length === 6 && state.activeScreen === "categories" && !calm()) paperRain();
    wake();
  };
  const from = card?.firstElementChild.getBoundingClientRect();
  card?.remove();
  if (calm() || !slot || !from?.width) return arrive();
  flyingCategory = category.id;
  const to = $(".art", slot).getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "fly";
  el.innerHTML = cardHtml(category);
  el.style.width = `${from.width}px`;
  document.body.append(el);
  const center = (box) => ({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  fly(el, center(from), center(to), { duration: fast ? 360 : 620, lift: Math.min(from.top, to.top) - 10, scale: to.height / from.height, tilt: 10, done: arrive });
}
let flyingCategory = null;

function clearCategoryStage() {
  categoryShow?.timers.forEach((id) => window.clearTimeout(id));
  categoryShow?.card?.remove();
  categoryShow = null;
  flyingCategory = null;
  categoryWheel.run = null;
  categoryWheel.nextItems = null;
  categoryWheel.speed = categoryWheel.burst = 0;
  categoryWheel.key = "";
  categoryWheel.won = -1;
}

/* ------------------------------ thrown paper ------------------------------ */

const fx = $("#fx");
const bits = [];
function throwMarks({ x, y }, R, team) {
  const colors = team === "two" ? [TEAL, INK] : [INK, ACCENT];
  for (let i = 0; i < 30; i += 1) {
    const a = ((i + 0.5) / 30) * TAU;
    bits.push({ x: x + Math.cos(a) * R * 1.2, y: y + Math.sin(a) * R * 1.2, vx: Math.cos(a) * R * 3.2, vy: Math.sin(a) * R * 3.2, a, va: 0, z: R * (0.02 + (i % 3) * 0.005), life: 0.6, t: 0, color: colors[i % 3 === 2 ? 1 : 0], kind: 0 });
  }
}
function popMarks(x, y, r) {
  const speed = Math.min(r * 5, 380);
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * TAU - 0.4;
    bits.push({ x: x + Math.cos(a) * r * 0.9, y: y + Math.sin(a) * r * 0.9, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, a, va: 0, z: clamp(r * 0.075, 2.2, 5.6), life: 0.5, t: 0, color: i % 3 === 1 ? ACCENT : INK, kind: 0 });
  }
}
function paperRain() {
  const colors = [INK, ACCENT, TEAL, "#37778d"];
  const random = seeded(Math.round(performance.now()));
  for (let i = 0; i < 90; i += 1) {
    const side = i % 2 ? 1 : -1;
    const speed = window.innerHeight * (0.8 + random() * 0.9);
    const lift = 0.95 + random() * 0.45;
    bits.push({ x: window.innerWidth / 2 - side * window.innerWidth * 0.52, y: window.innerHeight * 0.75, vx: side * Math.cos(lift) * speed, vy: -Math.sin(lift) * speed, a: random() * TAU, va: (random() - 0.5) * 12, z: 2.6 + random() * 2.6, life: 2.4 + random() * 1.1, t: 0, color: colors[i % 4], kind: i % 3, fall: window.innerHeight * 1.5 });
  }
  wake();
}
function stepBits(dt) {
  if (!bits.length && !fx.dirty) return false;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(window.innerWidth * dpr);
  const h = Math.round(window.innerHeight * dpr);
  if (fx.width !== w || fx.height !== h) {
    fx.width = w;
    fx.height = h;
  }
  const pen = fx.getContext("2d");
  pen.setTransform(dpr, 0, 0, dpr, 0, 0);
  pen.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = bits.length - 1; i >= 0; i -= 1) {
    const p = bits[i];
    p.t += dt;
    if (p.t > p.life) {
      bits.splice(i, 1);
      continue;
    }
    const drag = (p.fall ? 0.22 : 0.035) ** dt;
    p.vx *= drag;
    p.vy = p.vy * drag + (p.fall || 0) * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.a += p.va * dt;
    const u = p.t / p.life;
    const s = u < 0.12 ? u / 0.12 : Math.min(1, (1 - u) * 3.2);
    pen.save();
    pen.translate(p.x, p.y);
    pen.rotate(p.a);
    pen.scale(s, p.fall ? s * Math.cos(p.t * p.va) : s);
    pen.fillStyle = p.color;
    const z = p.z;
    if (p.kind === 1) {
      pen.beginPath();
      pen.arc(0, 0, z * 1.5, 0, TAU);
      pen.fill();
    } else if (p.kind === 2) {
      pen.beginPath();
      pen.moveTo(0, -z * 2.3);
      pen.lineTo(z * 2.2, z * 1.7);
      pen.lineTo(-z * 2.1, z * 1.9);
      pen.closePath();
      pen.fill();
    } else paintMark(pen, z * 4, 0, -z * 3.1, 0, z * 1.12, z * 0.62);
    pen.restore();
  }
  fx.dirty = bits.length > 0;
  return bits.length > 0;
}

/* ------------------------------ one loop for everything that moves ------------------------------ */

let frameId = 0;
let lastFrame = 0;
function wake() {
  if (frameId) return;
  lastFrame = performance.now();
  frameId = window.requestAnimationFrame(loop);
}
function loop(now) {
  const dt = clamp((now - lastFrame) / 1000, 0.001, 0.05);
  lastFrame = now;
  frameId = 0;
  let busy = false;
  listen(dt);
  if (nameWheel.visible) busy = nameWheel.step(now, dt) || busy;
  if (categoryWheel.visible) busy = categoryWheel.step(now, dt) || busy;
  busy = stepHero() || busy;
  busy = stepFlights(now) || busy;
  busy = stepBits(dt) || busy;
  busy = stepFire(now) || busy;
  busy = stepLive() || busy;
  if (busy && !frameId) frameId = window.requestAnimationFrame(loop);
}
// A long clip keeps playing after its owner has joined the team: his line shows it.
function stepLive() {
  const bars = $(".live-voice");
  if (!bars) return false;
  if (!voiceIsPlaying()) {
    livePlayer = null;
    bars.remove();
    return false;
  }
  $$("i", bars).forEach((bar, i) => {
    bar.style.transform = `scaleY(${clamp(0.18 + voice.level * (0.7 + 0.6 * Math.sin(voice.time * 13 + i * 1.9)), 0.15, 1)})`;
  });
  return true;
}
document.addEventListener("visibilitychange", () => !document.hidden && wake());

/* ------------------------------ setup ------------------------------ */

const CROSS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3 13 13.4M13.4 2.4 2.8 13.2"/></svg>';
const PLUS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.4V17.6M2.4 10.3 17.6 9.8"/></svg>';
let poolsKey = "";

function renderPools() {
  const total = allPlayers().length;
  const done = total > 0 && !remainingPlayers().length;
  const going = state.assigned.length > 0 && !done;
  $("#startLabel").textContent = going ? "نكمل القرعة" : "نبدأ القرعة";
  $("#totalPlayers").textContent = playersText(total);
  $("#shuffleQueueBtn").disabled = !total;

  const key = JSON.stringify([pools.map((pool) => pool.players), wide.matches]);
  if (key === poolsKey) return;
  poolsKey = key;
  const focused = document.activeElement?.id;
  $("#poolGrid").innerHTML = pools
    .map((pool, i) => {
      const step = STEPS[i];
      const many = pool.players.length > 4;
      return `<article class="step cut${pool.players.length % 2 ? "" : " even"}${many ? " many" : ""}" data-beast="${pool.beast}" data-seed="${pool.beast}" data-cut="24|2.6|4|8|${wide.matches ? "b" : "r"}" style="--i:${i};--paper:${step.paper};--text:${step.text};--line:${step.line};--field:${step.soft};--stand:${wide.matches ? step.wide : `${step.phone}px`}">
        <div class="stand">${sticker(pool.beast)}${pool.beast === "penguin-black" ? '<span class="snore" aria-hidden="true"><b>خ</b><b>خ</b><b>خ</b></span>' : ""}</div>
        <h2><span>${pool.title}</span>${levelMarks(poolLevel(pool.id))}</h2>
        <div class="names">${pool.players
          .map((player, index) => {
            const safe = escapeHtml(player);
            return `<div class="chip cut" data-cut="15|1.5|0|0" data-seed="${safe}">${headImage(pool.beast, pool.title)}<span class="nm" dir="rtl">${safe}</span><button class="remove" data-pool="${pool.id}" data-index="${index}" aria-label="حذف ${safe}">${CROSS}</button></div>`;
          })
          .join("")}
          <form class="add cut" data-cut="15|1.5|0|0" data-seed="add${i}" data-pool="${pool.id}"><input id="input-${pool.id}" aria-label="إضافة لاعب إلى ${pool.title}" placeholder="ضيف اسم" autocomplete="off" enterkeyhint="done" maxlength="40" /><button aria-label="إضافة">${PLUS}</button></form>
        </div></article>`;
    })
    .join("");
  if (focused?.startsWith("input-")) document.getElementById(focused)?.focus();
  laySetup();
}

function laySetup() {
  if (!$("#poolGrid").offsetWidth) return;
  $$(".chip .nm").forEach((el) => fitText(el, 0.62));
  const steps = $$(".step");
  if (wide.matches) {
    // A stronger group always stands higher, even when a weaker one has a longer list.
    const H = window.innerHeight;
    let below = 0;
    steps.forEach((step, i) => {
      step.style.removeProperty("--min");
      step.style.setProperty("--stand", STEPS[i].wide);
    });
    for (let i = steps.length - 1; i >= 0; i -= 1) {
      const step = steps[i];
      const height = Math.max(step.offsetHeight, below ? below + H * 0.045 : 0);
      step.style.setProperty("--min", `${height}px`);
      below = height;
      const roof = i === 0 ? H * 0.085 : i === 1 ? H * 0.1 : i === 2 ? H * 0.17 + 92 : H * 0.42;
      const room = H + 10 - height - roof;
      if ($(".stand", step).offsetHeight > room) step.style.setProperty("--stand", `${Math.max(90, room)}px`);
    }
  }
  dressAll($("#setup"));
}

// A locked button drops the keyboard focus; it gets it back when it opens again.
function lockButton(button, locked) {
  if (button.disabled === locked) return;
  if (locked) button.wasFocused = document.activeElement === button;
  button.disabled = locked;
  if (!locked && button.wasFocused && document.activeElement === document.body) button.focus({ preventScroll: true });
}

// One line, never cut off: a name that is too long gets smaller, then takes two lines.
function fitText(el, least) {
  el.style.fontSize = "";
  el.classList.remove("two-lines");
  if (!el.clientWidth) return;
  const style = getComputedStyle(el);
  const size = parseFloat(style.fontSize);
  const room = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const need = measure(el.textContent) * size * 1.03;
  if (need <= room) return;
  const k = room / need;
  // A single word is never split, unless it could not be read otherwise.
  const spaced = /\s/.test(el.textContent.trim());
  if (spaced ? k < least || size * k < 10.5 : size * k < 8.5) {
    el.classList.add("two-lines");
    el.style.fontSize = `${size * Math.max(k, clamp(k * 1.7, 0.46, 0.62))}px`;
  } else el.style.fontSize = `${size * k}px`;
}

/* ------------------------------ draw ------------------------------ */

// The wheel keeps the landed names until the next spin; the title already names the group that plays next.
function groupNow() {
  const next = !show && !state.spinning && remainingPlayers().length ? currentPool() : null;
  return next || pools.find((pool) => pool.id === nameWheel.group) || null;
}

function renderDraw() {
  const items = wheelItems();
  const total = allPlayers().length;
  const left = remainingPlayers().length;
  const finished = total > 0 && !left;
  const closing = finished && !show && !flightPlayer;

  if (!nameWheel.run && !show && !(finished && nameWheel.won >= 0)) {
    if (items.length) {
      const won = frozenWheelItems ? nameWheel.won : -1;
      nameWheel.group = items[0].poolId;
      nameWheel.set(items.map((player) => ({ label: player.name, beast: beastOf(player) })), state.rotation, won);
    } else nameWheel.set(emptyWheel, 0);
  }

  const shown = total ? groupNow() : null;
  $("#nowSmall").textContent = closing ? "خلصت القرعة" : "المجموعة الحالية";
  $("#upNextName").textContent = closing ? "الفرق جاهزة" : shown ? shown.title : "ضيف اللاعبين أول";
  $("#nowRays").innerHTML = !closing && shown ? levelMarks(poolLevel(shown.id)) : "";
  $("#groupStrip").innerHTML = pools
    .map((pool, i) => {
      const empty = !state.poolQueues[i]?.length;
      const current = !closing && shown?.id === pool.id;
      return `<span class="${current ? "current" : empty ? "past" : ""}">${headImage(pool.beast)}</span>`;
    })
    .join("");
  $("#spinStatus").textContent = state.lastResult || "";
  $("#spinBtn span").textContent = finished ? "شوف الفرق" : "اسحب اسم";
  lockButton($("#spinBtn"), state.spinning || total === 0);
  $("#spinBtn").classList.toggle("pressed", state.spinning);
  const lock = state.spinning || state.categorySpinning || total === 0;
  $("#headerResetBtn").disabled = lock;
  $("#phoneResetBtn").disabled = lock;

  if (!show && !state.spinning && state.activeScreen === "randomize") {
    if (shown && !closing) {
      setBeast(shown.beast);
      if (beast.place === "down" && !flightPlayer) beastBehind(true);
    } else if (beast.place === "up") beastBehind(false, true);
  }
  renderTeams();
}

function rowHtml(player, team, index, kind, note = "") {
  const seed = `${team}${index}`;
  const attributes = `data-key="${index}" data-cut="99|1.5|2.5|4|${team === "one" ? "r" : "l"}" data-seed="${seed}"`;
  if (!player) return `<li class="row cut ${kind}" ${attributes}>${note ? `<span class="note">${note}</span>` : ""}</li>`;
  const live = player === livePlayer && kind === "filled" && voiceIsPlaying() ? '<span class="live-voice" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' : "";
  return `<li class="row cut ${kind}" ${attributes}><span class="nm" dir="rtl">${escapeHtml(player.name)}</span>${live}<span class="slot">${headImage(beastOf(player), player.pool, team === "one" ? -1 : 1)}</span></li>`;
}

function renderTeams() {
  const total = allPlayers().length;
  const rows = Math.max(3, Math.ceil(total / 2), state.teams.one.length, state.teams.two.length);
  const next = show || flightPlayer ? [] : upcomingTeams(2);
  const double = next.length === 2 && next[0] === next[1];
  ["one", "two"].forEach((team) => {
    const list = state.teams[team];
    let coming = 0;
    $(team === "one" ? "#drawAlphaList" : "#drawBetaList").innerHTML = Array.from({ length: rows }, (_, i) => {
      const player = list[i];
      if (player) {
        const waiting = show?.player.name === player.name && i === list.length - 1 && show.team === team;
        const flying = flightPlayer === player;
        return rowHtml(player, team, i, waiting || flying ? "pending" : "filled");
      }
      if (team === next[0] && i === list.length + coming && coming < (double ? 2 : 1)) {
        coming += 1;
        return rowHtml(null, team, i, coming === 1 ? "next" : "after", double ? (coming === 1 ? "أول اختيار" : "ثاني اختيار") : "الاختيار الجاي");
      }
      return rowHtml(null, team, i, "empty");
    }).join("");
    $(team === "one" ? "#drawAlphaLevel" : "#drawBetaLevel").textContent = `مجموع المستويات ${teamLevelTotal(list)}`;
  });
  $("#randomize").style.setProperty("--rows", rows);
  $("#results").style.setProperty("--rows", rows);
  layRows();
}

let curve = null;
let laid = { w: 0, h: 0, late: false };
function layRows() {
  if (!$("#randomize").offsetWidth) return;
  ["#drawAlphaList", "#drawBetaList"].forEach((id) => $$(".row", $(id)).forEach((row, i) => (row.style.width = curve ? `${curve[i] || 200}px` : "")));
  $$(".team .nm").forEach((el) => fitText(el, 0.6));
  dressAll($("#randomize"));
  if (livePlayer) wake();
}

function layDraw() {
  const section = $("#randomize");
  const stage = nameWheel.el;
  if (!section.offsetWidth) return;
  // The browser's own bar sliding away must not cut a reveal short.
  if (show?.phase === "front" && window.innerWidth === laid.w && window.innerHeight >= laid.h) {
    laid.late = true;
    return;
  }
  laid = { w: window.innerWidth, h: window.innerHeight, late: false };
  const rows = +getComputedStyle(section).getPropertyValue("--rows") || 7;
  if (wide.matches) {
    const H = window.innerHeight;
    const W = window.innerWidth;
    const top = $(".now").getBoundingClientRect().bottom + $(".team h2").offsetHeight + 14;
    const pitch = Math.min((H - top - 26) / rows, H * 0.094, 88);
    section.style.setProperty("--row", `${pitch * 0.82}px`);
    section.style.setProperty("--gap", `${pitch * 0.18}px`);
    section.style.setProperty("--teams-top", `${top}px`);
    const box = stage.getBoundingClientRect();
    const R = Math.min(box.height * 0.375, W * 0.2);
    nameWheel.resize(R, box.width / 2, box.height - R * 1.06 - 12);
    // The strips stop where the wheel begins, so they follow its curve.
    const cy = box.top + nameWheel.cy;
    const button = $("#spinBtn").getBoundingClientRect();
    curve = Array.from({ length: rows }, (_, i) => {
      const middle = top + i * pitch + pitch * 0.41;
      const away = Math.max(0, Math.abs(middle - cy) - pitch * 0.2);
      const K = R * 1.3;
      const beside = middle + pitch * 0.41 > button.top - 10 ? button.width / 2 + 34 : 0;
      const inner = Math.max(beside, away < K ? Math.sqrt(K * K - away * away) : 0, R * 0.72);
      return Math.max(150, W / 2 - inner);
    });
  } else {
    ["--teams-top", "--row", "--gap"].forEach((name) => section.style.removeProperty(name));
    curve = null;
    const box = stage.getBoundingClientRect();
    // A tablet held upright has a big wheel: leave room for the animal to look over it.
    const D = tablet.matches ? Math.min(box.width * 0.62, box.height * 0.79) : Math.max(Math.min(box.width * 0.76, box.height * 0.7), Math.min(box.width * 0.62, box.height - 34));
    nameWheel.resize(D / 2, box.width / 2, box.height - D / 2 - D * 0.045 - 6);
  }
  if (show?.phase === "front") {
    const pick = show;
    pick.timers.forEach((id) => window.clearTimeout(id));
    settle(true);
  }
  layBeastBehind();
  layRows();
}

/* ------------------------------ results ------------------------------ */

function sideRow(player, team, index) {
  return `<li class="row filled cut" data-cut="99|1.5|2.5|4|${team === "one" ? "r" : "l"}" data-seed="r${team}${index}" style="--n:${index}"><span class="nm" dir="rtl">${escapeHtml(player.name)}</span>${levelMarks(poolLevel(player.poolId))}<span class="slot">${headImage(beastOf(player), player.pool, team === "one" ? -1 : 1)}</span></li>`;
}
// The team's pictures stand together above the list, strongest at the outside, facing the other team.
function crowdHtml(players, team) {
  const unique = pools.map((pool) => ({ pool, count: players.filter((player) => player.poolId === pool.id).length })).filter((entry) => entry.count);
  return unique.map(({ pool }, i) => `<span class="fan" data-beast="${pool.beast}" style="--n:${i};--of:${unique.length}">${sticker(pool.beast, team === "one" ? -1 : 1)}</span>`).join("");
}

function renderResults() {
  const alpha = teamLevelTotal(state.teams.one);
  const beta = teamLevelTotal(state.teams.two);
  const sum = alpha + beta;
  const difference = Math.abs(alpha - beta);
  const percent = sum ? Math.max(0, Math.round((1 - difference / sum) * 100)) : 0;
  const some = state.assigned.length > 0;
  const finished = allPlayers().length > 0 && !remainingPlayers().length && some;
  $("#resultTitle").textContent = finished ? "الفرق جاهزة" : some ? "الفرق للحين" : "ما بدأت القرعة";
  $("#results").classList.toggle("blank", !some);
  $("#alphaCount").textContent = playersText(state.teams.one.length);
  $("#betaCount").textContent = playersText(state.teams.two.length);
  const nobody = '<li class="nobody">ما فيه أسماء للحين</li>';
  $("#alphaList").innerHTML = state.teams.one.map((player, i) => sideRow(player, "one", i)).join("") || nobody;
  $("#betaList").innerHTML = state.teams.two.map((player, i) => sideRow(player, "two", i)).join("") || nobody;
  const crowds = JSON.stringify([state.teams.one, state.teams.two].map((team) => team.map((player) => player.poolId)));
  if (crowds !== renderResults.key) {
    renderResults.key = crowds;
    $("#alphaCrowd").innerHTML = crowdHtml(state.teams.one, "one");
    $("#betaCrowd").innerHTML = crowdHtml(state.teams.two, "two");
  }
  $("#resultBalanceValue").textContent = some ? `${percent}%` : "";
  $("#resultBalanceText").textContent = !some
    ? "بانتظار اكتمال القرعة"
    : difference === 0
      ? "توازن كامل في مجموع المستويات"
      : difference <= 1
        ? "تقارب ممتاز بين الفريقين"
        : difference <= 3
          ? "تقارب جيد بين الفريقين"
          : "يوجد فرق في مجموع المستويات";
  $("#tug").style.setProperty("--share", sum ? `${clamp((alpha / sum) * 100, 14, 86)}%` : "50%");
  $("#tug").innerHTML = `<span class="pull one cut" data-cut="12|1.4|2|3" data-seed="p1"><small>مجموع المستويات</small><b>${alpha}</b></span><span class="pull two cut" data-cut="12|1.4|2|3" data-seed="p2"><b>${beta}</b><small>مجموع المستويات</small></span><i class="knot"></i>`;
  $("#toCategoriesBtn span").textContent = finished ? (state.selectedCategories.length === 6 ? "شوف الفئات" : "نسحب الفئات") : some ? "نكمل القرعة" : "نبدأ القرعة";
  layResults();
}

function layResults() {
  if (!$("#results").offsetWidth) return;
  $$(".side .nm").forEach((el) => fitText(el, 0.6));
  dressAll($("#results"));
}

/* ------------------------------ categories ------------------------------ */

const cardHtml = (category) => `<span class="art"><img src="${category.image}" alt="${category.title}" draggable="false" /></span>`;

function renderCategories() {
  const picked = state.selectedCategories;
  $("#selectedCategories").innerHTML = Array.from({ length: 6 }, (_, i) => {
    const category = picked[i];
    if (!category) return `<li class="card open${i === picked.length && !categoryShow && !flyingCategory ? " next" : ""}"><span class="art cut" data-cut="13|1.5|0|0" data-seed="slot${i}"><b>${i + 1}</b></span></li>`;
    const waiting = categoryShow?.category.id === category.id || flyingCategory === category.id;
    return `<li class="card${waiting ? " waiting" : ""}" data-id="${category.id}">${cardHtml(category)}<span class="card-title" dir="rtl">${category.title}</span></li>`;
  }).join("");

  const queue = availableCategoryQueue();
  if (!categoryWheel.run && !categoryShow) {
    const landed = categoryWheel.won >= 0 && categoryWheel.items.length && picked.length;
    if (!landed) {
      const items = categoryWheelItems();
      categoryWheel.ids = items.map((category) => category.id);
      categoryWheel.set(items.map((category) => ({ label: category.title })), state.categoryRotation);
    }
  }
  $("#categoryStatus").textContent = state.categoryLastResult;
  const full = picked.length >= 6;
  $("#spinCategoryBtn span").textContent = full ? "الفئات جاهزة" : "اسحب فئة";
  lockButton($("#spinCategoryBtn"), state.categorySpinning || full || queue.length === 0);
  $("#spinCategoryBtn").classList.toggle("pressed", state.categorySpinning);
  $("#spinCategoryBtn").classList.toggle("complete", full);
  $("#resetCategoriesBtn").disabled = state.categorySpinning;

  const rules = [];
  if (selectedCategoryLimitCount(categoryLimitGroups[0]) >= categoryLimitGroups[0].max) {
    rules.push("اكتمل الحد المسموح: فئتان فقط من دول وعواصم، جغرافيا، وسياحة وسفر");
  }
  if (selectedCategoryLimitCount(categoryLimitGroups[1]) >= categoryLimitGroups[1].max) {
    rules.push("تم استبعاد الفئة المقابلة بين ولا كلمة وولا كلمة فن أجنبي");
  }
  const notice = $("#categoryRuleNotice");
  notice.hidden = rules.length === 0 || full;
  notice.textContent = rules.join(". ");
  if ($("#categories").offsetWidth) dressAll($("#categories"));
}

function layCategories() {
  const stage = categoryWheel.el;
  if (!stage.offsetWidth) return;
  const box = stage.getBoundingClientRect();
  const D = Math.min(box.width * (wide.matches ? 0.8 : 0.84), (box.height - 12) / 1.13);
  categoryWheel.resize(D / 2, box.width / 2, box.height - (D / 2) * 1.05 - 4);
  dressAll($("#categories"));
}

/* ------------------------------ screens ------------------------------ */

const ICONS = {
  setup: '<path d="M5 6.2H22M5 13.4H17M5 20.6H12"/><circle class="ac" cx="21.4" cy="20" r="1.7"/>',
  randomize: '<circle cx="13.5" cy="15.4" r="8.8"/><path d="M13.5 15.4 6.6 20.6M13.5 15.4 20.6 20.3M13.5 15.4V13"/><path class="ac" d="M13.5 2.4V6.6"/>',
  results: '<path d="M23 6.5H16.6M23 13.5H16.6M23 20.5H16.6"/><path class="ac" d="M4 6.5H10.4M4 13.5H10.4M4 20.5H10.4"/>',
  categories: '<rect x="4.4" y="4.4" width="7.4" height="7.4" rx="2"/><rect x="15.6" y="15.2" width="7.4" height="7.4" rx="2"/><rect x="4.4" y="15.2" width="7.4" height="7.4" rx="2"/><rect class="ac hollow" x="15.6" y="4.4" width="7.4" height="7.4" rx="2"/>',
};
const TABS = [["setup", "الإعداد"], ["randomize", "القرعة"], ["results", "النتائج"], ["categories", "الفئات"]];
const SWOOSH = '<svg class="swoosh" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 5.4C30 .6 68 .2 97 3 100 3.6 100 7 97 7.2 68 5.6 32 6.2 4 9.6-.6 10-.8 6 2 5.4Z"/></svg>';
$("#topNav").innerHTML = TABS.map(([id, title]) => `<button class="nav-btn" data-screen="${id}">${title}${SWOOSH}</button>`).join("");
$("#tabs").innerHTML = TABS.map(([id, title]) => `<button class="nav-btn" data-screen="${id}"><svg class="icon" viewBox="0 0 27 27" aria-hidden="true">${ICONS[id]}</svg>${title}${SWOOSH}</button>`).join("");
$$(".team h2 span").forEach((el) => el.insertAdjacentHTML("beforeend", SWOOSH));

function showScreen(screen) {
  const changed = document.body.dataset.screen !== screen || !showScreen.done;
  showScreen.done = true;
  state.activeScreen = screen;
  document.body.dataset.screen = screen;
  $$(".screen").forEach((section) => section.classList.toggle("active", section.id === screen));
  $$(".nav-btn").forEach((button) => {
    const on = button.dataset.screen === screen;
    button.classList.toggle("nav-active", on);
    if (on) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (changed) {
    if (screen !== "randomize" && show) settle(true);
    // Whatever is still in the air lands at once.
    flights.forEach((flight) => (flight.duration = 0));
    stepFlights(performance.now());
    if (screen !== "categories" && categoryShow) settleCategory(true);
    layScreen();
    if (screen === "randomize") renderDraw();
    if (screen === "results" && partyPending) {
      partyPending = false;
      if (!calm()) {
        $("#results").classList.remove("enter");
        void $("#results").offsetWidth;
        $("#results").classList.add("enter");
        later(250, paperRain);
      }
    }
    wake();
  }
  saveState();
}

function layScreen() {
  const screen = state.activeScreen;
  if (screen === "setup") laySetup();
  if (screen === "randomize") layDraw();
  if (screen === "results") layResults();
  if (screen === "categories") layCategories();
  dressAll($(".top"));
  dress($("#tabs"));
}

function render() {
  renderPools();
  renderDraw();
  renderResults();
  renderCategories();
  showScreen(state.activeScreen);
}

/* ------------------------------ undo ------------------------------ */

let undoData = null;
let toastTimer = 0;
// Runs an action that throws progress away and offers one step back for a few seconds.
// before: what brings things back. The default is the whole saved state.
function withUndo(message, worthIt, action, before = worthIt ? savedState() : null) {
  action();
  if (!before) return hideToast();
  undoData = before;
  $("#toast span").textContent = message;
  $("#toast").hidden = false;
  dress($("#toast"));
  window.clearTimeout(toastTimer);
  toastTimer = later(7000, hideToast);
}
const savedState = () => saveState();
function hideToast() {
  window.clearTimeout(toastTimer);
  undoData = null;
  $("#toast").hidden = true;
}
$("#undoBtn").addEventListener("click", () => {
  if (!undoData) return;
  const text = undoData;
  hideToast();
  if (typeof text === "function") return text();
  stopSpinTimer("draw");
  stopSpinTimer("category");
  clearStage();
  clearCategoryStage();
  state.spinning = state.categorySpinning = false;
  frozenWheelItems = null;
  nameWheel.won = -1;
  const screen = JSON.parse(text).activeScreen;
  if (loadState(text)) state.activeScreen = screen;
  render();
});

/* ------------------------------ buttons ------------------------------ */

function newDraw(message) {
  clearStage();
  nameWheel.won = -1;
  resetDraw(message);
}

$$(".nav-btn").forEach((button) => button.addEventListener("click", () => navigateTo(button.dataset.screen)));
$("#shuffleQueueBtn").addEventListener("click", () => {
  // Going back to a draw that is half way must not throw it away.
  if (state.assigned.length && remainingPlayers().length) return navigateTo("randomize");
  withUndo("بدأنا قرعة جديدة", state.assigned.length > 0, () => {
    newDraw("بدأت القرعة");
    navigateTo("randomize");
  });
});
["#headerResetBtn", "#phoneResetBtn", "#rerunDrawBtn"].forEach((id) =>
  $(id).addEventListener("click", () => {
    if (state.spinning) return;
    withUndo("بدأنا قرعة جديدة", state.assigned.length > 0, () => {
      newDraw("بدأت قرعة جديدة");
      navigateTo("randomize");
    });
  })
);
$("#startOverBtn").addEventListener("click", () =>
  withUndo("رجع كل شي من البداية", true, () => {
    clearStage();
    clearCategoryStage();
    nameWheel.won = -1;
    startOver();
  })
);
$("#spinBtn").addEventListener("click", () => {
  hideToast();
  spin();
});
$("#spinCategoryBtn").addEventListener("click", () => {
  hideToast();
  spinCategory();
});
// Only the categories go, and only the categories come back: a draw that is under way is never touched.
$("#resetCategoriesBtn").addEventListener("click", () => {
  const { categoryQueue, selectedCategories, categoryLastResult } = state;
  const picked = selectedCategories.length > 0;
  const bringBack = () => {
    stopSpinTimer("category");
    clearCategoryStage();
    Object.assign(state, { categoryQueue, selectedCategories, categoryLastResult, categorySpinning: false, categoryRotation: 0 });
    render();
  };
  const clear = () => {
    clearCategoryStage();
    resetCategories();
  };
  withUndo("تصفّرت الفئات", picked, clear, picked ? bringBack : null);
});
$("#toCategoriesBtn").addEventListener("click", () => {
  const finished = state.assigned.length && !remainingPlayers().length;
  navigateTo(finished ? "categories" : "randomize");
});
$("#poolGrid").addEventListener("submit", (event) => {
  event.preventDefault();
  const poolId = event.target.dataset.pool;
  if (!$(`#input-${poolId}`).value.trim()) return $(`#input-${poolId}`).focus();
  withUndo("انضاف الاسم وبدت القرعة من جديد", state.assigned.length > 0, () => {
    clearStage();
    nameWheel.won = -1;
    addPlayer(poolId);
  });
  document.getElementById(`input-${poolId}`)?.focus();
});
$("#poolGrid").addEventListener("click", (event) => {
  const button = event.target.closest(".remove");
  if (!button) return;
  const pool = pools.find((item) => item.id === button.dataset.pool);
  const name = pool.players[Number(button.dataset.index)];
  withUndo(`انحذف ${name}`, true, () => {
    clearStage();
    nameWheel.won = -1;
    removePlayer(pool.id, Number(button.dataset.index));
  });
  if (event.detail === 0) $("#undoBtn").focus(); // pressed from the keyboard
});
// iPhone drops the sound after a call or a lock: any touch brings it back.
["pointerup", "touchend"].forEach((type) => document.addEventListener(type, () => audioCtx && audio(), { passive: true }));

/* ------------------------------ start ------------------------------ */

let resizeTimer = 0;
const relayout = () => {
  window.cancelAnimationFrame(resizeTimer);
  resizeTimer = window.requestAnimationFrame(layScreen);
};
window.addEventListener("resize", relayout);
new ResizeObserver(relayout).observe($("#nameStage"));
new ResizeObserver(relayout).observe($("#categoryStage"));
wide.addEventListener("change", () => {
  poolsKey = "";
  render();
  layScreen();
});

preloadAssets();
if (loadState()) {
  render();
} else {
  state.categoryQueue = shuffle(categories);
  state.categoryLastResult = defaultCategoryMessage;
  resetDraw("جاهزين للبداية");
}
window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));

// Sizes depend on the font: measure again once it is here.
document.fonts?.load('700 20px "IBM Plex Sans Arabic"', "الخميس الونيس").then(() => {
  poolsKey = nameWheel.key = categoryWheel.key = "";
  $$(".cut").forEach((el) => (el.paperKey = ""));
  if (!nameWheel.run) render();
  layScreen();
  document.body.dataset.ready = "1";
  ["dragon-red", "lion-yellow", "wolf-blue"].forEach((name) => !calm() && Fire.prepare(name));
}, () => {});
