// 작은 3D 일러스트 엔진: 조명/카메라를 흔들며 여러 번 그려 평균(부드러운 그림자·AO·AA) → 붓터치 필터 + 잉크 외곽선.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { T };
let seed = 7;
export const srand = s => { seed = s; };
export const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
export const pick = a => a[Math.floor(rnd(a.length))];
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
export const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y); let u = x - X, v = y - Y; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  return (h2(X, Y) * (1 - u) + h2(X + 1, Y) * u) * (1 - v) + (h2(X, Y + 1) * (1 - u) + h2(X + 1, Y + 1) * u) * v; };
export const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a /= 2; } return s / (1 - a * 2 + 1e-9) ; };
export const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const tex = (c, srgb = true) => { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
const hex = c => [(c >> 16) & 255, (c >> 8) & 255, c & 255];
const px = (w, h, f) => cv(w, h, (g) => { const d = g.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const c = f(x / w, y / h, x, y); d.data[i] = c[0]; d.data[i + 1] = c[1]; d.data[i + 2] = c[2]; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); });
// 나뭇결: u 방향이 결 방향, planks 장의 판자
export function wood(dark, light, planks = 1, o = {}) {
  const D = hex(dark), L = hex(light), S = o.seed || 1;
  const col = px(1024, 512, (u, v) => {
    const p = Math.floor(v * planks), f = v * planks - p, off = h2(p, S) * 50;
    const w = fbm(u * 5 + off, v * 14 + off, 3);
    let g = .5 + .5 * Math.sin((v * 46 + w * 9 + off) * 2.4);
    g = g * .4 + fbm(u * 9 + off, v * 210 + off, 3) * .6;
    let t = .12 + g * .8 + (h2(p, S + 3) - .5) * (o.vary ?? .4), k = 1;
    if (planks > 1) { const e = Math.min(f, 1 - f) * 512 / planks; k = e < 2 ? .28 : e < 4 ? .72 : e < 7 ? 1.07 : 1; }
    if (o.butt) { const q = (u * o.butt + h2(p, 9 + S)) % 1; if (q < .006 * o.butt) k = .32; }
    t = Math.max(0, Math.min(1, t)); return [0, 1, 2].map(i => (D[i] + (L[i] - D[i]) * t) * k);
  });
  const t = tex(col); t.wrapS = T.MirroredRepeatWrapping; return t;
}
export const plaster = (c, amp = 26, f = 6) => { const C = hex(c); return tex(px(512, 512, (u, v) => { const n = (fbm(u * f, v * f, 5) - .5) * amp + (h2(u * 5120 | 0, v * 5120 | 0) - .5) * amp * .3; return C.map(x => x + n); })); };
export const cloth = (c, amp = 30, scale = 1) => { const C = hex(c); return tex(px(512, 512, (u, v, x, y) => { const n = (fbm(u * 5, v * 5, 4) - .5) * amp + (((x >> 1) + (y >> 1)) % 2 ? 4 : -4) * scale; return C.map(q => q + n); })); };
export const M = (map, o = {}) => new T.MeshStandardMaterial({ map: map && map.isTexture ? map : null, color: map && map.isTexture ? 0xffffff : (map ?? 0xffffff), roughness: .75, ...o });
export const glow = (c, i = 1, map) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), map: map || null });
// 월드 크기 UV(가장 긴 축 = 결 방향)
function boxUV(g, s, grain) {
  g.computeBoundingBox(); const z = g.boundingBox.getSize(new T.Vector3()), d = [z.x, z.y, z.z]; const L = grain ?? d.indexOf(Math.max(...d));
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, a = rnd(9), b = rnd(9);
  for (let i = 0; i < p.count; i++) { const N = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs), P = [p.getX(i), p.getY(i), p.getZ(i)], k = N.indexOf(Math.max(...N)); let ax = [0, 1, 2].filter(q => q !== k); if (ax[1] === L) ax.reverse(); uv.setXY(i, P[ax[0]] / s + a, P[ax[1]] / s + b); }
}
export const kit = parent => {
  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = !mat.isMeshBasicMaterial; parent.add(m); return m; };
  return {
    add,
    box: (w, h, d, mat, x, y, z, o = {}) => { const g = o.r ? new RoundedBoxGeometry(w, h, d, 5, o.r) : new T.BoxGeometry(w, h, d); boxUV(g, o.s || 1.5, o.grain); return add(g, mat, x, y, z, o.rx, o.ry, o.rz); },
    cyl: (r1, r2, h, mat, x, y, z, o = {}) => add(new T.CylinderGeometry(r1, r2, h, o.seg || 40, 1, !!o.open), mat, x, y, z, o.rx, o.ry, o.rz),
    ball: (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = add(new T.SphereGeometry(r, 40, 24), mat, x, y, z); m.scale.set(sx, sy, sz); return m; },
    torus: (R, r, mat, x, y, z, o = {}) => add(new T.TorusGeometry(R, r, 14, 60, o.arc || 6.2832), mat, x, y, z, o.rx, o.ry, o.rz),
    plane: (w, h, mat, x, y, z, o = {}) => add(new T.PlaneGeometry(w, h, o.nx || 1, o.ny || 1), mat, x, y, z, o.rx, o.ry, o.rz),
    tube: (pts, r, mat, x = 0, y = 0, z = 0) => add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 50, r, 10), mat, x, y, z),
    lathe: (pts, mat, x, y, z) => add(new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 48), mat, x, y, z),
    shape: (path, depth, mat, x, y, z, o = {}) => { const s = new T.Shape(); path.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); (o.holes || []).forEach(h => { const H = new T.Path(); h.forEach((p, i) => i ? H.lineTo(...p) : H.moveTo(...p)); s.holes.push(H); }); const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 3 }); return add(g, mat, x, y, z, o.rx, o.ry, o.rz); },
    group: (x = 0, y = 0, z = 0, o = {}) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); g.scale.setScalar(o.k || 1); parent.add(g); return g; },
  };
};
// 천·이불처럼 부드러운 덩어리
export const soft = (m, amp, f, s = 0) => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setY(i, y + (fbm(x * f + s, z * f + s, 3) - .5) * amp * (y > 0 ? 1 : .1)); } m.geometry.computeVertexNormals(); return m; };

