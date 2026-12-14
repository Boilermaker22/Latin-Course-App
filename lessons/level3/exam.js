COURSE.exam = {
title: "Level 3 Exam: <i>Perfectio</i>",
intro: `**How it works.** This is the final exam of the course. Do it **without looking anything up**, in three or four sittings of about 30 minutes. Write your translations out in full. Then open each answer and mark yourself **✓** (right in substance: every clause understood, nothing left out) or **✗**. Your score is weighted by section: **pass = 80%**.

For detailed grading, especially of Section D, paste your answers into your chat with Claude and say **\"grade my Level 3 exam\"**.

| Section | Weight |
|---|---|
| A. Grammar: the constructions | 25% |
| B. Studied texts | 25% |
| C. Unseen translation | 30% |
| D. Commentary | 20% |`,
sections: [
{
  name: "A. Grammar: the constructions",
  weight: 25,
  intro: "Translate each sentence **and** name the construction in bold or the one asked for. Both parts must be right.",
  items: [
    { q: "*Benedicamus Domino.* Name the use of the subjunctive.", a: "\"Let us bless the Lord.\" Hortatory subjunctive." },
    { q: "*Fiat voluntas tua.* Name the use of the subjunctive.", a: "\"Thy will be done.\" Jussive (or optative) subjunctive." },
    { q: "*Vigilate et orate, ut non intretis in tentationem.* Name the clause.", a: "\"Watch and pray, that you may not enter into temptation.\" Purpose clause (*ut non*, sometimes *ne*)." },
    { q: "*Sic Deus dilexit mundum, ut Filium suum unigenitum daret.* Name the clause.", a: "\"God so loved the world that he gave his only-begotten Son.\" Result clause (*sic... ut*)." },
    { q: "*Cum invocarem, exaudivit me Deus.* Name the clause, and the tense of *invocarem*.", a: "\"When I called, God heard me.\" *Cum* (circumstantial) clause; imperfect subjunctive." },
    { q: "*Nescimus quid faciamus.* Name the clause.", a: "\"We do not know what we should do / are to do.\" Indirect (deliberative) question." },
    { q: "*Credimus Christum resurrexisse.* Name the construction and the form *resurrexisse*.", a: "\"We believe that Christ has risen.\" Indirect statement (acc. + infinitive); perfect active infinitive." },
    { q: "*Elevatis oculis in caelum, gratias egit.* Name the construction.", a: "\"Having raised his eyes to heaven, he gave thanks\" (lit. \"his eyes having been raised\"). Ablative absolute." },
    { q: "*Si diligitis me, mandata mea servate.* Name the type of condition.", a: "\"If you love me, keep my commandments.\" A simple (open) condition: present indicative + imperative." },
    { q: "*Si fuisses hic, frater meus non fuisset mortuus.* Name the type of condition.", a: "\"If you had been here, my brother would not have died.\" Past unreal (contrary-to-fact) condition: pluperfect subjunctives." },
    { q: "*Deus nobis laudandus est.* Name the construction and the case of *nobis*.", a: "\"God must be praised by us\" / \"We must praise God.\" Passive periphrastic (gerundive + *esse*); dative of agent." },
    { q: "*Venit ad orandum.* Name the form *orandum*, and give another way to say the same thing with the supine.", a: "\"He came to pray.\" Gerund (acc. with *ad*, purpose). Supine: *Venit oratum.*" },
    { q: "*Te decet hymnus, Deus.* Name the verb type.", a: "\"A hymn befits you, O God.\" Impersonal verb (*decet* + acc.)." },
    { q: "*Unde et memores... tam beatae passionis.* Name the case and use of *passionis*.", a: "\"Therefore, mindful... of so blessed a Passion.\" Genitive (objective) with the adjective *memor*." },
    { q: "*Scio quod Redemptor meus vivit.* Name the construction, and rewrite it in classical style.", a: "\"I know that my Redeemer lives.\" *quod* + indicative for indirect statement (Church Latin). Classical: *Scio Redemptorem meum vivere.*" }
  ]
},
{
  name: "B. Studied texts",
  weight: 25,
  intro: "Translate the passage you studied, then answer the question. An item counts as right only if the translation is complete **and** the answer is correct.",
  items: [
    { q: "**Roman Canon.** Translate: *Unde et memores, Domine, nos servi tui, sed et plebs tua sancta, eiusdem Christi, Filii tui, Domini nostri, tam beatae passionis, necnon et ab inferis resurrectionis, sed et in caelos gloriosae ascensionis: offerimus praeclarae maiestati tuae de tuis donis ac datis hostiam puram, hostiam sanctam, hostiam immaculatam.* What is the main verb?", a: "\"Therefore, O Lord, we your servants and your holy people, mindful of the blessed Passion of the same Christ, your Son, our Lord, and of his Resurrection from the dead and his glorious Ascension into heaven, offer to your glorious majesty, from the gifts you have given us, a pure victim, a holy victim, a spotless victim.\" Main verb: *offerimus*." },
    { q: "**Roman Canon.** Translate: *Qui, pridie quam pateretur, accepit panem in sanctas ac venerabiles manus suas, et elevatis oculis in caelum ad te Deum Patrem suum omnipotentem, tibi gratias agens benedixit, fregit, deditque discipulis suis.* Name two participial constructions in it.", a: "\"Who, on the day before he was to suffer, took bread in his holy and venerable hands, and raising his eyes to heaven, to you, God, his almighty Father, giving you thanks, he blessed it, broke it, and gave it to his disciples.\" *elevatis oculis* (ablative absolute); *gratias agens* (present participle)." },
    { q: "**Sequence.** Translate: *Dies irae, dies illa, solvet saeclum in favilla, teste David cum Sibylla.* Name the construction in *teste David*.", a: "\"Day of wrath, that day, will dissolve the world in ashes, as David bears witness with the Sibyl.\" Ablative absolute (noun + noun: \"David being witness\")." },
    { q: "**Sequence.** Translate: *Veni, Sancte Spiritus, et emitte caelitus lucis tuae radium.* What meter and rhyme does the *Veni Sancte Spiritus* use?", a: "\"Come, Holy Spirit, and send from heaven the ray of your light.\" Three-line stanzas of 7 syllables, falling (trochaic) rhythm, rhyming aab (*-tus, -tus, -um*), each stanza ending on the same rhyme *-ium/-um*." },
    { q: "**Hymn.** Translate: *Tantum ergo Sacramentum veneremur cernui: et antiquum documentum novo cedat ritui: praestet fides supplementum sensuum defectui.* Name the subjunctives and their uses.", a: "\"So great a Sacrament, then, let us venerate with bowed heads; and let the ancient law give way to the new rite; let faith supply what the senses lack.\" *veneremur* (hortatory), *cedat, praestet* (jussive)." },
    { q: "**Te Deum.** Translate: *Tu, devicto mortis aculeo, aperuisti credentibus regna caelorum. Tu ad dexteram Dei sedes, in gloria Patris. Iudex crederis esse venturus.*", a: "\"You, having overcome the sting of death, opened the kingdom of heaven to believers. You sit at the right hand of God, in the glory of the Father. We believe that you will come as Judge\" (lit. \"you are believed to be about to come as Judge\")." },
    { q: "**Exsultet.** Translate: *O certe necessarium Adae peccatum, quod Christi morte deletum est! O felix culpa, quae talem ac tantum meruit habere Redemptorem!* Explain the paradox.", a: "\"O truly necessary sin of Adam, which was blotted out by the death of Christ! O happy fault, which merited so great and so glorious a Redeemer!\" Sin is called \"happy\" because God answered it with a greater good, the Redeemer." },
    { q: "**Compline.** Translate: *Nunc dimittis servum tuum, Domine, secundum verbum tuum in pace: quia viderunt oculi mei salutare tuum.* Who first spoke these words, and when?", a: "\"Now, Lord, you let your servant go in peace, according to your word: for my eyes have seen your salvation.\" Simeon, when he took the infant Jesus in his arms at the Presentation in the Temple (Luke 2:29–30)." }
  ]
},
{
  name: "C. Unseen translation",
  weight: 30,
  intro: "You have not studied these passages. Use the glosses given, and a dictionary for any other word you do not know. Each item counts as right if the translation is accurate and complete in substance (a slip in one word is allowed; a misunderstood clause is not).",
  items: [
    { q: "**John 21:15.** *Cum ergo prandissent, dicit Simoni Petro Iesus: Simon Ioannis, diligis me plus his? Dicit ei: Etiam, Domine, tu scis quia amo te. Dicit ei: Pasce agnos meos.* (*prandeo* = eat breakfast; *plus his* = more than these; *etiam* = yes; *pasco* = feed; *agnus* = lamb)", a: "\"So when they had eaten breakfast, Jesus says to Simon Peter: Simon, son of John, do you love me more than these? He says to him: Yes, Lord, you know that I love you. He says to him: Feed my lambs.\"" },
    { q: "**John 21:16.** *Dicit ei iterum: Simon Ioannis, diligis me? Ait illi: Etiam, Domine, tu scis quia amo te. Dicit ei: Pasce agnos meos.* (*iterum* = again) Name the construction after *tu scis*.", a: "\"He says to him again: Simon, son of John, do you love me? He says to him: Yes, Lord, you know that I love you. He says to him: Feed my lambs.\" *quia* + indicative = \"that\" (Church Latin indirect statement)." },
    { q: "**John 21:17.** *Dicit ei tertio: Simon Ioannis, amas me? Contristatus est Petrus, quia dixit ei tertio: Amas me? et dixit ei: Domine, tu omnia nosti: tu scis quia amo te. Dixit ei: Pasce oves meas.* (*tertio* = the third time; *contristor* = be saddened; *nosti* = *novisti*, you know; *ovis* = sheep) What does *quia* mean each time?", a: "\"He says to him the third time: Simon, son of John, do you love me? Peter was grieved because he had said to him the third time, Do you love me? And he said to him: Lord, you know all things: you know that I love you. He said to him: Feed my sheep.\" The first *quia* = because; the second = that." },
    { q: "**A Collect** (Easter Vigil). *Deus, qui hanc sacratissimam noctem gloria dominicae resurrectionis illustras, excita in Ecclesia tua adoptionis spiritum, ut, corpore et mente renovati, puram tibi exhibeamus servitutem.* (*sacratissimus* = most sacred; *dominicus* = of the Lord; *excito* = stir up; *adoptio* = adoption; *renovo* = renew; *exhibeo* = render; *servitus* = service) Name the clause after *ut*.", a: "\"O God, who light up this most holy night with the glory of the Lord's Resurrection, awaken in your Church the spirit of adoption, so that, made new in body and mind, we may offer you pure service.\" Purpose clause (*ut* + present subjunctive)." },
    { q: "**A Church document** (Second Vatican Council, *Sacrosanctum Concilium* 10). *Attamen Liturgia est culmen ad quod actio Ecclesiae tendit et simul fons unde omnis eius virtus emanat.* (*attamen* = nevertheless; *culmen* = summit; *tendo* = strive; *simul* = at the same time; *fons* = fount; *emano* = flow out)", a: "\"Yet the Liturgy is the high point toward which the Church's action strives, and at the same time the source from which all her strength flows.\"" },
    { q: "**St. Augustine** (*Confessions* 10.27). *Sero te amavi, pulchritudo tam antiqua et tam nova, sero te amavi! Et ecce intus eras et ego foris, et ibi te quaerebam.* (*sero* = late; *pulchritudo* = beauty; *intus* = within; *foris* = outside)", a: "\"Late have I loved you, Beauty so ancient and so new, late have I loved you! And behold, you were within, and I outside, and there I sought you.\"" }
  ]
},
{
  name: "D. Commentary",
  weight: 20,
  intro: "Write a short commentary (about 200–300 words) for each prompt. Mark yourself ✓ only if your answer meets **every** point of the rubric; then ask Claude to grade it for a second opinion.",
  items: [
    { q: "**Grammar and meaning in a prayer.** Take the *Tantum ergo* (first stanza) **or** the *Unde et memores*. (1) Translate it. (2) Identify at least **four** grammatical constructions (with the Latin words), explaining what each does. (3) Explain how the grammar serves the meaning: for example, what the subjunctives or the genitives tell us about the prayer's purpose.", a: "**Rubric.** ✓ requires: (a) a complete, accurate translation; (b) four correctly named and located constructions (e.g. *Tantum ergo*: hortatory *veneremur*, jussives *cedat, praestet*, dative with *cedo* (*ritui*), dative *defectui*, genitive *sensuum*, poetic word order; *Unde et memores*: *memores* + objective genitives, ablative of separation *ab inferis*, dative *maiestati*, main verb *offerimus* held back, triple *hostiam*); (c) at least one clear observation linking grammar and meaning (e.g. the subjunctives make the hymn a communal act of adoration and faith; the genitives after *memores* make the Passion, Resurrection and Ascension the content of the memorial in which the offering is made)." },
    { q: "**Liturgy and language.** Compare a text as it stands in the **Ordinary Form** and the **Extraordinary Form** (e.g. the Requiem Mass and the *Dies Irae*; the *Libera nos*; the Compline psalms; the words of consecration). (1) Quote the Latin you are discussing. (2) Describe the differences accurately. (3) Comment on what each form emphasizes, without dismissing either.", a: "**Rubric.** ✓ requires: (a) accurately quoted Latin (no invented wording; if unsure, say so); (b) at least two accurate differences (e.g. the *Dies Irae* is the Sequence of the EF Requiem but not used at Mass in the OF; the OF *Libera nos* adds *exspectantes beatam spem et adventum Salvatoris nostri Iesu Christi* and drops the saints' names of the 1962 text; the OF consecration of the chalice places *Mysterium fidei* after the words, as an acclamation); (c) a balanced comment on emphasis (e.g. judgment and intercession for the dead vs. Christian hope; the Mystery of Faith within the words vs. as the people's acclamation)." },
    { q: "**Your Latin.** Choose one Latin text from this course that you now pray or hear regularly. (1) Quote at least four lines of it from memory. (2) Translate them. (3) Explain one word or phrase whose meaning you now understand more deeply because of the Latin (its grammar, its Biblical source, or its history).", a: "**Rubric.** ✓ requires: (a) four lines quoted correctly from memory (check against the lesson); (b) an accurate translation; (c) a specific, correct observation about one word or phrase (e.g. *cernui* = bowing face-down; *quod Christi morte deletum est*; *Requiem* from 4 Esdras; *Magnificat* and \"magnify\"; *consubstantialem*; *in idipsum*)." }
  ]
}
],
pass: "**Laus Deo!** You have completed the course: *Initium, Profectus, Perfectio*. You can now read the Mass, the Office, the hymns and the Church's documents in her own language. Keep it alive by praying in Latin every day: the Collect of the day, a psalm at Compline, the *Magnificat* at Vespers. *Ad maiorem Dei gloriam.*"
};
