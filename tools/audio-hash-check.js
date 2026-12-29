#!/usr/bin/env node
/* فحص المحتوى: نزّل كل ملف من الـrelease وقارن sha256 بالملف المحلي
   node tools/audio-hash-check.js --offset 0 --limit 500 --conc 16 --out /tmp/hash.jsonl */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const OFF = parseInt(arg("--offset", "0"), 10);
const LIM = parseInt(arg("--limit", "0"), 10) || 1e9;
const CONC = parseInt(arg("--conc", "16"), 10);
const OUT = arg("--out", "/tmp/hash.jsonl");
const AMAP = JSON.parse(fs.readFileSync(path.join(ROOT, "js/data/audio-map.js"), "utf8").match(/AUDIOMAP\s*=\s*(\{[\s\S]*\});?\s*$/)[1]);
const PREFIX = "https://github.com/dar-el-ishara/midmar-coach-english/releases/download/";
const list = Object.entries(AMAP.files).map(([k, v]) => ({ key: k, id: (v.remote.match(/([0-9a-f]{12})/) || [])[1] || "", tag: v.tag, remote: v.remote, local: v.local }));
const slice = list.slice(OFF, OFF + LIM);
async function one(it) {
  const url = PREFIX + it.tag + "/" + it.remote;
  const lp = path.join(ROOT, it.local || "");
  let localSize = 0, localSha = "";
  try { const b = fs.readFileSync(lp); localSize = b.length; localSha = crypto.createHash("sha256").update(b).digest("hex"); } catch (e) { return { id: it.id, remote: it.remote, err: "local_missing", ok: false }; }
  for (let a = 0; a < 3; a++) {
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 60000);
      const r = await fetch(url, { redirect: "follow", signal: ctl.signal });
      const buf = Buffer.from(await r.arrayBuffer()); clearTimeout(t);
      if (r.status !== 200) { if (r.status === 429 || r.status >= 500) { await new Promise(s => setTimeout(s, 1500 * (a + 1))); continue; } return { id: it.id, remote: it.remote, tag: it.tag, status: r.status, ok: false }; }
      const sha = crypto.createHash("sha256").update(buf).digest("hex");
      return { id: it.id, remote: it.remote, tag: it.tag, status: 200, remoteSize: buf.length, localSize, same: sha === localSha, zero: buf.every(b => b === 0), ok: sha === localSha };
    } catch (e) { if (a === 2) return { id: it.id, remote: it.remote, err: String(e.message || e).slice(0, 80), ok: false }; await new Promise(s => setTimeout(s, 1000 * (a + 1))); }
  }
}
(async () => {
  const out = fs.createWriteStream(OUT, { flags: "a" });
  let i = 0, ok = 0, bad = 0, done = 0; const t0 = Date.now();
  await new Promise((res) => {
    let active = 0;
    const next = () => { if (i >= slice.length && active === 0) return res();
      while (active < CONC && i < slice.length) { const it = slice[i++]; active++;
        one(it).then((r) => { out.write(JSON.stringify(r) + "\n"); r.ok ? ok++ : bad++; done++; active--; next(); }); } };
    next();
  });
  out.end();
  console.log(`شريحة ${OFF}–${OFF + slice.length - 1} · ${done} · مطابق ${ok} · مخالف ${bad} · ${Math.round((Date.now() - t0) / 1000)}ث`);
})();
