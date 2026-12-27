// 사용: ART_DEPS=<three, @fontsource 를 푼 폴더> node render.js <장면...|all>   (장면 목록은 list.js)
// ART_DEPS/three/package, ART_DEPS/x-fontsource-*/package 형태. 글꼴·three는 저장소에 넣지 않는다.
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require(require.resolve('playwright', { paths: [__dirname, '/opt/node-tools/node_modules'] }));
const ROOT = path.resolve(__dirname, '../..'), DEPS = process.env.ART_DEPS || '/tmp/art/npm', TMP = process.env.ART_TMP || '/tmp/art/out'; fs.mkdirSync(TMP, { recursive: true });
const LIST = require('./list.js'), want = process.argv.slice(2), jobs = LIST.filter(j => want[0] === 'all' || want.includes(j.id));
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/deps/') ? path.join(DEPS, u.slice(6)) : u.startsWith('/tmp/') ? path.join(TMP, u.slice(5)) : path.join(ROOT, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, async () => {
  const base = `http://127.0.0.1:${srv.address().port}`;
  const fonts = fs.readdirSync(DEPS).filter(d => d.startsWith('x-fontsource')).flatMap(d => fs.readdirSync(`${DEPS}/${d}/package`).filter(f => /^(\d+)\.css$/.test(f) && (!d.includes('noto') || /^[4579]00/.test(f))).map(f => `<link rel="stylesheet" href="/deps/${d}/package/${f}">`)).join('');
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-proxy-server'] });
  for (const j of jobs) {
    const t0 = Date.now(), p = await b.newPage({ viewport: { width: j.w, height: j.h } }); p.setDefaultTimeout(9e5);
    p.on('console', m => /error|warn/.test(m.type()) && console.log(j.id, m.text().slice(0, 400))); p.on('pageerror', e => console.log(j.id, 'ERR', e.message));
    const raw = `${TMP}/${j.id}.png`;
    if (j.scene) {
      await p.goto(base + '/tools/chapter2-art/scene.html'); await p.addStyleTag({ content: fonts.match(/href="([^"]+)/g).map(h => `@import url(${h.slice(6)});`).join('') }); const d = await p.evaluate(j => window.draw(j), { ...j, passes: +process.env.PASSES || j.passes }); fs.writeFileSync(raw, Buffer.from(d.split(',')[1], 'base64'));
    } else {
      await p.goto(base + '/tools/chapter2-art/blank.html'); const html = require('./' + j.html)[j.fn](j);
      await p.setContent(`<base href="${base}/">${fonts}<style>*{margin:0;box-sizing:border-box}body{width:${j.w}px;height:${j.h}px;overflow:hidden;position:relative;background:transparent}</style>${html}`, { waitUntil: 'networkidle' });
      await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => 0))); }); await p.waitForTimeout(300);
      await p.screenshot({ path: raw, omitBackground: true });
    }
    await p.close();
    if (j.out && !process.env.DRAFT) { const o = path.join(ROOT, j.out); fs.mkdirSync(path.dirname(o), { recursive: true });
      if (o.endsWith('.jpg')) { let q = 94; do { execFileSync('convert', [raw, '-sampling-factor', '4:2:0', '-interlace', 'JPEG', '-quality', q, o]); q -= 3; } while (fs.statSync(o).size > (j.max || 450e3) && q > 60); }
      else if (j.alpha) fs.copyFileSync(raw, o);
      else { let c = 256; do { execFileSync('convert', [raw, '-dither', 'FloydSteinberg', '-colors', c, '-strip', '-define', 'png:compression-level=9', 'PNG8:' + o]); c = Math.floor(c * .7); } while (fs.statSync(o).size > 395e3 && c > 40); }
      console.log(j.out, (fs.statSync(o).size / 1024 | 0) + 'KB'); }
    console.log(j.id, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await b.close(); srv.close();
});
