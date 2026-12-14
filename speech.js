/* Shared by the app (browser) and tools/build-model-audio.js (Node).
   - speechItems(unit): the lines and words you can practice aloud, with stable keys.
   - latinForTTS(text): respells Church Latin so an ITALIAN voice reads it with Ecclesiastical pronunciation. */
(function (g) {
  "use strict";
  const stripMd = s => String(s).replace(/\*\*|\*/g, "").trim();

  function speechItems(u) {
    const items = [];
    if (u.spotlight && u.spotlight.latin) {
      let i = 0;
      u.spotlight.latin.split("\n").forEach(line => {
        // drop [bracketed notes] and a leading *italic label* such as *EF:* or *Introductory Rites*
        const l = line.replace(/\[[^\]]*\]/g, " ").replace(/^\s*\*[^*]+\*\s*/, "");
        l.split("·").forEach(part => {
          let t = part.replace(/(^|\s)[VR]\.\s/g, " ");
          t = stripMd(t).replace(/\s+/g, " ").trim();
          if (!/[a-zà-ÿæœǽ]/i.test(t)) return;
          items.push({ key: `u${u.unit}-p${++i}`, unit: u.unit, kind: "line", text: t });
        });
      });
    }
    (u.vocab || []).forEach((v, idx) => {
      let t = String(v[0]).replace(/\([^)]*\)/g, "").replace(/\+.*$/, "").replace(/,\s*[mfn]\.\s*$/, "")
        .replace(/\s*\/\s*/g, ", ").replace(/\sN\.$/, "");
      t = stripMd(t).replace(/[,\s]+$/, "").trim();
      items.push({ key: `u${u.unit}-w${idx + 1}`, unit: u.unit, kind: "word", text: t, say: v[1], meaning: v[2] });
    });
    return items;
  }

  function latinForTTS(s) {
    return String(s)
      .replace(/[VR]\.\s/g, "")
      .replace(/[ǽæ]/g, "è").replace(/[ǼÆ]/g, "È").replace(/œ/g, "e").replace(/Œ/g, "E")
      .replace(/ae/g, "e").replace(/Ae/g, "E").replace(/AE/g, "E")
      .replace(/\bmihi\b/gi, m => m[0] === "M" ? "Michi" : "michi").replace(/\bnihil\b/gi, m => m[0] === "N" ? "Nichil" : "nichil")
      .replace(/([^stxSTX])ti(?=[aeiouàèéìíòóùú])/g, "$1zi")
      .replace(/xc(?=[eiéíè])/g, "xsc")
      .replace(/j/g, "i").replace(/J/g, "I").replace(/y/g, "i").replace(/Y/g, "I")
      .replace(/ph/g, "f").replace(/Ph/g, "F").replace(/th/g, "t").replace(/Th/g, "T")
      .replace(/\*\*|\*/g, "");
  }

  g.speechItems = speechItems;
  g.latinForTTS = latinForTTS;
})(typeof window !== "undefined" ? window : globalThis);
