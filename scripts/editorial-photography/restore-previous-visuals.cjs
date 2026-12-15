// Historical release contracts still test their original full hashes. Only the
// explicitly authorised photography fields are restored for those old assertions.
// photography.test.cjs independently checks every active visual and all nonvisual fields.
const previous = require("./previous-visuals.json");
module.exports = (entry) => {
  const p = structuredClone(entry);
  for (const [locale, content] of Object.entries(p.content))
    if (content) {
      const old = previous[p.id]?.[locale];
      if (!old)
        throw new Error(
          "Missing historical visual baseline: " + p.id + "/" + locale,
        );
      delete content.imageCredit;
      Object.assign(content, old);
    }
  return p;
};
