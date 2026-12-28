#!/usr/bin/env node
/* اختبار تشغيل الصوت الحقيقي: كل ملف في js/data/audio-map.js + كل ملف درس استماع → طلب HTTP فعلي.
   node tools/verify-audio.js [--site https://…] [--conc 8]
   بيتأكد: 200 · content-type صوت · حجم > 0 · مش صفحة HTML.
   المخرج: docs/audio-verify.json  (كل رقم من طلب حقيقي) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const SITE = String(arg("--site", "https://dar-el-ishara.github.io/midmar-coach-english")).replace(/\/+$/, "");
const CONC = parseInt(arg("--conc", "8"), 10);

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(D("js/data/audio-map.js"), "utf8"), ctx);
const MAP = ctx.window.AUDIOMAP || {};
const base = (MAP.base || "").replace(/\/+$/, "");

const items = [];
Object.keys(MAP.files || {}).forEach((k) => {
  const f = MAP.files[k];
  if (typeof f === "string") { items.push({ key: k, role: k.split("|")[0], remote: f, url: SITE + "/" + f.replace(/^\/+/, "") }); return; }
  if (!f) return;
  const remote = f.remote || "";
  let url = null;
  if (f.local) url = SITE + "/" + String(f.local).replace(/^\/+/, "");
  else if (remote && f.tag) url = "https://github.com/dar-el-ishara/midmar-coach-english/releases/download/" + f.tag + "/" + remote;
  else if (remote && base) url = base + "/" + remote;
  if (!url) return;
  items.push({ key: k, role: k.split("|")[0], remote: remote || f.local, url });
});
const gen = JSON.parse(fs.readFileSync(D("audio/generated.json"), "utf8"));
Object.keys(gen.listening || {}).forEach((id) => {
  const f = gen.listening[id];
  items.push({ key: "listen|" + id, role: "listening", remote: id + ".mp3", url: SITE + "/" + f.file });
});

const isAudio = (t) => /audio\/|mpeg|ogg|wav|octet-stream/i.test(t || "");

async function check(it) {
  try {
    const r = await fetch(it.url, { redirect: "follow" });
    const buf = Buffer.from(await r.arrayBuffer());
    const type = r.headers.get("content-type") || "";
    const head = buf.slice(0, 200).toString("utf8").toLowerCase();
    const html = head.includes("<!doctype") || head.includes("<html");
    return { ...it, status: r.status, type, bytes: buf.length, html };
  } catch (e) {
    return { ...it, status: 0, type: "", bytes: 0, html: false, error: String(e.message || e) };
  }
}

(async () => {
  const results = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const it = items[i++];
      results.push(await check(it));
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));

  const bad = results.filter((r) => r.status !== 200 || r.bytes <= 0 || r.html || !isAudio(r.type));
  const byRole = {};
  results.forEach((r) => {
    byRole[r.role] = byRole[r.role] || { ok: 0, bad: 0 };
    if (bad.includes(r)) byRole[r.role].bad++; else byRole[r.role].ok++;
  });
  const out = {
    checked_at: new Date().toISOString(),
    site: SITE,
    base,
    checked: results.length,
    ok: results.length - bad.length,
    failed: bad.length,
    by_role: byRole,
    failures: bad.map((r) => ({ key: r.key, remote: r.remote, status: r.status, type: r.type, bytes: r.bytes, html: r.html, error: r.error || null }))
  };
  fs.writeFileSync(D("docs/audio-verify.json"), JSON.stringify(out, null, 1));
  console.log("اتفحص: " + out.checked + " · شغال: " + out.ok + " · فاشل: " + out.failed);
  console.log("بالصوت: " + JSON.stringify(byRole));
  if (bad.length) {
    console.log("الفاشل:");
    bad.slice(0, 25).forEach((r) => console.log("  " + r.remote + " · HTTP " + r.status + " · " + (r.type || "بلا نوع") + " · " + r.bytes + " بايت" + (r.html ? " · صفحة HTML" : "")));
  }
})();
