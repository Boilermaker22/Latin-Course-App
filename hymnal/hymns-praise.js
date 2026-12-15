/* Hymnal: praise, Night Prayer and the faithful departed. English: literal translations made for this course. */
const GLORIA_PATRI = [
  ["Glória Patri, et Fílio, et Spirítui Sancto.", "Glory be to the Father, and to the Son, and to the Holy Spirit."],
  ["Sicut erat in princípio, et nunc, et semper,", "As it was in the beginning, is now, and ever shall be,"],
  ["et in saécula saeculórum. Amen.", "world without end. Amen."]];
HYMNS.push(
{ id: "te-deum", cat: "Praise & Thanksgiving", title: "Te Deum laudamus", english: "We praise you, O God",
  when: "End of Matins / the Office of Readings on Sundays and feasts; any solemn thanksgiving (December 31, a papal election, a canonization).",
  author: "Attributed to Nicetas of Remesiana (about 400).", source: "*Breviarium Romanum*; *Liturgia Horarum*.",
  parts: [
    { l: "Praise of the Trinity", t: [
      ["Te Deum laudámus: te Dóminum confitémur.", "We praise you, O God; we acknowledge you as Lord."],
      ["Te aetérnum Patrem omnis terra venerátur.", "All the earth worships you, the eternal Father."],
      ["Tibi omnes Ángeli; tibi caeli et univérsae Potestátes;", "To you all the Angels, to you the heavens and all the Powers,"],
      ["Tibi Chérubim et Séraphim incessábili voce proclámant:", "to you the Cherubim and Seraphim cry out with never-ceasing voice:"],
      ["Sanctus, Sanctus, Sanctus, Dóminus Deus Sábaoth.", "Holy, Holy, Holy, Lord God of hosts."],
      ["Pleni sunt caeli et terra maiestátis glóriae tuae.", "Heaven and earth are full of the majesty of your glory."],
      ["Te gloriósus Apostolórum chorus,", "The glorious choir of the Apostles,"],
      ["te Prophetárum laudábilis númerus,", "the praiseworthy company of the Prophets,"],
      ["te Mártyrum candidátus laudat exércitus.", "the Martyrs' army clad in white praises you."],
      ["Te per orbem terrárum sancta confitétur Ecclésia,", "Throughout the world the holy Church acknowledges you:"],
      ["Patrem imménsae maiestátis;", "the Father of boundless majesty;"],
      ["venerándum tuum verum et únicum Fílium;", "your adorable, true and only Son;"],
      ["Sanctum quoque Paráclitum Spíritum.", "and the Holy Spirit, the Comforter."]] },
    { l: "Christ the King", t: [
      ["Tu Rex glóriae, Christe.", "You are the King of glory, O Christ."],
      ["Tu Patris sempitérnus es Fílius.", "You are the everlasting Son of the Father."],
      ["Tu ad liberándum susceptúrus hóminem, non horruísti Vírginis úterum.", "You, when about to take up man to free him, did not shrink from the Virgin's womb."],
      ["Tu, devícto mortis acúleo, aperuísti credéntibus regna caelórum.", "You, having blunted the sting of death, opened the kingdoms of heaven to believers."],
      ["Tu ad déxteram Dei sedes, in glória Patris.", "You sit at God's right hand, in the glory of the Father."],
      ["Iudex créderis esse ventúrus.", "You are believed to be the Judge who is to come."]] },
    { l: "Prayers", t: [
      ["Te ergo quaésumus, tuis fámulis súbveni, quos pretióso sánguine redemísti.", "We beg you, therefore, come to the aid of your servants, whom you have redeemed with your precious blood."],
      ["Aetérna fac cum sanctis tuis in glória numerári.", "Make them be numbered with your saints in everlasting glory."],
      ["Salvum fac pópulum tuum, Dómine, et bénedic hereditáti tuae.", "Make your people safe, O Lord, and bless your inheritance."],
      ["Et rege eos, et extólle illos usque in aetérnum.", "Rule them, and lift them up for ever."],
      ["Per síngulos dies benedícimus te;", "Each single day we bless you;"],
      ["et laudámus nomen tuum in saéculum, et in saéculum saéculi.", "and we praise your name for ever, and for ever and ever."],
      ["Dignáre, Dómine, die isto sine peccáto nos custodíre.", "Be pleased, Lord, to keep us this day without sin."],
      ["Miserére nostri, Dómine, miserére nostri.", "Have mercy upon us, O Lord, have mercy upon us."],
      ["Fiat misericórdia tua, Dómine, super nos, quemádmodum sperávimus in te.", "Let your mercy, Lord, be upon us, as we have hoped in you."],
      ["In te, Dómine, sperávi: non confúndar in aetérnum.", "In you, Lord, I have hoped: let me never be put to shame."]] }],
  notes: "Traditionally all kneel at *Te ergo quaesumus*. The oldest manuscripts read *munerari* (\"be rewarded\") for *numerari*, and the *Liturgia Horarum* has adopted *munerari*." },

{ id: "magnificat", cat: "Praise & Thanksgiving", title: "Magnificat", english: "My soul magnifies the Lord (the Song of Mary)",
  when: "Every evening at Vespers.", source: "Luke 1:46–55 (Vulgate).",
  parts: [
    { l: "Canticle", t: [
      ["Magníficat ánima mea Dóminum,", "My soul magnifies the Lord,"],
      ["et exsultávit spíritus meus in Deo salutári meo,", "and my spirit has rejoiced in God my Savior,"],
      ["quia respéxit humilitátem ancíllae suae.", "because he has looked upon the lowliness of his handmaid."],
      ["Ecce enim ex hoc beátam me dicent omnes generatiónes,", "For behold, from now on all generations will call me blessed,"],
      ["quia fecit mihi magna qui potens est,", "because he who is mighty has done great things to me,"],
      ["et sanctum nomen eius,", "and holy is his name,"],
      ["et misericórdia eius a progénie in progénies timéntibus eum.", "and his mercy is from generation to generation on those who fear him."],
      ["Fecit poténtiam in bráchio suo,", "He has shown might with his arm;"],
      ["dispérsit supérbos mente cordis sui,", "he has scattered the proud in the thoughts of their heart;"],
      ["depósuit poténtes de sede, et exaltávit húmiles.", "he has put down the mighty from their seat, and lifted up the lowly."],
      ["Esuriéntes implévit bonis, et dívites dimísit inánes.", "The hungry he has filled with good things, and the rich he has sent away empty."],
      ["Suscépit Israel púerum suum, recordátus misericórdiae suae,", "He has taken Israel his servant by the hand, remembering his mercy,"],
      ["sicut locútus est ad patres nostros,", "as he said to our fathers,"],
      ["Abraham et sémini eius in saécula.", "to Abraham and his offspring for ever."]] },
    { l: "Gloria Patri", t: GLORIA_PATRI }],
  notes: "All make the sign of the cross at the first word." },

{ id: "laudate-dominum", cat: "Praise & Thanksgiving", title: "Laudate Dominum, omnes gentes", english: "Praise the Lord, all you nations (Psalm 116)",
  when: "Often sung at the end of Benediction; Vespers.", source: "Psalm 116 (Vulgate; Psalm 117 in Hebrew numbering).",
  parts: [
    { l: "Psalm", t: [
      ["Laudáte Dóminum, omnes gentes:", "Praise the Lord, all you nations;"],
      ["laudáte eum, omnes pópuli.", "praise him, all you peoples."],
      ["Quóniam confirmáta est super nos misericórdia eius:", "For his mercy is confirmed upon us,"],
      ["et véritas Dómini manet in aetérnum.", "and the truth of the Lord remains for ever."]] },
    { l: "Gloria Patri", t: GLORIA_PATRI }] },

{ id: "iesu-dulcis", cat: "Praise & Thanksgiving", title: "Iesu dulcis memoria", english: "Jesus, the very thought of you",
  when: "The Holy Name of Jesus (January 3 in the OF; in the EF the Sunday between January 2 and 5, or January 2 if there is none).",
  author: "Medieval (12th century), long attributed to St. Bernard of Clairvaux.", source: "*Breviarium Romanum*, Holy Name of Jesus (Vespers hymn: stanzas 1–4 and doxology).",
  parts: [
    { l: "1", t: [["Iesu dulcis memória,", "The sweet memory of Jesus"], ["dans vera cordis gáudia:", "gives true joys to the heart;"], ["sed super mel et ómnia", "but sweeter than honey and all things"], ["eius dulcis praeséntia.", "is his sweet presence."]] },
    { l: "2", t: [["Nil cánitur suávius,", "Nothing sweeter is sung,"], ["nil audítur iucúndius,", "nothing more delightful is heard,"], ["nil cogitátur dúlcius,", "nothing sweeter is thought of,"], ["quam Iesus Dei Fílius.", "than Jesus, the Son of God."]] },
    { l: "3", t: [["Iesu, spes paeniténtibus,", "Jesus, hope of the repentant,"], ["quam pius es peténtibus!", "how kind you are to those who ask!"], ["quam bonus te quaeréntibus!", "how good to those who seek you!"], ["sed quid inveniéntibus?", "but what to those who find you?"]] },
    { l: "4", t: [["Nec lingua valet dícere,", "No tongue can tell,"], ["nec líttera exprímere:", "no writing can express it:"], ["expértus potest crédere,", "only one who has known it can believe"], ["quid sit Iesum dilígere.", "what it is to love Jesus."]] },
    { l: "5", t: [["Sis, Iesu, nostrum gáudium,", "Jesus, be our joy,"], ["qui es futúrus praémium:", "you who will be our reward;"], ["sit nostra in te glória,", "may our glory be in you"], ["per cuncta semper saécula. Amen.", "through all ages for ever. Amen."]] }] },

{ id: "christus-vincit", cat: "Praise & Thanksgiving", title: "Christus vincit", english: "Christ conquers",
  when: "The refrain of the *Laudes Regiae*, a festal acclamation sung at papal Masses, coronations and on Christ the King.",
  source: "The *Laudes Regiae* (8th century). The refrain only; the full acclamations name the Pope, the bishop and the saints.",
  parts: [{ l: "Refrain", t: [["Christus vincit! Christus regnat! Christus ímperat!", "Christ conquers! Christ reigns! Christ commands!"]] }] },

{ id: "non-nobis", cat: "Praise & Thanksgiving", title: "Non nobis, Domine", english: "Not to us, O Lord",
  when: "A song of thanksgiving after a victory or a blessing received.", source: "Psalm 113:9 (Vulgate; Psalm 115:1 in Hebrew numbering).",
  parts: [{ l: "Verse", t: [["Non nobis, Dómine, non nobis:", "Not to us, O Lord, not to us,"], ["sed nómini tuo da glóriam.", "but to your name give the glory."]] }] },

{ id: "te-lucis", cat: "Night Prayer & the Faithful Departed", title: "Te lucis ante terminum", english: "Before the ending of the day",
  when: "The hymn of Compline (Night Prayer).", author: "Anonymous, about the 6th century.",
  source: "*Breviarium Romanum* (1962). The *Liturgia Horarum* uses an older wording and a different second stanza.",
  parts: [
    { l: "1", t: [["Te lucis ante términum,", "Before the ending of the light,"], ["rerum Creátor, póscimus,", "Creator of all things, we ask you"], ["ut pro tua cleméntia", "that in your mercy"], ["sis praesul et custódia.", "you be our guard and keeper."]] },
    { l: "2", t: [["Procul recédant sómnia,", "Far off let dreams depart,"], ["et nóctium phantásmata:", "and the phantoms of the night;"], ["hostémque nostrum cómprime,", "hold back our enemy,"], ["ne polluántur córpora.", "so that our bodies be not defiled."]] },
    { l: "3", t: [["Praesta, Pater piíssime,", "Grant this, most loving Father,"], ["Patríque compar Unice,", "and you, the Only-begotten, equal to the Father,"], ["cum Spíritu Paráclito", "with the Spirit, the Comforter,"], ["regnans per omne saéculum. Amen.", "reigning for all ages. Amen."]] }] },

{ id: "nunc-dimittis", cat: "Night Prayer & the Faithful Departed", title: "Nunc dimittis", english: "Now, Lord, you dismiss your servant (the Song of Simeon)",
  when: "Every night at Compline; the Presentation of the Lord (February 2).", source: "Luke 2:29–32 (Vulgate).",
  parts: [
    { l: "Antiphon", t: [["Salva nos, Dómine, vigilántes, custódi nos dormiéntes;", "Save us, Lord, while we are awake; guard us while we sleep,"], ["ut vigilémus cum Christo, et requiescámus in pace.", "that we may keep watch with Christ and rest in peace."]] },
    { l: "Canticle", t: [
      ["Nunc dimíttis servum tuum, Dómine,", "Now, Lord, you dismiss your servant"],
      ["secúndum verbum tuum in pace:", "according to your word, in peace:"],
      ["quia vidérunt óculi mei salutáre tuum,", "for my eyes have seen your salvation,"],
      ["quod parásti ante fáciem ómnium populórum:", "which you have prepared before the face of all peoples:"],
      ["lumen ad revelatiónem géntium,", "a light for revelation to the Gentiles,"],
      ["et glóriam plebis tuae Israel.", "and the glory of your people Israel."]] },
    { l: "Gloria Patri", t: GLORIA_PATRI }],
  notes: "The antiphon is sung before and after the canticle." },

{ id: "dies-irae", cat: "Night Prayer & the Faithful Departed", title: "Dies irae", english: "Day of wrath",
  when: "The Sequence of the EF Requiem Mass and of All Souls' Day; in the OF, a hymn of the Liturgy of the Hours in the last week before Advent.",
  author: "Attributed to Thomas of Celano (13th century).", source: "*Missale Romanum* (1962), *Missa pro defunctis*.",
  parts: [
    { l: "1", t: [["Dies irae, dies illa,", "Day of wrath, that day"], ["solvet saeclum in favílla:", "will dissolve the world in ashes,"], ["teste David cum Sibýlla.", "as David bears witness with the Sibyl."]] },
    { l: "2", t: [["Quantus tremor est futúrus,", "How great a trembling there will be"], ["quando iudex est ventúrus,", "when the Judge is to come"], ["cuncta stricte discussúrus!", "to examine all things strictly!"]] },
    { l: "3", t: [["Tuba mirum spargens sonum", "The trumpet, scattering its wondrous sound"], ["per sepúlcra regiónum,", "through the tombs of every land,"], ["coget omnes ante thronum.", "will gather all before the throne."]] },
    { l: "4", t: [["Mors stupébit et natúra,", "Death and nature will stand amazed"], ["cum resúrget creatúra,", "when creation rises again"], ["iudicánti responsúra.", "to answer to its Judge."]] },
    { l: "5", t: [["Liber scriptus proferétur,", "The written book will be brought forth,"], ["in quo totum continétur,", "in which everything is contained,"], ["unde mundus iudicétur.", "by which the world is to be judged."]] },
    { l: "6", t: [["Iudex ergo cum sedébit,", "So when the Judge takes his seat,"], ["quidquid latet apparébit:", "whatever is hidden will appear;"], ["nil inúltum remanébit.", "nothing will remain unpunished."]] },
    { l: "7", t: [["Quid sum miser tunc dictúrus?", "What shall I, wretch, say then?"], ["Quem patrónum rogatúrus,", "What advocate shall I ask for,"], ["cum vix iustus sit secúrus?", "when even the just man is scarcely safe?"]] },
    { l: "8", t: [["Rex treméndae maiestátis,", "King of fearsome majesty,"], ["qui salvándos salvas gratis,", "who freely save those who are to be saved,"], ["salva me, fons pietátis.", "save me, fount of mercy."]] },
    { l: "9", t: [["Recordáre, Iesu pie,", "Remember, loving Jesus,"], ["quod sum causa tuae viae:", "that I am the reason for your journey;"], ["ne me perdas illa die.", "do not lose me on that day."]] },
    { l: "10", t: [["Quaerens me, sedísti lassus:", "Seeking me, you sat down weary;"], ["redemísti crucem passus:", "you redeemed me by suffering the cross:"], ["tantus labor non sit cassus.", "let not such great toil be in vain."]] },
    { l: "11", t: [["Iuste iudex ultiónis,", "Just Judge of vengeance,"], ["donum fac remissiónis", "grant the gift of forgiveness"], ["ante diem ratiónis.", "before the day of reckoning."]] },
    { l: "12", t: [["Ingemísco, tamquam reus:", "I groan as one guilty;"], ["culpa rubet vultus meus:", "my face blushes for my sin;"], ["supplicánti parce, Deus.", "spare your suppliant, O God."]] },
    { l: "13", t: [["Qui Maríam absolvísti,", "You who absolved Mary [Magdalene]"], ["et latrónem exaudísti,", "and heard the thief,"], ["mihi quoque spem dedísti.", "have given hope to me as well."]] },
    { l: "14", t: [["Preces meae non sunt dignae:", "My prayers are not worthy,"], ["sed tu bonus fac benígne,", "but you, who are good, kindly grant"], ["ne perénni cremer igne.", "that I not burn in everlasting fire."]] },
    { l: "15", t: [["Inter oves locum praesta,", "Give me a place among the sheep,"], ["et ab haedis me sequéstra,", "and separate me from the goats,"], ["státuens in parte dextra.", "setting me on the right hand."]] },
    { l: "16", t: [["Confutátis maledíctis,", "When the accursed are confounded"], ["flammis ácribus addíctis:", "and given over to the fierce flames,"], ["voca me cum benedíctis.", "call me with the blessed."]] },
    { l: "17", t: [["Oro supplex et acclínis,", "I pray, kneeling and bowed down,"], ["cor contrítum quasi cinis:", "my heart crushed as if to ashes:"], ["gere curam mei finis.", "take care of my end."]] },
    { l: "18", t: [["Lacrimósa dies illa,", "Tearful will be that day"], ["qua resúrget ex favílla", "on which guilty man will rise from the ashes"], ["iudicándus homo reus.", "to be judged."]] },
    { l: "19", t: [["Huic ergo parce, Deus:", "Spare him then, O God;"], ["pie Iesu Dómine,", "loving Lord Jesus,"], ["dona eis réquiem. Amen.", "grant them rest. Amen."]] }] },

{ id: "requiem", cat: "Night Prayer & the Faithful Departed", title: "Requiem aeternam", english: "Eternal rest",
  when: "The Introit of the Requiem Mass; prayed for the dead at any time.", source: "*Missale Romanum*, *Missa pro defunctis*. The antiphon comes from 4 Esdras 2:34–35; the verse is Psalm 64:2–3 (Vulgate).",
  parts: [
    { l: "Antiphon", t: [["Réquiem aetérnam dona eis, Dómine:", "Eternal rest grant them, O Lord,"], ["et lux perpétua lúceat eis.", "and let perpetual light shine upon them."]] },
    { l: "Psalm verse", t: [["Te decet hymnus, Deus, in Sion,", "A hymn befits you, O God, in Zion,"], ["et tibi reddétur votum in Ierúsalem:", "and to you shall a vow be paid in Jerusalem:"], ["exáudi oratiónem meam,", "hear my prayer;"], ["ad te omnis caro véniet.", "to you all flesh shall come."]] }],
  notes: "As a short prayer: *Requiem aeternam dona eis, Domine, et lux perpetua luceat eis. Requiescant in pace. Amen.*" },

{ id: "in-paradisum", cat: "Night Prayer & the Faithful Departed", title: "In paradisum", english: "May the angels lead you into paradise",
  when: "At a funeral, as the body is carried from the church (OF: the Final Commendation).", source: "*Rituale Romanum*; *Ordo Exsequiarum*.",
  parts: [{ l: "Antiphon", t: [
    ["In paradísum dedúcant te Ángeli:", "May the Angels lead you into paradise;"],
    ["in tuo advéntu suscípiant te Mártyres,", "at your coming may the Martyrs receive you"],
    ["et perdúcant te in civitátem sanctam Ierúsalem.", "and bring you into the holy city, Jerusalem."],
    ["Chorus Angelórum te suscípiat,", "May the choir of Angels receive you,"],
    ["et cum Lázaro quondam páupere", "and with Lazarus, who once was poor,"],
    ["aetérnam hábeas réquiem.", "may you have eternal rest."]] }] }
);
