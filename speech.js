/* Shared by the app (browser) and tools/build-model-audio.js (Node).
   - speechItems(unit): the lines and words you can practice aloud, with stable keys.
   - latinForTTS(text): respells Church Latin so an ITALIAN voice reads it with Ecclesiastical pronunciation. */
(function (g) {
  "use strict";
  const stripMd = s => String(s).replace(/\*\*|\*/g, "").trim();

  // Level 1 keys stay "u3-p1" (so saved models keep working); later levels get "L2u3-p1".
  const keyPrefix = u => ((u.level || 1) > 1 ? `L${u.level}` : "") + `u${u.unit}`;
  // Audio file for a unit's basic Windows-voice models.
  const audioFile = (level, unit) => `audio/${(level || 1) > 1 ? `L${level}-` : ""}unit${String(unit).padStart(2, "0")}.js`;

  function speechItems(u) {
    const items = [], P = keyPrefix(u), level = u.level || 1;
    if (u.spotlight && u.spotlight.latin) {
      let i = 0;
      u.spotlight.latin.split("\n").forEach(line => {
        // drop [bracketed notes] and a leading *italic label* such as *EF:* or *Introductory Rites*
        const l = line.replace(/\[[^\]]*\]/g, " ").replace(/^\s*\*[^*]+\*\s*/, "");
        l.split("·").forEach(part => {
          let t = part.replace(/(^|\s)[VR]\.\s/g, " ");
          t = stripMd(t).replace(/\s+/g, " ").trim();
          if (!/[a-zà-ÿæœǽ]/i.test(t)) return;
          items.push({ key: `${P}-p${++i}`, unit: u.unit, level, kind: "line", text: t });
        });
      });
    }
    (u.vocab || []).forEach((v, idx) => {
      let t = String(v[0]).replace(/\([^)]*\)/g, "").replace(/\+.*$/, "").replace(/,\s*[mfn]\.\s*$/, "")
        .replace(/\s*\/\s*/g, ", ").replace(/\sN\.$/, "");
      t = stripMd(t).replace(/[,\s]+$/, "").trim();
      items.push({ key: `${P}-w${idx + 1}`, unit: u.unit, level, kind: "word", text: t, say: v[1], meaning: v[2] });
    });
    return items;
  }

  function latinForTTS(s) {
    return String(s)
      .replace(/[VR]\.\s/g, "")
      .replace(/[ǽæ]/g, "è").replace(/[ǼÆ]/g, "È").replace(/œ/g, "e").replace(/Œ/g, "E")
      .replace(/aé/g, "é").replace(/Aé/g, "É").replace(/oé/g, "é").replace(/oe/g, "e").replace(/Oe/g, "E")
      .replace(/ae/g, "e").replace(/Ae/g, "E").replace(/AE/g, "E")
      .replace(/\bmihi\b/gi, m => m[0] === "M" ? "Michi" : "michi").replace(/\bnihil\b/gi, m => m[0] === "N" ? "Nichil" : "nichil")
      .replace(/([^stxSTX])ti(?=[aeiouàèéìíòóùú])/g, "$1zi")
      .replace(/xc(?=[eiéíè])/g, "xsc")
      .replace(/j/g, "i").replace(/J/g, "I").replace(/y/g, "i").replace(/Y/g, "I")
      .replace(/ph/g, "f").replace(/Ph/g, "F").replace(/th/g, "t").replace(/Th/g, "T")
      .replace(/\*\*|\*/g, "");
  }

  g.speechItems = speechItems;
  g.keyPrefix = keyPrefix;
  g.audioFile = audioFile;
  g.latinForTTS = latinForTTS;
})(typeof window !== "undefined" ? window : globalThis);
