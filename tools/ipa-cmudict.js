/* بناء نطق IPA من قاموس CMU (cmudict 0.7b) — مصدر متاح وموثّق، مفيش رمز مخترع.
   الاستخدام:  node tools/ipa-cmudict.js [path/to/cmudict.dict]
   بيقرا:  js/data/glossary.js + js/data/lessons-*.js
   بيكتب: content/datasets/ipa-cmudict.json  (كلمات المعجم والدروس بس، عشان حجم الريبو)
*/
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, "..");
const D = (p) => path.join(ROOT, p);
const SRC = process.argv[2] || "/tmp/cmudict.dict";
const SRC_URL = "https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict";

/* ---------- ١) خريطة ARPAbet → IPA (النظام الأمريكي العام GA) ----------
   الجدول من مفتاح CMU الرسمي (ARPA) ومن كتابة IPA المتعارف عليها في القواميس الأمريكية.
   مفيش علامة طول (ː) لأن الأمريكي العام مابيكتبهاش في القواميس الشائعة. */
const V = {
  AA: "ɑ", AE: "æ", AH: "ʌ", AO: "ɔ", AW: "aʊ", AY: "aɪ",
  EH: "ɛ", ER: "ɝ", EY: "eɪ", IH: "ɪ", IY: "i",
  OW: "oʊ", OY: "ɔɪ", UH: "ʊ", UW: "u"
};
const VOWELS = Object.keys(V);
const C = {
  B: "b", CH: "tʃ", D: "d", DH: "ð", F: "f", G: "ɡ", HH: "h", JH: "dʒ",
  K: "k", L: "l", M: "m", N: "n", NG: "ŋ", P: "p", R: "r", S: "s", SH: "ʃ",
  T: "t", TH: "θ", V: "v", W: "w", Y: "j", Z: "z", ZH: "ʒ"
};
/* بدايات مقطعية مسموحة في الإنجليزي (للتقسيم والنبرة) */
const ONSETS = new Set(("p b t d k g f v θ ð s z ʃ ʒ h m n l r w j tʃ dʒ " +
  "pl bl kl ɡl fl sl pr br tr dr kr ɡr fr θr ʃr " +
  "pj bj tj dj kj ɡj fj vj mj nj lj hj sj zj " +
  "tw dw kw ɡw sw θw " +
  "sp st sk sm sn sl sw sf ʃr spl spr str skr skw spj stj skj skl").split(/\s+/));

function isVowel(p) { return VOWELS.indexOf(p.replace(/[0-2]$/, "")) >= 0; }

/* ---------- ٢) تقطيع الكلمة لمقاطع ---------- */
function syllables(ph) {
  const nuclei = [];
  ph.forEach((p, i) => { if (isVowel(p)) nuclei.push(i); });
  if (!nuclei.length) return [{ onset: ph.slice(), nucleus: null, coda: [] }];
  const syl = nuclei.map((n) => ({ onset: [], nucleus: n, coda: [] }));
  /* أول مقطع: كل اللي قبل أول حركة = بداية */
  syl[0].onset = ph.slice(0, nuclei[0]);
  for (let s = 0; s < nuclei.length - 1; s++) {
    const from = nuclei[s] + 1, to = nuclei[s + 1];
    const cluster = ph.slice(from, to);
    let cut = cluster.length; /* كلهم بداية للمقطع الجاي */
    for (let k = 0; k <= cluster.length; k++) {
      const onset = cluster.slice(k).map(strip).join(" ");
      if (ONSETS.has(onset) || k === cluster.length) { cut = k; break; }
    }
    /* حركة قصيرة مشددة لازم يبقى ليها ساكن في الآخر (bet.ter مش be.tter) */
    const nuc = ph[nuclei[s]].replace(/[0-2]$/, "");
    const stressed = /1/.test(ph[nuclei[s]]);
    const lax = ["ɪ", "ɛ", "æ", "ʌ", "ʊ"].indexOf(nuc) >= 0;
    if (lax && stressed && cut === 0 && cluster.length > 0) cut = 1;
    syl[s].coda = cluster.slice(0, cut);
    syl[s + 1].onset = cluster.slice(cut);
  }
  const last = nuclei[nuclei.length - 1];
  syl[syl.length - 1].coda = ph.slice(last + 1);
  return syl;
}
function strip(p) { return p.replace(/[0-2]$/, "").replace(/^([A-Z]+)$/, (m) => C[m] || V[m] || m); }
function ipaOf(p) {
  const base = p.replace(/[0-2]$/, "");
  if (V[base]) {
    let v = V[base];
    if (base === "AH" && /0/.test(p)) v = "ə";
    if (base === "ER" && /0/.test(p)) v = "ɚ";
    return v;
  }
  return C[base] || "";
}

/* ---------- ٣) كلمة واحدة → /IPA/ ---------- */
function wordIPA(phones) {
  const syl = syllables(phones);
  let out = "";
  syl.forEach((s) => {
    const nuc = s.nucleus == null ? null : phones[s.nucleus];
    let mark = "";
    if (nuc && /1$/.test(nuc)) mark = "ˈ";
    else if (nuc && /2$/.test(nuc)) mark = "ˌ";
    out += mark + s.onset.map(ipaOf).join("") + (nuc ? ipaOf(nuc) : "") + s.coda.map(ipaOf).join("");
  });
  return "/" + out + "/";
}

/* ---------- ٤) تحميل القاموس ---------- */
function loadDict(file) {
  const txt = fs.readFileSync(file, "utf8");
  const map = {};
  txt.split(/\r?\n/).forEach((line) => {
    if (!line || line[0] === ";" || line[0] === "#") return;
    const m = line.match(/^([^\s]+)\s+(.+)$/);
    if (!m) return;
    const w = m[1].toLowerCase().replace(/\(\d+\)$/, "");
    const phones = m[2].trim().split(/\s+/);
    if (!map[w]) map[w] = phones; /* أول نسخة = الأشيع */
  });
  return map;
}

