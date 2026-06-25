const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.goto("http://localhost:3001/national-overview", { waitUntil: "networkidle", timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  await p.screenshot({ path: "C:/Users/walaa/AppData/Local/Temp/kpi-dark.png", clip: { x: 0, y: 56, width: 1440, height: 280 } });
  const btn = await p.$("button[aria-label='Toggle theme']");
  await btn.click();
  await new Promise(r => setTimeout(r, 1200));
  await p.screenshot({ path: "C:/Users/walaa/AppData/Local/Temp/kpi-light.png", clip: { x: 0, y: 56, width: 1440, height: 280 } });
  await b.close();
  console.log("done");
})().catch(e => { console.error(e.message); process.exit(1); });
