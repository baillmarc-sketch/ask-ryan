// Regenerates the share image and app icons from the live illustration.
//
//   npm run build && npx next start -p 3199 &
//   node scripts/make-share-assets.js http://localhost:3199
//
// Writes: app/opengraph-image.png, app/twitter-image.png (1200x630),
//         app/apple-icon.png (180x180), and favicon PNGs to /tmp for the .ico.
// Needs Playwright (dev machines only; it is not a project dependency).
const { chromium } = require("playwright");
const path = require("node:path");

const base = process.argv[2] || "http://localhost:3199";
const app = path.join(__dirname, "..", "app");
const tmp = process.argv[3] || require("node:os").tmpdir();

const FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&family=Source+Serif+4:ital,wght@1,600&display=swap" rel="stylesheet">';

const HEART =
  '<svg viewBox="0 0 24 24" fill="#E8291C"><path d="M3.2 1.2c-.5 2.6.1 4.8 1.9 6.3l2.6-2.2C5.600 4.600 4.100 3.200 3.200 1.200Z"/><path d="M20.800 1.200c.5 2.600-.1 4.800-1.900 6.300l-2.600-2.200c2.100-.7 3.600-2.100 4.500-4.100Z"/><path d="M12 22.200s-8.600-5.200-8.600-11.100a4.600 4.600 0 0 1 8.600-2.400 4.600 4.600 0 0 1 8.600 2.400c0 5.900-8.600 11.100-8.600 11.100Z"/></svg>';

(async () => {
  const browser = await chromium.launch();
  const site = await browser.newPage();
  await site.goto(base);
  const ryan = await site.locator(".portrait svg").evaluate((el) => el.outerHTML);

  // ---- share image: big type, because iMessage shows it small ----
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.setContent(`<!doctype html><html><head>${FONTS}<style>
    *{box-sizing:border-box;margin:0}
    body{width:1200px;height:630px;overflow:hidden;color:#F6EBE4;font-family:Inter,sans-serif;
      background:radial-gradient(700px 520px at 880px 300px,#4a120d,transparent 70%),
                 radial-gradient(900px 400px at 200px -80px,#2a0c0a,transparent 70%),#100909;
      display:flex;align-items:center;padding:0 70px;gap:40px}
    .copy{flex:1}
    .brand{display:flex;align-items:center;gap:14px;font-weight:800;font-size:30px;letter-spacing:-.02em;margin-bottom:34px}
    .brand svg{width:38px;height:38px}
    h1{font-weight:800;font-size:100px;line-height:1.02;letter-spacing:-.04em;white-space:nowrap}
    h1 em{font-family:'Source Serif 4',serif;font-weight:600;letter-spacing:-.02em;color:#FFF6EF;
      background:linear-gradient(transparent 58%,#B5170F 58%);padding:0 .08em}
    p{margin-top:34px;font-size:38px;font-weight:500;color:#C9B5AC;letter-spacing:-.01em}
    .ryan{width:400px;flex:none;filter:drop-shadow(0 0 60px rgba(232,41,28,.55))}
    .ryan svg{display:block;width:100%;height:auto;overflow:visible}
  </style></head><body>
    <div class="copy">
      <div class="brand">${HEART}haveyouaskedryan.com</div>
      <h1>Have you<br>asked <em>Ryan?</em></h1>
      <p>The advice you shouldn&rsquo;t take.</p>
    </div>
    <div class="ryan">${ryan}</div>
  </body></html>`);
  await og.evaluate(() => document.fonts.ready);
  await og.waitForTimeout(400);
  await og.screenshot({ path: path.join(app, "opengraph-image.png") });
  await og.screenshot({ path: path.join(app, "twitter-image.png") });

  // ---- home screen icon: Ryan's head, full bleed (iOS rounds the corners) ----
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await icon.setContent(`<!doctype html><html><body style="margin:0;width:180px;height:180px;overflow:hidden;background:#7A130D">
    <div id="i" style="width:180px;height:180px">${ryan}</div></body></html>`);
  await icon.evaluate(() => {
    const svg = document.querySelector("#i svg");
    svg.setAttribute("viewBox", "48 6 224 224");
    svg.style.cssText = "display:block;width:180px;height:180px";
    // the ring is for the round version only
    svg.querySelector(":scope > circle:last-of-type").remove();
  });
  await icon.screenshot({ path: path.join(app, "apple-icon.png") });

  // ---- favicon sources: horned heart on a dark tile ----
  for (const size of [16, 32, 48]) {
    const f = await browser.newPage({ viewport: { width: size, height: size } });
    await f.setContent(`<!doctype html><html><body style="margin:0;background:transparent">
      <div style="width:${size}px;height:${size}px;border-radius:${size * 0.22}px;background:#100909;display:grid;place-items:center">
      <div style="width:${size * 0.8}px;height:${size * 0.8}px;display:grid">${HEART}</div></div></body></html>`);
    await f.screenshot({ path: path.join(tmp, `favicon-${size}.png`), omitBackground: true });
  }
  await browser.close();
  console.log("wrote share image, apple icon, favicon sources ->", tmp);
})();