/* ---------- ٥) الكلمات المطلوبة من التطبيق ---------- */
function neededWords() {
  const vm = require("vm");
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(D("js/data/glossary.js"), "utf8"), ctx);
  ["lessons-pre-a1", "lessons-a1", "lessons-a2", "lessons-b1", "lessons-b2"].forEach((f) => {
    const p = D("js/data/" + f + ".js");
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx);
  });
  const set = new Set();
  const add = (s) => String(s || "").toLowerCase().split(/[^a-z']+/).forEach((w) => { if (w) set.add(w); });
  (ctx.window.GLOSSARY || []).forEach((g) => add(g.en));
  const L = ctx.window.LESSONS || {};
  Object.keys(L).forEach((id) => {
    (L[id].words || []).forEach((w) => add(w.en));
    (L[id].quiz || []).forEach((q) => add(q.q));
  });
  return set;
}

function main() {
  if (!fs.existsSync(SRC)) { console.error("مش لاقي ملف القاموس: " + SRC); process.exit(1); }
  const buf = fs.readFileSync(SRC);
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  const dict = loadDict(SRC);
  const want = neededWords();
  const out = {};
  let found = 0, missing = 0, compound = 0;
  const missingList = [], compoundList = [];
  /* (أ) الكلمة زي ما هي، أو بعد تحويل إملاء بريطاني→أمريكي (equalised → equalized) */
  function lookup(w) {
    if (dict[w]) return dict[w];
    const alt = w.replace(/isation$/, "ization").replace(/ise([ds]?)$/, "ize$1")
      .replace(/ising$/, "izing").replace(/ised$/, "ized").replace(/ises$/, "izes")
      .replace(/our$/, "or").replace(/re$/, "er");
    return dict[alt] || null;
  }
  /* (ب) لاحقة معروفة على جذر موجود في القاموس (sore+ness = /ˈsɔrnəs/ مش /nɛs/) */
  function join2(a, b) {
    if (a.indexOf("ˈ") >= 0) b = b.replace(/ˈ/g, "ˌ");
    return a + b;
  }
  const SUFFIX = [["ings","ɪŋz"],["ness","nəs"],["less","ləs"],["ment","mənt"],["able","əbəl"],["ers","ɚz"],["ing","ɪŋ"],["ful","fəl"],["ish","ɪʃ"],["ly","li"],["er","ɚ"],["al","əl"]];
  function suffixIPA(w) {
    for (const [suf, ipa] of SUFFIX) {
      if (w.length - suf.length < 4 || !w.endsWith(suf)) continue;
      const stem = lookup(w.slice(0, w.length - suf.length));
      if (stem) return { ipa: join2(wordIPA(stem).replace(/\//g, ""), ipa), parts: [w.slice(0, w.length - suf.length), suf] };
    }
    return null;
  }
  /* (ج) كلمة مركبة = مجموع نطق جزئين موجودين في القاموس (mid + field) */
  function compoundIPA(w) {
    for (let i = 3; i <= w.length - 3; i++) {
      const a = w.slice(0, i), b = w.slice(i);
      const pa = lookup(a), pb = lookup(b);
      if (pa && pb) return { ipa: join2(wordIPA(pa).replace(/\//g, ""), wordIPA(pb).replace(/\//g, "")), parts: [a, b] };
    }
    return null;
  }
  [...want].sort().forEach((w) => {
    const phones = lookup(w);
    if (phones) { out[w] = wordIPA(phones); found++; return; }
    const suf = suffixIPA(w);
    if (suf) { out[w] = "/" + suf.ipa + "/"; found++; compound++; if (compoundList.length < 60) compoundList.push(w + " = " + suf.parts.join(" + ")); return; }
    const comp = compoundIPA(w);
    if (comp) { out[w] = "/" + comp.ipa + "/"; found++; compound++; if (compoundList.length < 60) compoundList.push(w + " = " + comp.parts.join(" + ")); return; }
    missing++; if (missingList.length < 60) missingList.push(w);
  });
  const payload = {
    meta: {
      source: "CMU Pronouncing Dictionary (cmudict) 0.7b",
      url: SRC_URL,
      fetched_at: "2026-12-28",
      sha256: sha,
      license: "public domain (CMU)",
      accent: "General American",
      mapping: "ARPAbet→IPA: AA=ɑ AE=æ AH=ʌ/ə AO=ɔ AW=aʊ AY=aɪ EH=ɛ ER=ɝ/ɚ EY=eɪ IH=ɪ IY=i OW=oʊ OY=ɔɪ UH=ʊ UW=u · B=b CH=tʃ D=d DH=ð F=f G=ɡ HH=h JH=dʒ K=k L=l M=m N=n NG=ŋ P=p R=r S=s SH=ʃ T=t TH=θ V=v W=w Y=j Z=z ZH=ʒ · stress: ˈ / ˌ",
      note: "النطق أمريكي عام. الكلمات اللي مش في القاموس مالهاش IPA في التطبيق ومكتوب عندها «نطق بالحروف بس».",
      words: found,
      compound: compound,
      missing: missing
    },
    ipa: out
  };
  fs.writeFileSync(D("content/datasets/ipa-cmudict.json"), JSON.stringify(payload, null, 0));
  console.log(JSON.stringify({ words: found, compound, missing, sample: Object.keys(out).slice(0, 12).map((k) => k + " " + out[k]), compoundSample: compoundList, missingSample: missingList }, null, 1));
}
main();
