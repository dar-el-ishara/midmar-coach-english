/* قراءة وكتابة js/data/glossary.js مع الحفاظ على سطر الـaliases اللي بعده.
   الملف شكله: تعليق + window.GLOSSARY = [...]; + window.GLOSSARY_ALIASES = {...}; */
const fs = require("fs"), path = require("path");
const FILE = path.join(__dirname, "..", "..", "js", "data", "glossary.js");

function read() {
  const raw = fs.readFileSync(FILE, "utf8");
  const start = raw.indexOf("[");
  const end = raw.lastIndexOf("];");
  if (start < 0 || end < 0) throw new Error("شكل glossary.js غير متوقع");
  return {
    header: raw.slice(0, start),
    data: JSON.parse(raw.slice(start, end + 1)),
    aliases: (function () {
      const m = raw.match(/window\.GLOSSARY_ALIASES\s*=\s*(\{[^}]*\})/);
      try { return m ? JSON.parse(m[1]) : {}; } catch (e) { return {}; }
    })()
  };
}

function write(header, data, aliases) {
  const out = header + JSON.stringify(data) + ";\n" +
    (aliases && Object.keys(aliases).length ? "window.GLOSSARY_ALIASES = " + JSON.stringify(aliases) + ";\n" : "");
  fs.writeFileSync(FILE, out);
}

module.exports = { read, write, FILE };