// SDF → 메시 (surface nets). 손처럼 유기적인 형태용
export function capsules(cs, k, cuts = []) {
  const d = (p, [a, b, r0, r1]) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2]; const h = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))); return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - r0 - ((r1 ?? r0) - r0) * h; };
  return p => { let s = 9; for (const c of cs) { const v = d(p, c), h = Math.max(k - Math.abs(s - v), 0) / k; s = Math.min(s, v) - h * h * k * .25; } if (Math.abs(s) < .08) for (const c of cuts) { const v = d(p, c), kk = .03, h = Math.max(kk - Math.abs(s + v), 0) / kk; s = Math.max(s, -v) + h * h * kk * .25; } return s; };
}
export function sdf(f, lo, hi, n) {
  const st = (hi[1] - lo[1]) / n, N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / st) + 1), [A, B, C] = N, id = (x, y, z) => x + A * (y + B * z), v = new Float32Array(A * B * C), vi = new Int32Array(A * B * C).fill(-1), P = [], I = [];
  for (let z = 0; z < C; z++) for (let y = 0; y < B; y++) for (let x = 0; x < A; x++) v[id(x, y, z)] = f([lo[0] + x * st, lo[1] + y * st, lo[2] + z * st]);
  const E = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) E.push([a, a | b]);
  for (let z = 0; z < C - 1; z++) for (let y = 0; y < B - 1; y++) for (let x = 0; x < A - 1; x++) { const c = [...Array(8)].map((_, i) => v[id(x + (i & 1), y + ((i >> 1) & 1), z + (i >> 2))]); let m = 0; c.forEach((q, i) => { if (q < 0) m |= 1 << i; }); if (!m || m === 255) continue; let s = [0, 0, 0], k = 0; for (const [a, b] of E) if ((c[a] < 0) !== (c[b] < 0)) { const t = c[a] / (c[a] - c[b]); for (let i = 0; i < 3; i++) { const p = (a >> i) & 1, q = (b >> i) & 1; s[i] += p + (q - p) * t; } k++; } vi[id(x, y, z)] = P.length / 3; P.push(lo[0] + (x + s[0] / k) * st, lo[1] + (y + s[1] / k) * st, lo[2] + (z + s[2] / k) * st); }
  const quad = (a, b, c, d, fl) => { if (Math.min(a, b, c, d) < 0) return; fl ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c); };
  for (let z = 1; z < C - 1; z++) for (let y = 1; y < B - 1; y++) for (let x = 1; x < A - 1; x++) { const q = v[id(x, y, z)] < 0; if (q !== v[id(x + 1, y, z)] < 0) quad(vi[id(x, y - 1, z - 1)], vi[id(x, y, z - 1)], vi[id(x, y, z)], vi[id(x, y - 1, z)], q); if (q !== v[id(x, y + 1, z)] < 0) quad(vi[id(x - 1, y, z - 1)], vi[id(x - 1, y, z)], vi[id(x, y, z)], vi[id(x, y, z - 1)], q); if (q !== v[id(x, y, z + 1)] < 0) quad(vi[id(x - 1, y - 1, z)], vi[id(x, y - 1, z)], vi[id(x, y, z)], vi[id(x - 1, y, z)], q); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
export async function render({ scene, camera, W, H, lights = [], ambient, passes = 48, post = {}, transparent = false }) {
  const R = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true }); R.setSize(W, H, false);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.NoToneMapping;
  const rt = (type = T.HalfFloatType, f = T.LinearFilter) => new T.WebGLRenderTarget(W, H, { type, minFilter: f, magFilter: f });
  const one = rt(), acc = rt(T.FloatType, T.NearestFilter), nrm = rt(T.FloatType, T.NearestFilter), eacc = rt(T.FloatType, T.NearestFilter), A = rt(), B = rt(), C = rt();
  const qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; qs.add(quad);
  const mk = (frag, u, add) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 v; uniform vec2 px;\n' + frag, uniforms: { px: { value: new T.Vector2(1 / W, 1 / H) }, ...Object.fromEntries(Object.entries(u).map(([k, x]) => [k, { value: x }])) }, depthTest: false, depthWrite: false, blending: add ? T.CustomBlending : T.NoBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor });
  const pass = (m, to) => { quad.material = m; R.setRenderTarget(to); R.autoClear = false; R.render(qs, qc); };
  R.setClearColor(0, 0); for (const t of [acc, eacc]) { R.setRenderTarget(t); R.clear(); }
  const addM = mk('uniform sampler2D t; void main(){ vec4 c=texture2D(t,v); gl_FragColor=vec4(min(c.rgb,vec3(30.)),c.a); }', { t: one.texture }, true);
  const nm = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'varying vec3 n; varying float d; void main(){ vec4 q=vec4(position,1.); n=normalMatrix*normal;\n#ifdef USE_INSTANCING\n q=instanceMatrix*q; n=vec3(0.,0.,1.);\n#endif\n vec4 p=modelViewMatrix*q; d=-p.z; gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 n; varying float d; void main(){ gl_FragColor=vec4(normalize(n)*(gl_FrontFacing?1.:-1.),1./d); }' });
  const edge = mk(`uniform sampler2D t; uniform float w,nlo; void main(){ vec4 c=texture2D(t,v); float e=0.; vec2 o=px*w;
    vec4 l=texture2D(t,v-vec2(o.x,0.)),r=texture2D(t,v+vec2(o.x,0.)),u=texture2D(t,v+vec2(0.,o.y)),d=texture2D(t,v-vec2(0.,o.y));
    float z=max(abs(l.a+r.a-2.*c.a),abs(u.a+d.a-2.*c.a))/max(c.a,1e-4);
    float n=max(length(l.rgb-r.rgb),length(u.rgb-d.rgb)); e=max(smoothstep(.012,.05,z),smoothstep(nlo,nlo+.55,n)*.85); gl_FragColor=vec4(e,0.,0.,1.); }`, { t: nrm.texture, w: post.line || 1.1, nlo: post.nlo ?? .45 }, true);
  const Ls = lights.map(l => { const L = l.dir ? new T.DirectionalLight(l.c, l.i) : l.spot ? new T.SpotLight(l.c, l.i, 0, l.spot, l.pen ?? .6, 2) : new T.PointLight(l.c, l.i, 0, l.decay ?? 2); L.castShadow = l.shadow !== false; L.shadow.mapSize.setScalar(l.map || 1024); L.shadow.normalBias = l.nb ?? .01; L.shadow.bias = -.001; L.shadow.camera.near = .05; L.shadow.camera.far = 80; if (l.dir) { const e = l.ext || 12, c = L.shadow.camera; c.left = c.bottom = -e; c.right = c.top = e; } scene.add(L); if (L.target) { L.target.position.set(...(l.to || [0, 0, 0])); scene.add(L.target); } return L; });
  let amb; if (ambient) { amb = ambient.box ? new T.PointLight(ambient.c, ambient.i, 0, ambient.decay ?? .6) : new T.DirectionalLight(ambient.c, ambient.i); amb.castShadow = true; amb.shadow.mapSize.setScalar(512); amb.shadow.normalBias = .03; amb.shadow.bias = -.002; if (!ambient.box) { const e = ambient.ext || 14, c = amb.shadow.camera; c.left = c.bottom = -e; c.right = c.top = e; c.far = 90; } scene.add(amb); if (amb.target) scene.add(amb.target); }
  const bg = scene.background; srand(4242);
  for (let k = 0; k < passes; k++) {
    camera.setViewOffset(W, H, (k * .7549) % 1 - .5, (k * .5698) % 1 - .5, W, H);
    Ls.forEach((L, i) => { const l = lights[i], r = l.r || 0; let a, b, c; do { a = rnd(-1, 1); b = rnd(-1, 1); c = rnd(-1, 1); } while (a * a + b * b + c * c > 1); L.position.set(l.p[0] + a * r, l.p[1] + b * r, l.p[2] + c * r); });
    if (amb) { const q = [(k * .7549 + .1) % 1, (k * .5698 + .3) % 1, (k * .4301 + .6) % 1]; if (ambient.box) { const b = ambient.box; amb.position.set(...[0, 1, 2].map(i => b[i] + (b[i + 3] - b[i]) * q[i])); } else { const z = (ambient.low ?? .15) + (1 - (ambient.low ?? .15)) * q[0], t = q[1] * 6.283, s = Math.sqrt(1 - z * z); amb.position.set(40 * s * Math.cos(t), 40 * z, 40 * s * Math.sin(t)); } }
    R.autoClear = true; R.setRenderTarget(one); R.setClearColor(0, 0); R.render(scene, camera); pass(addM, acc);
    if (k < 12) { scene.background = null; scene.overrideMaterial = nm; const hid = []; scene.traverse(o => { if (o.userData.noline && o.visible) { o.visible = false; hid.push(o); } }); R.shadowMap.autoUpdate = false; R.autoClear = true; R.setClearColor(0, 0); R.setRenderTarget(nrm); R.render(scene, camera); hid.forEach(o => o.visible = true); R.shadowMap.autoUpdate = true; scene.overrideMaterial = null; scene.background = bg; pass(edge, eacc); }
    if (k % 8 === 7) { R.getContext().finish(); await new Promise(r => setTimeout(r)); }
  }
  // 톤매핑 → 쿠와하라(붓터치) → 블룸 → 외곽선
  const P = { exposure: 1, paint: .75, ink: .8, bloom: .35, sat: 1.12, tint: [1, 1, 1], lift: [0, 0, 0], con: 1.06, vig: .3, grain: .03, ...post };
  pass(mk(`uniform sampler2D t; uniform float n,e,s,k; uniform vec3 tint,lift; void main(){ vec4 q=texture2D(t,v)/n; vec3 c=q.rgb*e*tint; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); float g=dot(c,vec3(.3,.59,.11)); c=mix(vec3(g),c,s); c=(c-.5)*k+.5+lift; gl_FragColor=vec4(clamp(c,0.,1.),q.a); }`, { t: acc.texture, n: passes, e: P.exposure, s: P.sat, k: P.con, tint: new T.Vector3(...P.tint), lift: new T.Vector3(...P.lift) }), A);
  pass(mk(`uniform sampler2D t; uniform float amt; void main(){ vec4 o=texture2D(t,v); vec3 best=o.rgb; float bv=1e9; vec3 sum=vec3(0.); float ws=0.;
    for(int q=0;q<8;q++){ float a0=float(q)*.7854; vec3 m=vec3(0.),s=vec3(0.); float n=0.; for(int i=1;i<=4;i++) for(int j=-1;j<=1;j++){ float a=a0+float(j)*.32; vec3 c=texture2D(t,v+px*vec2(cos(a),sin(a))*float(i)).rgb; m+=c;s+=c*c;n+=1.; } m+=o.rgb;s+=o.rgb*o.rgb;n+=1.; m/=n; s=abs(s/n-m*m); float vr=(s.r+s.g+s.b)*900.; float w=1./(1.+pow(vr,4.)); sum+=m*w; ws+=w; }
    gl_FragColor=vec4(mix(o.rgb,sum/max(ws,1e-6),ws>1e-5?amt:0.),o.a); }`, { t: A.texture, amt: P.paint }), B);
  const blur = (dx, dy, src, br) => mk(`uniform sampler2D t; uniform vec2 d; uniform float br; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-24;i<=24;i++){ float g=exp(-float(i*i)/220.); vec3 c=texture2D(t,v+d*px*float(i)).rgb; if(br>0.) c*=smoothstep(br,1.,max(c.r,max(c.g,c.b))); s+=c*g; w+=g; } gl_FragColor=vec4(s/w,1.); }`, { t: src, d: new T.Vector2(dx, dy), br });
  pass(blur(2.2, 0, B.texture, .72), A); pass(blur(0, 2.2, A.texture, 0), C);
  pass(mk(`uniform sampler2D t,b,e; uniform float ink,bl,vig,gr,al,cel,inkc; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){ vec4 q=texture2D(t,v); vec3 c=q.rgb; if(cel>0.){ float m=max(c.r,max(c.g,c.b)); float b=.17+.17*smoothstep(.19,.225,m)+.2*smoothstep(.36,.4,m)+.2*smoothstep(.57,.62,m)+.17*smoothstep(.8,.86,m); c=mix(c,c*b/max(m,.02),cel); } float k=clamp(texture2D(e,v).r/12.*1.25,0.,1.); vec3 line=c*c*vec3(1.,.8,.8)*inkc; c=mix(c,line,k*ink); c=1.-(1.-c)*(1.-texture2D(b,v).rgb*bl);
    vec2 p=v-.5; c*=1.-vig*smoothstep(.25,.95,length(p*vec2(1.15,1.))*1.25); c+=(h(v*913.)-.5)*gr; float a=al>.5?clamp(q.a,0.,1.):1.; gl_FragColor=vec4(clamp(c,0.,1.)*a,a); }`, { t: B.texture, b: C.texture, e: eacc.texture, ink: P.ink, bl: P.bloom, vig: P.vig, gr: P.grain, al: transparent ? 1 : 0, cel: P.cel || 0, inkc: P.inkc ?? .34 }), null);
  const c = cv(W, H, g => g.drawImage(R.domElement, 0, 0)); R.dispose(); R.forceContextLoss(); return c;
}
// 화면 위 2D 덧그림: 눈송이, 빛무리
export const snow = (g, W, H, n, big = 1) => { for (let i = 0; i < n; i++) { const z = Math.pow(rnd(), 3), r = (1 + z * 9 * big), x = rnd(W), y = rnd(H); g.globalAlpha = .25 + .5 * rnd() * (1 - z * .55); const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, '#fff'); q.addColorStop(z > .25 ? .35 : .6, '#f2f7ffcc'); q.addColorStop(1, '#fff0'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, r, r * 1.25, .35, 0, 7); g.fill(); } g.globalAlpha = 1; };
export const halo = (g, x, y, r, c, a = 1) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = a; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(.35, c + '55'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
