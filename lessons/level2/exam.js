COURSE.exam = {
title: "Level 2 Exam: <i>Profectus</i>",
intro: `**How it works.** Do the whole exam on paper or in the answer boxes **without looking anything up**, ideally in two or three sittings of about 30 minutes. Then open each answer and mark yourself **✓** (fully right) or **✗** (any mistake). Your score is weighted by section: **pass = 80%**.

For detailed grading and a remedial drill set, paste your answers into your chat with Claude and say **\"grade my Level 2 exam\"**.

| Section | Weight |
|---|---|
| A. Forms | 25% |
| B. Parsing | 20% |
| C. Translation | 25% |
| D. The Order of Mass | 15% |
| E. Propers | 15% |`,
sections: [
{
  name: "A. Forms",
  weight: 25,
  intro: "Give the forms asked for. An item counts as right only if **every** form is correct.",
  items: [
    { q: "Decline *rex, regis, m.* (king) in the singular and plural.", a: "Sg.: *rex, regis, regi, regem, rege*. Pl.: *reges, regum, regibus, reges, regibus*." },
    { q: "Decline *nomen, nominis, n.* in the singular and plural.", a: "Sg.: *nomen, nominis, nomini, nomen, nomine*. Pl.: *nomina, nominum, nominibus, nomina, nominibus*." },
    { q: "Decline *omnipotens* (m./f.) in the singular.", a: "*omnipotens, omnipotentis, omnipotenti, omnipotentem, omnipotenti (-e)*" },
    { q: "Decline *spiritus* (4th) and *dies* (5th) in the singular.", a: "*spiritus, spiritus, spiritui, spiritum, spiritu*; *dies, diei, diei, diem, die*" },
    { q: "Decline *hic, haec, hoc* in the singular (all genders).", a: "*hic, huius, huic, hunc, hoc*; *haec, huius, huic, hanc, hac*; *hoc, huius, huic, hoc, hoc*" },
    { q: "Give the present active of *dico* and of *venio*.", a: "*dico, dicis, dicit, dicimus, dicitis, dicunt*; *venio, venis, venit, venimus, venitis, veniunt*" },
    { q: "Give the perfect active of *facio* and the perfect passive of *facio* (masc.).", a: "*feci, fecisti, fecit, fecimus, fecistis, fecerunt*; *factus sum, factus es, factus est, facti sumus, facti estis, facti sunt*" },
    { q: "Give the present passive of *laudo* and the future passive of *rego*.", a: "*laudor, laudaris, laudatur, laudamur, laudamini, laudantur*; *regar, regeris, regetur, regemur, regemini, regentur*" },
    { q: "Give the present of *possum*, *volo* and *eo*.", a: "*possum, potes, potest, possumus, potestis, possunt*; *volo, vis, vult, volumus, vultis, volunt*; *eo, is, it, imus, itis, eunt*" },
    { q: "Give the comparative and superlative of *sanctus, bonus, magnus, pulcher*.", a: "*sanctior, sanctissimus*; *melior, optimus*; *maior, maximus*; *pulchrior, pulcherrimus*" },
    { q: "Give the present participle (nom., gen.) and future active participle of *venio*.", a: "*veniens, venientis*; *venturus*" },
    { q: "Give the present and the perfect of the deponent *loquor* (masc.).", a: "*loquor, loqueris, loquitur, loquimur, loquimini, loquuntur*; *locutus sum, locutus es, locutus est, locuti sumus, locuti estis, locuti sunt*" },
    { q: "Give the imperfect passive of *audio* and the pluperfect passive of *mitto* (masc.).", a: "*audiebar, audiebaris, audiebatur, audiebamur, audiebamini, audiebantur*; *missus eram, missus eras, missus erat, missi eramus, missi eratis, missi erant*" }
  ]
},
{
  name: "B. Parsing",
  weight: 20,
  intro: "Twenty-one words from the **Gloria** and the **Credo**. For each: part of speech, form (case/number/gender, or person/number/tense/voice), dictionary headword, and meaning in context. Three words per item.",
  items: [
    { q: "From the Gloria: (a) *hominibus* (b) *voluntatis* (c) *laudamus*", a: "(a) noun, dat. pl. of *homo*: \"to people\" (b) noun, gen. sg. of *voluntas*: \"of good will\" (c) verb, 1st pl. present active of *laudo*: \"we praise\"" },
    { q: "From the Gloria: (a) *agimus* (b) *omnipotens* (c) *tollis*", a: "(a) verb, 1st pl. present active of *ago* (3rd conj.): \"we give (thanks)\" (b) adj., voc. sg. (3rd decl.): \"almighty\" (c) verb, 2nd sg. present active of *tollo*: \"you take away\"" },
    { q: "From the Gloria: (a) *suscipe* (b) *sedes* (c) *Altissimus*", a: "(a) verb, sg. imperative of *suscipio* (3rd -io): \"receive\" (b) verb, 2nd sg. present of *sedeo*: \"you are seated\" (c) adj., superlative of *altus*, nom. (voc.) sg.: \"the Most High\"" },
    { q: "From the Credo: (a) *visibilium* (b) *genitum* (c) *consubstantialem*", a: "(a) adj., gen. pl. of *visibilis* (i-stem): \"of (things) visible\" (b) PPP of *gigno*, masc. acc. sg.: \"begotten\" (c) adj., masc. acc. sg. (3rd decl.): \"consubstantial\"" },
    { q: "From the Credo: (a) *quem* (b) *facta sunt* (c) *descendit*", a: "(a) relative pronoun, masc. acc. sg. (*per quem*): \"whom\" (b) verb, 3rd pl. perfect passive of *facio*, neut. pl. (agreeing with *omnia*): \"were made\" (c) verb, 3rd sg. perfect active of *descendo*: \"he came down\"" },
    { q: "From the Credo: (a) *passus est* (b) *tertia* (c) *venturus*", a: "(a) verb, 3rd sg. perfect of the deponent *patior*: \"he suffered\" (b) ordinal adj., fem. abl. sg. agreeing with *die*: \"third\" (c) future active participle of *venio*, masc. nom. sg.: \"about to come\"" },
    { q: "From the Credo: (a) *adoratur* (b) *locutus est* (c) *Confiteor*", a: "(a) verb, 3rd sg. present passive of *adoro*: \"he is adored\" (b) verb, 3rd sg. perfect of the deponent *loquor*: \"he spoke\" (c) verb, 1st sg. present of the deponent *confiteor*: \"I confess\"" }
  ]
},
{
  name: "C. Translation",
  weight: 25,
  intro: "**Part 1** is an unseen passage from the Vulgate: translate it into natural English. Helps are given for words outside the course. **Part 2**: translate into Latin.",
  items: [
    { q: "**Unseen (Luke 2:8–9):** *Et pastores erant in regione eadem vigilantes, et custodientes vigilias noctis super gregem suum. Et ecce angelus Domini stetit iuxta illos, et claritas Dei circumfulsit illos, et timuerunt timore magno.* (*timor, timoris* = fear; *regio* = region; *vigilo* = keep watch; *custodio* = guard; *vigilia* = watch; *grex, gregis* = flock; *sto, steti* = stand; *iuxta* + acc. = beside; *claritas* = brightness; *circumfulgeo, circumfulsi* = shine around)", a: "\"And there were shepherds in the same region, keeping watch and guarding the watches of the night over their flock. And behold, an angel of the Lord stood beside them, and the brightness of God shone around them, and they feared with a great fear.\" (Natural: \"...and they were terribly afraid.\")" },
    { q: "**Unseen (Luke 2:10–11):** *Et dixit illis angelus: Nolite timere: ecce enim evangelizo vobis gaudium magnum, quod erit omni populo: quia natus est vobis hodie Salvator, qui est Christus Dominus, in civitate David.* (*evangelizo* = announce good news; *civitas* = city)", a: "\"And the angel said to them: Do not be afraid; for behold, I bring you good news of great joy, which will be for all the people: for today a Savior has been born for you, who is Christ the Lord, in the city of David.\"" },
    { q: "**Part 2:** (a) The Word was made flesh. (b) He was crucified for us.", a: "(a) *Verbum caro factum est.* (b) *Crucifixus est pro nobis.*" },
    { q: "**Part 2:** (a) Lord, hear my voice. (b) Who will stand?", a: "(a) *Domine, exaudi vocem meam.* (b) *Quis sustinebit?*" },
    { q: "**Part 2:** Grant us, we pray, almighty God, through Christ our Lord.", a: "*Da (Concede) nobis, quaesumus, omnipotens Deus, per Christum Dominum nostrum.*" }
  ]
},
{
  name: "D. The Order of Mass",
  weight: 15,
  intro: "For items 1–2: translate each text and say **where in the Mass** it comes. For item 3: name **three differences** between the OF and EF.",
  items: [
    { q: "(a) *Orate, fratres: ut meum ac vestrum sacrificium acceptabile fiat apud Deum Patrem omnipotentem.* (b) *Domine, non sum dignus, ut intres sub tectum meum.* (c) *Hoc facite in meam commemorationem.* (d) *Ite, missa est.* (e) *Confiteor Deo omnipotenti et vobis, fratres.*", a: "(a) \"Pray, brethren, that my sacrifice and yours may be acceptable to God, the almighty Father.\" Before the Prayer over the Offerings. (b) \"Lord, I am not worthy that you should enter under my roof.\" Before Communion, after *Ecce Agnus Dei*. (c) \"Do this in memory of me.\" At the consecration. (d) \"Go, the Mass is ended (go forth).\" The dismissal. (e) \"I confess to almighty God and to you, brothers and sisters.\" The Penitential Act." },
    { q: "(a) *Et incarnatus est de Spiritu Sancto ex Maria Virgine.* (b) *Per ipsum, et cum ipso, et in ipso.* (c) *Per Dominum nostrum Iesum Christum, Filium tuum.* (d) *Agnus Dei, qui tollis peccata mundi, dona nobis pacem.* (e) *Benedictus es, Domine, Deus universi.*", a: "(a) \"And by the Holy Spirit he was incarnate of the Virgin Mary.\" The Creed (bow). (b) \"Through him, and with him, and in him.\" The doxology ending the Eucharistic Prayer. (c) \"Through our Lord Jesus Christ, your Son.\" The conclusion of the Collect. (d) \"Lamb of God, you take away the sins of the world, grant us peace.\" At the fraction, before Communion. (e) \"Blessed are you, Lord God of all creation.\" The Preparation of the Gifts (OF)." },
    { q: "Name **three differences** between the OF (2002) and EF (1962) Order of Mass.", a: "Any three, e.g.: the EF has the **prayers at the foot of the altar** (*Introibo ad altare Dei*, Ps 42); the EF **Confiteor** is longer and said twice; the EF offertory prayers (*Suscipe, sancte Pater*) differ from the OF (*Benedictus es, Domine*); the EF has only the **Roman Canon**, said silently; in the EF *mysterium fidei* is inside the words over the chalice; the EF has no Universal Prayer; in the EF the blessing comes after *Ite, missa est*; the EF ends with the **Last Gospel** (John 1:1–14)." }
  ]
},
{
  name: "E. Propers",
  weight: 15,
  intro: "Two unseen chants from the *Graduale Romanum*. Translate each into natural English and answer the questions.",
  items: [
    { q: "**Introit, the Ascension:** *Viri Galilaei, quid admiramini aspicientes in caelum? alleluia: quemadmodum vidistis eum ascendentem in caelum, ita veniet, alleluia, alleluia, alleluia.* (Acts 1:11) (*Galilaeus* = of Galilee; *admiror* = wonder (deponent); *aspicio* = look; *quemadmodum... ita* = just as... so)", a: "\"Men of Galilee, why do you wonder, looking up to heaven? Alleluia. Just as you have seen him going up into heaven, so will he come, alleluia, alleluia, alleluia.\"" },
    { q: "In the Ascension Introit, parse (a) *quid* (b) *admiramini* (c) *aspicientes* (d) *ascendentem* (e) *veniet*.", a: "(a) interrogative: \"why?\" (b) 2nd pl. present of the deponent *admiror* (c) present participle of *aspicio*, nom. pl. (d) present participle of *ascendo*, masc. acc. sg., agreeing with *eum* (e) 3rd sg. future of *venio*" },
    { q: "**Communion, the Epiphany:** *Vidimus stellam eius in Oriente, et venimus cum muneribus adorare Dominum.* (Matthew 2:2) (*Oriens* = the East; *munus, muneris* = gift) Translate, then give the headword and tense of *vidimus* and *venimus*.", a: "\"We have seen his star in the East, and have come with gifts to adore the Lord.\" *Vidimus*: from *video*, perfect. *Venimus*: from *venio*, perfect here (the present looks the same; context shows it's past)." }
  ]
}
]
};
