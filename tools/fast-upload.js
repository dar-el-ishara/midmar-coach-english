#!/usr/bin/env node
/* رفع سريع لأصول الصوت: node tools/fast-upload.js <folder> [--conc 4]
   بيختار أعلى audio-vN فيه مكان (<٩٥٠)، يرفع الناقص بتوازي محدود، ويتأكد من كل رابط. */
const fs = require("fs"), path = require("path");
const REPO = "dar-el-ishara/midmar-coach-english";
const TOKEN = fs.readFileSync("/workspace/.gh-token", "utf8").trim();
const H = { Authorization: "token " + TOKEN, Accept: "application/vnd.github+json" };
const dir = process.argv[2];
const conc = parseInt((process.argv[process.argv.indexOf("--conc") + 1] || "4"), 10) || 4;
if (!dir || !fs.existsSync(dir)) { console.error("مجلد مش موجود"); process.exit(1); }
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mp3"));

async function api(url, opts) {
  const r = await fetch(url, Object.assign({ headers: H }, opts || {}));
  const t = await r.text();
  let j = null; try { j = JSON.parse(t); } catch (e) {}
  return { status: r.status, json: j, text: t };
}
async function assetCount(rid) {
  let cnt = 0;
  for (let pg = 1; pg <= 12; pg++) {
    const r = await api(`https://api.github.com/repos/${REPO}/releases/${rid}/assets?per_page=100&page=${pg}`);
    const n = Array.isArray(r.json) ? r.json.length : 0;
    cnt += n; if (n < 100) break;
  }
  return cnt;
}
(async () => {
  /* اختيار التاج */
  let tag = null, rid = null, maxN = 0;
  for (let n = 1; n <= 30; n++) {
    const r = await api(`https://api.github.com/repos/${REPO}/releases/tags/audio-v${n}`);
    if (r.status !== 200) continue;
    maxN = n;
    const c = await assetCount(r.json.id);
    if (c < 950 && !tag) { tag = "audio-v" + n; rid = r.json.id; }
  }
  if (!tag) {
    tag = "audio-v" + (maxN + 1);
    const cr = await api(`https://api.github.com/repos/${REPO}/releases`, { method: "POST", headers: Object.assign({ "Content-Type": "application/json" }, H), body: JSON.stringify({ tag_name: tag, name: tag, body: "MIDMAR COACH ENGLISH — audio assets (AI-generated, not human recordings)." }) });
    rid = cr.json && cr.json.id;
    console.log("تاج جديد: " + tag);
  }
  console.log("التاج: " + tag);
  /* الموجود */
  const existing = new Set();
  for (let pg = 1; pg <= 12; pg++) {
    const r = await api(`https://api.github.com/repos/${REPO}/releases/${rid}/assets?per_page=100&page=${pg}`);
    const arr = Array.isArray(r.json) ? r.json : [];
    arr.forEach((a) => existing.add(a.name));
    if (arr.length < 100) break;
  }
  const todo = files.filter((f) => !existing.has(f));
  console.log("ملفات: " + files.length + " · موجود: " + (files.length - todo.length) + " · للرفع: " + todo.length);
  let up = 0, fail = [];
  async function one(name) {
    const buf = fs.readFileSync(path.join(dir, name));
    const r = await fetch(`https://uploads.github.com/repos/${REPO}/releases/${rid}/assets?name=${encodeURIComponent(name)}`, {
      method: "POST", headers: Object.assign({ "Content-Type": "audio/mpeg", "Content-Length": String(buf.length) }, H), body: buf
    });
    if (r.status === 201) { up++; return; }
    const t = await r.text();
    /* محاولة تانية */
    const r2 = await fetch(`https://uploads.github.com/repos/${REPO}/releases/${rid}/assets?name=${encodeURIComponent(name)}`, {
      method: "POST", headers: Object.assign({ "Content-Type": "audio/mpeg", "Content-Length": String(buf.length) }, H), body: buf
    });
    if (r2.status === 201) { up++; return; }
    fail.push(name + " (" + r.status + "/" + r2.status + ") " + t.slice(0, 80));
  }
  for (let i = 0; i < todo.length; i += conc) await Promise.all(todo.slice(i, i + conc).map(one));
  console.log("اترفع: " + up + " · فشل: " + fail.length);
  fail.slice(0, 5).forEach((f) => console.log("  " + f));
  fs.writeFileSync("/tmp/fast-upload-result.json", JSON.stringify({ tag, up, fail }, null, 1));
})();
