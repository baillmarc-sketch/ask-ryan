// Regenerates the Randi mode share image (app/randi/opengraph-image.png and
// twitter-image.png) from the live cow illustration.
//
//   npm run build && npx next start -p 3199 &
//   node scripts/make-randi-share.js http://localhost:3199
//
// Needs Playwright (dev machines only; it is not a project dependency).
const { chromium } = require("playwright");
const path = require("node:path");

const base = process.argv[2] || "http://localhost:3199";
const out = path.join(__dirname, "..", "app", "randi");

(async () => {
  const browser = await chromium.launch();
  const site = await browser.newPage();
  await site.goto(base + "/randi");
  const cow = await site.locator(".portrait svg").evaluate((el) => el.outerHTML);
  const print = await site.evaluate(() => getComputedStyle(document.body).backgroundImage);

  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.setContent(`<!doctype html><html><head>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;800&family=Source+Serif+4:ital,wght@1,600&display=swap" rel="stylesheet">
  <style>
    *{box-sizing:border-box;margin:0}
    body{width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#141414;
      background:#fff ${print.replace(/"/g, "'")} center/330px 330px;display:grid;place-items:center}
    .panel{width:1060px;height:490px;background:#fff;border:6px solid #141414;border-radius:44px;
      box-shadow:14px 14px 0 #E51636;display:flex;align-items:center;gap:30px;padding:0 60px}
    .copy{flex:1}
    .brand{font-weight:800;font-size:28px;color:#C8102E;letter-spacing:.12em;text-transform:uppercase;margin-bottom:22px}
    h1{font-weight:800;font-size:96px;line-height:1.02;letter-spacing:-.04em;white-space:nowrap}
    h1 em{font-family:'Source Serif 4',serif;font-weight:600;letter-spacing:-.02em;color:#E51636}
    p{margin-top:26px;font-size:36px;font-weight:500;color:#3d3d3d}
    .cow{width:330px;flex:none;filter:drop-shadow(8px 8px 0 #141414)}
    .cow svg{display:block;width:100%;height:auto}
  </style></head><body><div class="panel">
    <div class="copy">
      <div class="brand">A story, from Randi</div>
      <h1>Have you<br>asked <em>Randi?</em></h1>
      <p>She&rsquo;ll get to the bottom of it.</p>
    </div>
    <div class="cow">${cow}</div>
  </div></body></html>`);
  await og.evaluate(() => document.fonts.ready);
  await og.waitForTimeout(400);
  await og.screenshot({ path: path.join(out, "opengraph-image.png") });
  await og.screenshot({ path: path.join(out, "twitter-image.png") });
  await browser.close();
  console.log("wrote Randi share image ->", out);
})();
