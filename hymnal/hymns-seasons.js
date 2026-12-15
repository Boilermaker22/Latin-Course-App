/* Hymnal: the seasons. English: literal translations made for this course. */
HYMNS.push(
{ id: "veni-emmanuel", cat: "Advent & Christmas", title: "Veni, veni, Emmanuel", english: "O come, O come, Emmanuel",
  when: "Advent, especially December 17–23, the days of the \"O Antiphons\".",
  author: "A verse paraphrase of the O Antiphons; first printed in *Psalteriolum Cantionum Catholicarum* (Cologne, 1710).",
  source: "The common five-stanza form; hymnals differ in order and wording.",
  parts: [
    { l: "1", t: [["Veni, veni, Emmánuel;", "Come, come, Emmanuel;"], ["captívum solve Israel,", "set captive Israel free,"], ["qui gemit in exsílio,", "who mourns in exile,"], ["privátus Dei Fílio.", "deprived of the Son of God."]] },
    { l: "Refrain", t: [["Gaude! Gaude! Emmánuel", "Rejoice! Rejoice! Emmanuel"], ["nascétur pro te, Israel.", "will be born for you, O Israel."]] },
    { l: "2", t: [["Veni, O Iesse vírgula,", "Come, O Rod of Jesse,"], ["ex hostis tuos úngula,", "from the enemy's claw [free] your own;"], ["de specu tuos tártari", "from the pit of hell"], ["educ, et antro bárathri.", "and the cave of the abyss lead them out."]] },
    { l: "3", t: [["Veni, veni, O Oriens;", "Come, come, O Dayspring;"], ["soláre nos advéniens,", "comfort us by your coming;"], ["noctis depélle nébulas,", "drive away the clouds of night"], ["dirásque mortis ténebras.", "and the dread darkness of death."]] },
    { l: "4", t: [["Veni, Clavis Davídica,", "Come, Key of David,"], ["regna reclúde caélica;", "open wide the heavenly kingdom;"], ["fac iter tutum súperum,", "make safe the road on high,"], ["et claude vias ínferum.", "and close the ways to the depths."]] },
    { l: "5", t: [["Veni, veni, Adonai,", "Come, come, Adonai,"], ["qui pópulo in Sínai", "who to your people on Sinai"], ["legem dedísti vértice", "gave the law from the summit"], ["in maiestáte glóriae.", "in the majesty of glory."]] }],
  notes: "Sing the refrain after every stanza. Each stanza echoes one of the great \"O Antiphons\" of the *Magnificat* (December 17–23): *O Radix Iesse, O Oriens, O Clavis David, O Adonai, O Emmanuel*." },

{ id: "rorate", cat: "Advent & Christmas", title: "Rorate caeli desuper", english: "Drop down dew, you heavens, from above",
  when: "Advent: the refrain is the Introit of the Fourth Sunday of Advent.",
  source: "Isaiah 45:8 (Vulgate). The refrain only; the Advent chant adds four longer verses.",
  parts: [{ l: "Refrain", t: [
    ["Roráte, caeli, désuper,", "Drop down dew, you heavens, from above,"],
    ["et nubes pluant iustum.", "and let the clouds rain down the Just One."]] }] },

{ id: "adeste-fideles", cat: "Advent & Christmas", title: "Adeste fideles", english: "O come, all ye faithful",
  when: "Christmas.",
  author: "Usually credited to John Francis Wade (about 1743).",
  source: "The common four-stanza form; Latin hymnals vary in which stanzas they print and in some wording.",
  parts: [
    { l: "1", t: [["Adéste, fidéles, laeti triumphántes,", "Come, you faithful, joyful and triumphant,"], ["veníte, veníte in Béthlehem.", "come, come to Bethlehem."], ["Natum vidéte Regem angelórum.", "See, born, the King of angels."]] },
    { l: "Refrain", t: [["Veníte, adorémus,", "Come, let us adore,"], ["veníte, adorémus,", "come, let us adore,"], ["veníte, adorémus Dóminum.", "come, let us adore the Lord."]] },
    { l: "2", t: [["Deum de Deo, lumen de lúmine,", "God from God, light from light,"], ["gestant puéllae víscera.", "the Maiden's womb carries him."], ["Deum verum, génitum non factum.", "True God, begotten, not made."]] },
    { l: "3", t: [["Cantet nunc io chorus angelórum,", "Let the choir of angels now sing with joy,"], ["cantet nunc aula caeléstium:", "let the court of heaven now sing:"], ["Glória in excélsis Deo.", "Glory to God in the highest."]] },
    { l: "4", t: [["Ergo qui natus die hodiérna,", "So, you who were born this day,"], ["Iesu, tibi sit glória:", "Jesus, glory be to you:"], ["Patris aetérni Verbum caro factum.", "Word of the eternal Father, made flesh."]] }],
  notes: "Sing the refrain after every stanza. *Io* is a Latin shout of joy. Stanza 2 quotes the Creed (*Deum de Deo, lumen de lumine... genitum, non factum*)." },

{ id: "attende-domine", cat: "Lent & Holy Week", title: "Attende Domine", english: "Hear us, O Lord",
  when: "Lent.", author: "Anonymous; a Mozarabic (Spanish) Lenten prayer, probably 10th century.", source: "*Liber Usualis* (Lenten chants).",
  parts: [
    { l: "Refrain", t: [["Atténde, Dómine, et miserére,", "Hear us, O Lord, and have mercy,"], ["quia peccávimus tibi.", "for we have sinned against you."]] },
    { l: "1", t: [["Ad te Rex summe, ómnium Redémptor,", "To you, highest King, Redeemer of all,"], ["óculos nostros sublevámus flentes:", "we raise our weeping eyes:"], ["exáudi, Christe, supplicántum preces.", "hear, O Christ, the prayers of your suppliants."]] },
    { l: "2", t: [["Déxtera Patris, lapis anguláris,", "Right hand of the Father, cornerstone,"], ["via salútis, iánua caeléstis,", "way of salvation, gate of heaven,"], ["áblue nostri máculas delícti.", "wash away the stains of our sin."]] },
    { l: "3", t: [["Rogámus, Deus, tuam maiestátem:", "We beg, O God, your majesty:"], ["áuribus sacris gémitus exáudi:", "with your holy ears hear our groaning;"], ["crímina nostra plácidus indúlge.", "graciously forgive our crimes."]] },
    { l: "4", t: [["Tibi fatémur crímina admíssa:", "To you we confess the sins we have committed;"], ["contríto corde pándimus occúlta:", "with contrite heart we lay bare what was hidden:"], ["tua, Redémptor, píetas ignóscat.", "may your kindness, Redeemer, pardon them."]] },
    { l: "5", t: [["Innocens captus, nec repúgnans ductus,", "Seized though innocent, led away unresisting,"], ["téstibus falsis pro ímpiis damnátus:", "condemned by false witnesses for the sake of the wicked:"], ["quos redemísti, tu consérva, Christe.", "keep, O Christ, those whom you have redeemed."]] }],
  notes: "Sing the refrain at the start and after every verse." },

{ id: "parce-domine", cat: "Lent & Holy Week", title: "Parce Domine", english: "Spare, O Lord",
  when: "Lent, especially Ash Wednesday.", source: "From Joel 2:17, with an echo of Psalm 84:6 (Vulgate).",
  parts: [{ l: "Antiphon", t: [
    ["Parce, Dómine, parce pópulo tuo:", "Spare, O Lord, spare your people:"],
    ["ne in aetérnum irascáris nobis.", "be not angry with us for ever."]] }] },

{ id: "gloria-laus", cat: "Lent & Holy Week", title: "Gloria, laus et honor", english: "All glory, laud and honor",
  when: "Palm Sunday procession.", author: "Theodulf of Orléans (about 820).", source: "*Missale Romanum*; *Graduale Romanum*.",
  parts: [
    { l: "Refrain", t: [["Glória, laus et honor tibi sit, Rex Christe Redémptor:", "Glory, praise and honor be to you, Christ, King and Redeemer,"], ["cui pueríle decus prompsit Hosánna pium.", "to whom the children's lovely chorus sang a loving Hosanna."]] },
    { l: "1", t: [["Israel es tu Rex, Davídis et ínclita proles:", "You are the King of Israel, and David's glorious offspring,"], ["nómine qui in Dómini, Rex benedícte, venis.", "blessed King, who come in the name of the Lord."]] },
    { l: "2", t: [["Coetus in excélsis te laudat caélicus omnis,", "All the company of heaven praises you on high,"], ["et mortális homo, et cuncta creáta simul.", "and mortal man, and all creation together."]] },
    { l: "3", t: [["Plebs Hebraéa tibi cum palmis óbvia venit:", "The Hebrew people came to meet you with palms:"], ["cum prece, voto, hymnis, ádsumus ecce tibi.", "see, with prayer, vow and hymns we are here before you."]] },
    { l: "4", t: [["Hi tibi passúro solvébant múnia laudis:", "They paid you their tribute of praise as you went to your Passion:"], ["nos tibi regnánti pángimus ecce melos.", "see, to you who now reign we sing our song."]] },
    { l: "5", t: [["Hi placuére tibi, pláceat devótio nostra:", "They pleased you; may our devotion please you:"], ["Rex bone, Rex clemens, cui bona cuncta placent.", "good King, merciful King, whom all good things please."]] }],
  notes: "Sing the refrain at the start and after every verse. The meter is the classical elegiac couplet." },

{ id: "ubi-caritas", cat: "Lent & Holy Week", title: "Ubi caritas", english: "Where charity and love are",
  when: "Holy Thursday, at the washing of feet or the Presentation of the Gifts.", author: "Anonymous, probably 8th or 9th century.",
  source: "*Missale Romanum*, Holy Thursday; *Graduale Romanum*.",
  parts: [
    { l: "Refrain", t: [["Ubi cáritas et amor, Deus ibi est.", "Where charity and love are, God is there."]] },
    { l: "1", t: [["Congregávit nos in unum Christi amor.", "The love of Christ has gathered us into one."], ["Exsultémus, et in ipso iucundémur.", "Let us rejoice and be glad in him."], ["Timeámus, et amémus Deum vivum.", "Let us fear and love the living God,"], ["Et ex corde diligámus nos sincéro.", "and from a sincere heart let us love one another."]] },
    { l: "2", t: [["Simul ergo cum in unum congregámur:", "So when we are gathered together as one,"], ["ne nos mente dividámur, caveámus.", "let us take care not to be divided in mind."], ["Cessent iúrgia malígna, cessent lites.", "Let wicked quarrels cease, let strife cease,"], ["Et in médio nostri sit Christus Deus.", "and let Christ our God be in our midst."]] },
    { l: "3", t: [["Simul quoque cum beátis videámus", "Together with the blessed may we also see"], ["gloriánter vultum tuum, Christe Deus:", "your face in glory, Christ our God:"], ["gáudium, quod est imménsum atque probum,", "a joy that is boundless and good,"], ["saécula per infiníta saeculórum. Amen.", "through endless ages of ages. Amen."]] }],
  notes: "The 2002 *Missale Romanum* gives the refrain as ***Ubi caritas est vera, Deus ibi est*** (\"Where charity is true, God is there\"); older books read *Ubi caritas et amor*. Sing the refrain after every line or every verse." },

{ id: "vexilla-regis", cat: "Lent & Holy Week", title: "Vexilla Regis prodeunt", english: "The banners of the King go forth",
  when: "Vespers in Passiontide (EF); Vespers of Holy Week and of the Exaltation of the Cross (OF). Before 1955 it was also sung in the Good Friday procession.",
  author: "Venantius Fortunatus (569).", source: "*Breviarium Romanum* (1962).",
  parts: [
    { l: "1", t: [["Vexílla Regis pródeunt:", "The banners of the King go forth;"], ["fulget Crucis mystérium,", "the mystery of the Cross shines out,"], ["qua vita mortem pértulit,", "on which Life endured death"], ["et morte vitam prótulit.", "and by death brought forth life."]] },
    { l: "2", t: [["Quae, vulneráta lánceae", "Wounded by the cruel point"], ["mucróne diro, críminum", "of the lance, to wash us"], ["ut nos laváret sórdibus,", "from the filth of our sins,"], ["manávit unda et sánguine.", "he poured out water and blood."]] },
    { l: "3", t: [["Impléta sunt quae cóncinit", "Fulfilled is what David sang"], ["David fidéli cármine,", "in his faithful song,"], ["dicéndo natiónibus:", "telling the nations:"], ["Regnávit a ligno Deus.", "God has reigned from the tree."]] },
    { l: "4", t: [["Arbor decóra et fúlgida,", "O tree, beautiful and shining,"], ["ornáta Regis púrpura,", "adorned with the purple of the King,"], ["elécta digno stípite", "chosen to touch, with worthy trunk,"], ["tam sancta membra tángere.", "limbs so holy."]] },
    { l: "5", t: [["Beáta, cuius bráchiis", "Blessed tree, on whose arms"], ["prétium pepéndit saéculi,", "hung the ransom of the world;"], ["statéra facta córporis,", "you became the scale that weighed his body,"], ["tulítque praedam tártari.", "and took away hell's prey."]] },
    { l: "6", t: [["O Crux, ave, spes única,", "Hail, O Cross, our only hope!"], ["hoc Passiónis témpore", "In this time of the Passion"], ["piis adáuge grátiam,", "increase grace for the faithful"], ["reísque dele crímina.", "and blot out the crimes of the guilty."]] },
    { l: "7", t: [["Te, fons salútis, Trínitas,", "You, O Trinity, fount of salvation,"], ["colláudet omnis spíritus:", "let every spirit praise;"], ["quibus Crucis victóriam", "to those to whom you give the victory of the Cross"], ["largíris, adde praémium. Amen.", "add the reward. Amen."]] }],
  notes: "Stanza 3: *Regnavit a ligno Deus* comes from an old Latin version of Psalm 95:10 (\"The Lord has reigned from the tree\"); the Vulgate itself lacks *a ligno*. At the Exaltation of the Cross, stanza 6 reads *in hac triumphi gloria*." },

{ id: "victimae-paschali", cat: "Easter", title: "Victimae paschali laudes", english: "To the Paschal Victim (the Easter Sequence)",
  when: "The Sequence of Easter Sunday (and, optionally, the octave).",
  author: "Attributed to Wipo of Burgundy (11th century).", source: "*Missale Romanum* (2002/2008).",
  parts: [{ l: "Sequence", t: [
    ["Víctimae pascháli laudes ímmolent Christiáni.", "To the Paschal Victim let Christians offer praise."],
    ["Agnus redémit oves:", "The Lamb has redeemed the sheep;"],
    ["Christus ínnocens Patri reconciliávit peccatóres.", "Christ, the sinless one, has reconciled sinners to the Father."],
    ["Mors et vita duéllo conflixére mirándo:", "Death and life have fought in a wondrous duel;"],
    ["dux vitae mórtuus, regnat vivus.", "the Lord of life, who died, reigns alive."],
    ["Dic nobis, María, quid vidísti in via?", "Tell us, Mary, what did you see on the way?"],
    ["Sepúlcrum Christi vivéntis,", "\"The tomb of the living Christ,"],
    ["et glóriam vidi resurgéntis:", "and I saw the glory of the One who rose:"],
    ["Angélicos testes, sudárium, et vestes.", "the angel witnesses, the face-cloth and the linen."],
    ["Surréxit Christus spes mea:", "Christ my hope has risen;"],
    ["praecédet suos in Galilaéam.", "he will go before his own into Galilee.\""],
    ["Scimus Christum surrexísse a mórtuis vere:", "We know that Christ has truly risen from the dead:"],
    ["tu nobis, victor Rex, miserére.", "have mercy on us, victorious King."],
    ["Amen. Allelúia.", "Amen. Alleluia."]] }],
  notes: "Both the EF and the OF read ***praecedet suos***. Medieval books had *praecedet vos* (\"he will go before you\") and one more line, *Credendum est magis soli Mariae veraci quam Iudaeorum turbae fallaci*; the 1570 Missal changed the first and removed the second. *Amen. Alleluia* is sung in the EF and in many chant books." },

{ id: "haec-dies", cat: "Easter", title: "Haec dies", english: "This is the day",
  when: "Easter Sunday and its octave (the Gradual of Easter in the EF; the Responsorial Psalm refrain in the OF).",
  source: "Psalm 117:24 (Vulgate).",
  parts: [{ l: "Antiphon", t: [
    ["Haec dies, quam fecit Dóminus:", "This is the day which the Lord has made:"],
    ["exsultémus, et laetémur in ea.", "let us rejoice and be glad in it."]] }] }
);
