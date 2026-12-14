COURSE.exam = {
title: "Level 1 Exam: <i>Tirocinium</i>",
intro: `**How it works.** Do the whole exam on paper or in the answer boxes **without looking anything up**, ideally in two sittings of about 30 minutes. Then open each answer and mark yourself **✓** (fully right) or **✗** (any mistake). Your score is weighted by section: **pass = 80%**.

For detailed grading and a remedial drill set, paste your answers into your chat with Claude and say **\"grade my Level 1 exam\"**.

| Section | Weight |
|---|---|
| A. Pronunciation | 10% |
| B. Vocabulary | 15% |
| C. Forms | 25% |
| D. Translation | 25% |
| E. Prayers | 15% |
| F. Unseen text | 10% |`,
sections: [
{
  name: "A. Pronunciation",
  weight: 10,
  intro: "Respell each passage using the course key (AH, EH, EE, AW, OO; capitals for stress), or read it aloud and check yourself against the key. An item counts as right only if **every** sound and stress is correct.",
  items: [
    { q: "*Ave Regína cælórum, ave Dómina Angelórum.*", a: "AH-veh reh-JEE-nah cheh-LAW-room, AH-veh DAW-mee-nah ahn-jeh-LAW-room. (Soft *g* in *Regina* and *Angelorum*; *ae* = eh; soft *c* in *caelorum*.)" },
    { q: "*Grátias ágimus tibi propter magnam glóriam tuam.*", a: "GRAH-tsee-ahs AH-jee-moos TEE-bee PRAWP-tehr MAH-nyahm GLAW-ree-ahm TOO-ahm. (*ti* + vowel = tsee; soft *g* in *agimus*; *gn* = ny.)" },
    { q: "*Suscipe, sancte Pater, omnípotens ætérne Deus, hanc immaculátam hóstiam.*", a: "SOO-shee-peh, SAHNK-teh PAH-tehr, awm-NEE-paw-tehns eh-TEHR-neh DEH-oos, AHNK eem-mah-koo-LAH-tahm AW-stee-ahm. (*sc* before *i* = sh; silent *h*; *ae* = eh; *ti* after *s* = tee.)" },
    { q: "*Excita, quǽsumus, Dómine, poténtiam tuam, et veni.* (an Advent Collect)", a: "EHK-shee-tah, KWEH-soo-moos, DAW-mee-neh, paw-TEHN-tsee-ahm TOO-ahm, eht VEH-nee. (*xc* before *i* = ksh; *ae* = eh; *qu* = kw; *ti* + vowel = tsee.)" }
  ]
},
{
  name: "B. Vocabulary",
  weight: 15,
  intro: "Thirty words in six sets of five. A set is right only if all five are right.",
  items: [
    { q: "**Latin → English:** *gratia, anima, peccatum, saeculum, misericordia*", a: "grace (pl. thanks), soul, sin, age/world, mercy" },
    { q: "**Latin → English:** *regnum, verbum, voluntas, panis, lacrima*", a: "kingdom, word, will, bread, tear" },
    { q: "**Latin → English:** *semper, hodie, sicut, donec, sed*", a: "always, today, as, until, but" },
    { q: "**English → Latin** (dictionary form): *servant, lamb, heaven, handmaid, apostle*", a: "*servus, servi, m.* · *agnus, agni, m.* · *caelum, caeli, n.* · *ancilla, ancillae, f.* · *apostolus, apostoli, m.*" },
    { q: "**English → Latin** (all principal parts): *praise, have, see, give, deliver*", a: "*laudo, laudare, laudavi, laudatum* · *habeo, habere, habui, habitum* · *video, videre, vidi, visum* · *do, dare, dedi, datum* · *libero, liberare, liberavi, liberatum*" },
    { q: "**English → Latin:** *holy, eternal, worthy, our, with (+ abl.)*", a: "*sanctus, -a, -um* · *aeternus, -a, -um* · *dignus, -a, -um* · *noster, nostra, nostrum* · *cum*" }
  ]
},
{
  name: "C. Forms",
  weight: 25,
  intro: "",
  items: [
    { q: "**Decline** ***angelus sanctus*** (holy angel) in all cases, singular and plural.", a: "Sg.: *angelus sanctus, angeli sancti, angelo sancto, angelum sanctum, angelo sancto*; voc. *angele sancte*. Pl.: *angeli sancti, angelorum sanctorum, angelis sanctis, angelos sanctos, angelis sanctis*." },
    { q: "**Decline** ***anima mea*** (my soul) in the singular, and ***donum magnum*** (a great gift) in the plural.", a: "*anima mea, animae meae, animae meae, animam meam, anima mea* · *dona magna, donorum magnorum, donis magnis, dona magna, donis magnis*" },
    { q: "**Conjugate** *sum* in the present, imperfect and future.", a: "*sum, es, est, sumus, estis, sunt* · *eram, eras, erat, eramus, eratis, erant* · *ero, eris, erit, erimus, eritis, erunt*" },
    { q: "**Conjugate** *oro* in the imperfect and *doceo* in the future; give the imperatives of both.", a: "*orabam, orabas, orabat, orabamus, orabatis, orabant* · *docebo, docebis, docebit, docebimus, docebitis, docebunt* · *ora, orate*; *doce, docete*" },
    { q: "**Parse** five words from the prayers: (a) *Patris* (b) *gratia* (in *gratia plena*) (c) *pleni* (d) *erat* (e) *nobis* (in *dona nobis pacem*)", a: "(a) gen. sg. of *pater* (b) abl. sg., \"with grace\" (c) masc. nom. pl., agreeing with *caeli* (d) impf. 3rd sg. of *sum* (e) dat. pl. of *nos*" },
    { q: "**Parse** five more: (a) *Domine* (b) *corda* (c) *Habemus* (d) *saecula* (in *in saecula saeculorum*) (e) *libera*", a: "(a) voc. sg. of *Dominus* (b) neut. acc. pl. of *cor* (c) pres. 1st pl. of *habeo* (d) neut. acc. pl. after *in* (\"unto\") (e) imperative sg. of *libero*" }
  ]
},
{
  name: "D. Translation",
  weight: 25,
  intro: "Eight sentences Latin → English, then five English → Latin.",
  items: [
    { q: "*Angeli in caelo Dominum laudant.*", a: "The angels in heaven praise the Lord." },
    { q: "*Maria, ancilla Domini, gratiam magnam habebat.*", a: "Mary, the handmaid of the Lord, had great grace." },
    { q: "*Apostoli verba vitae aeternae populo annuntiabunt.*", a: "The apostles will announce the words of eternal life to the people." },
    { q: "*Sine peccato non sumus; Domine, miserere nobis.*", a: "We are not without sin; O Lord, have mercy on us." },
    { q: "*Discipuli, nolite timere: Dominus vobiscum est.*", a: "Disciples, do not be afraid: the Lord is with you." },
    { q: "*Per Christum ad Patrem in Spiritu Sancto oramus.* (*Patrem* = Father, acc.; *Spiritu* = Spirit, abl.)", a: "We pray to the Father through Christ in the Holy Spirit." },
    { q: "*Magister bonus pueros in templo docebat.*", a: "The good teacher was teaching the boys in the temple." },
    { q: "*Regnum tuum, Domine, regnum omnium saeculorum est.* (*omnium* = of all)", a: "Your kingdom, O Lord, is the kingdom of all ages." },
    { q: "**English → Latin:** The Church praises Mary, the Mother of God.", a: "*Ecclesia Mariam, Matrem Dei, laudat.* (*Matrem* acc. of *mater*; accept *Mater* with a note that it should be accusative.)" },
    { q: "**English → Latin:** We were singing in the church with the angels.", a: "*In ecclesia cum angelis cantabamus.*" },
    { q: "**English → Latin:** O Lord, save your people and give us peace.", a: "*Domine, salva populum tuum et da (dona) nobis pacem.*" },
    { q: "**English → Latin:** The disciples will see the glory of God.", a: "*Discipuli gloriam Dei videbunt.*" },
    { q: "**English → Latin:** My soul, praise the Lord!", a: "*Anima mea, lauda Dominum!*" }
  ]
},
{
  name: "E. Prayers",
  weight: 15,
  intro: "Fill in the blanks from memory, then explain the grammar of the **bold** word.",
  items: [
    { q: "*In ______ Patris, et ______, et Spíritus ______. Amen.* Explain **Patris**.", a: "*nómine · Fílii · Sancti*. *Patris* = genitive singular of *pater*: \"of the Father\"." },
    { q: "*Ave María, grátia ______, Dóminus ______. ______ tu in muliéribus...* Explain **grátia**.", a: "*plena · tecum · Benedícta*. *Gratia* = ablative singular: \"full **with** grace\"." },
    { q: "*Sanctus, Sanctus, Sanctus Dóminus Deus Sábaoth. ______ sunt caeli et terra ______ tua.* Explain **sunt**.", a: "*Pleni · glória*. *Sunt* = 3rd plural present of *sum*: \"are\". Its subjects are *caeli et terra*." },
    { q: "*Pater noster, qui es in ______, sanctificétur ______ tuum... Panem nostrum ______ da nobis hódie.* Explain **da**.", a: "*cælis · nomen · cotidiánum*. *Da* = imperative singular of *do*: \"give!\"" },
    { q: "*Agnus Dei, qui tollis peccáta ______: ______ nobis pacem.* Explain **peccata**.", a: "*mundi · dona*. *Peccata* = neuter accusative plural of *peccatum*: the object of *tollis*." }
  ]
},
{
  name: "F. Unseen text",
  weight: 10,
  intro: `**Psalm 116 (117)**, Clementine Vulgate. You'll study it properly in Level 2.

> *Laudate Dominum, omnes gentes; laudate eum, omnes populi. Quoniam confirmata est super nos misericordia eius, et veritas Domini manet in aeternum.*

**Glosses:** *omnes gentes* = all (you) nations · *eum* = him · *omnes* = all · *quoniam* = because · *confirmata est* = has been made strong · *super* (+ acc.) = over, upon · *eius* = his · *veritas* = truth`,
  items: [
    { q: "**Translate** the whole psalm.", a: "Praise the Lord, all you nations; praise him, all you peoples. For his mercy has been confirmed (is strong) upon us, and the truth of the Lord remains for ever." },
    { q: "**Parse:** (a) *Laudate* (b) *populi* (c) *manet* (d) *Domini*", a: "(a) imperative plural of *laudo* (b) vocative (nom.) plural of *populus*: \"O peoples\" (c) present 3rd sg. of *maneo*: \"remains\" (d) genitive singular: \"of the Lord\"" },
    { q: "Why is it *in **aeternum*** (accusative) here? And what case is *misericordia*?", a: "*In* + accusative = \"into, unto\": *in aeternum* = \"unto eternity\" = for ever. *Misericordia* is nominative: the subject of *confirmata est*." }
  ]
}
]
};
