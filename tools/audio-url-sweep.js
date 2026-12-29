#!/usr/bin/env node
/* مسح نهائي: طلب HTTP فعلي على كل رابط في audio-map.js
   node tools/audio-url-sweep.js --offset 0 --limit 1500 --conc 32 --out /tmp/sweep.jsonl */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const OFF = parseInt(arg("--offset", "0"), 10);
const LIM = parseInt(arg("--limit", "0"), 10) || 1e9;
const CONC = parseInt(arg("--conc", "32"), 10);
const OUT = arg("--out", "/tmp/sweep.jsonl");
const AMAP = JSON.parse(fs.readFileSync(path.join(ROOT, "js/data/audio-map.js"), "utf8").match(/AUDIOMAP\s*=\s*(\{[\s\S]*\});?\s*$/)[1]);
const PREFIX = "https://github.com/dar-el-ishara/midmar-coach-english/releases/download/";
const list = Object.entries(AMAP.files).map(([k, v]) => ({ key: k, id: (v.remote.match(/([0-9a-f]{12})/) || [])[1] || "", tag: v.tag, remote: v.remote }));
const slice = list.slice(OFF, OFF + LIM);
async function check(it) {
  const url = PREFIX + it.tag + "/" + it.remote;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(url, { headers: { Range: "bytes=0-3" }, redirect: "follow", signal: ctl.signal });
      clearTimeout(t);
      const buf = await r.arrayBuffer();
      const ok = (r.status === 200 || r.status === 206) && buf.byteLength > 0;
      if (ok) return { id: it.id, remote: it.remote, tag: it.tag, status: r.status, bytes: buf.byteLength, hex: Buffer.from(buf).toString("hex"), ok: true };
      if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 1500 * (attempt + 1))); continue; }
      return { id: it.id, remote: it.remote, tag: it.tag, status: r.status, bytes: buf.byteLength, ok: false };
    } catch (e) {
      if (attempt === 2) return { id: it.id, remote: it.remote, tag: it.tag, status: 0, err: String(e.message || e).slice(0, 80), ok: false };
      await new Promise((s) => setTimeout(s, 1000 * (attempt + 1)));
    }
  }
}
(async () => {
  const out = fs.createWriteStream(OUT, { flags: "a" });
  let i = 0, ok = 0, bad = 0, done = 0;
  const t0 = Date.now();
  await new Promise((res) => {
    let active = 0;
    const next = () => {
      if (i >= slice.length && active === 0) return res();
      while (active < CONC && i < slice.length) {
        const it = slice[i++]; active++;
        check(it).then((r) => {
          out.write(JSON.stringify(r) + "\n");
          if (r.ok) ok++; else bad++;
          done++;
          active--; next();
        });
      }
    };
    next();
  });
  out.end();
  console.log(`شريحة ${OFF}–${OFF + slice.length - 1} · مفحوص ${done} · سليم ${ok} · مشكل ${bad} · ${Math.round((Date.now() - t0) / 1000)}ث`);
})();
