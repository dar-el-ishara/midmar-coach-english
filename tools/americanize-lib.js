/* تحويل بريطاني → أمريكي لأي نص. مستخدم في البناء (curriculum/glossary/exittests) وفي السكربت المستقل. */
const MAP = {
  centre: "center", centres: "centers", licence: "license", licences: "licenses",
  metre: "meter", metres: "meters", kilometre: "kilometer", kilometres: "kilometers",
  defence: "defense", defences: "defenses", practise: "practice", practises: "practices",
  practising: "practicing", practised: "practiced",
  organise: "organize", organises: "organizes", organised: "organized", organising: "organizing",
  analyse: "analyze", analyses: "analyzes", analysed: "analyzed", analysing: "analyzing",
  favourite: "favorite", favourites: "favorites", colour: "color", colours: "colors",
  behaviour: "behavior", behaviours: "behaviors", programme: "program", programmes: "programs",
  travelling: "traveling", travelled: "traveled", realise: "realize", realised: "realized",
  recognise: "recognize", recognised: "recognized", summarise: "summarize", summarised: "summarized",
  apologise: "apologize", apologised: "apologized", criticise: "criticize", criticised: "criticized",
  specialised: "specialized", specialise: "specialize", grey: "gray", theatre: "theater",
  catalogue: "catalog", whilst: "while", towards: "toward", judgement: "judgment",
  cheque: "check", tyre: "tire", aluminium: "aluminum", labour: "labor",
  neighbour: "neighbor", neighbours: "neighbors", honour: "honor", favour: "favor",
  rumour: "rumor", sceptical: "skeptical", cosy: "cozy", fiber: "fiber"
};
delete MAP.fiber;
const KEYS = Object.keys(MAP);
function toAmerican(text) {
  if (typeof text !== "string") return text;
  let out = text;
  KEYS.forEach((uk) => {
    const us = MAP[uk];
    out = out.replace(new RegExp("\\b" + uk + "\\b", "gi"), (m) =>
      (m[0] === m[0].toUpperCase() && m[0] !== m[0].toLowerCase()) ? us[0].toUpperCase() + us.slice(1) : us);
  });
  return out;
}
module.exports = { toAmerican, MAP };
