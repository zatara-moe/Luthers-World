/* ============================================================
   LUTHER'S WORLD — SHARED WORLD DATA (FablePixels engine)
   One source of truth for every game. Add a world here and it
   appears in word search, crossword, and the daily rotation.
   Drop this file in place of the original worlds.js — nothing
   else in the site needs to change for the games to work.
   ============================================================ */
var WORLDS = {
  eisleben:{name:"Eisleben",char:"Martin",archetype:"The Miner's Son",tag:"Where the story begins and ends",motif:"\u26CF\uFE0F",
    flavor:"Born to a miner's family. Sixty-two years later, home for one last quarrel.",bankLabel:"People and things from his hometown",
    accent:"#B76E22",acc:"#B76E22",accDeep:"#7A4712",accSoft:"#F5DFC0",
    paper:"#FFFBF3",paper2:"#FBF1E0",found:"#F0DFC0",foundInk:"#5C3A10",
    pool:["MARTIN","HANS","MARGARETHE","MANSFELD","MINER","COPPER","FURNACE","BAPTISM","CRADLE","CHAPEL","SCHOOL","LATIN","GUILD","PILGRIM","DEATHBED","SERMON","JOURNEY","WINTER","CANDLE","TOWNHALL"],
    clues:{MARTIN:"The reformer's first name",HANS:"Martin's father, a miner turned businessman",MARGARETHE:"Martin's mother",MANSFELD:"The mining town where he grew up",MINER:"Hans Luther's trade",COPPER:"The metal mined around Mansfeld",BAPTISM:"Held the day after his birth, on St. Martin's day",CHAPEL:"St. Peter and Paul's, where he was baptized",SCHOOL:"Martin was sent here at a very young age",LATIN:"The language drilled into every schoolboy",PILGRIM:"What an aging Luther was, returning home to settle a dispute",WINTER:"The season of both his birth and his death"},
    lines:["Every name from Eisleben is found. A life that started and ended in the same small town.","The miner's son is fully accounted for.","From cradle to deathbed, Eisleben is complete."]},

  erfurt:{name:"Erfurt",char:"Brother Martin",archetype:"The Anxious Monk",tag:"The storm, the vow, the cloister",motif:"\u26C8\uFE0F",
    flavor:"A law student promises his life away in one terrified moment on the road.",bankLabel:"Faces and fears from the cloister",
    accent:"#5C6B7A",acc:"#5C6B7A",accDeep:"#3C4854",accSoft:"#DCE3E8",
    paper:"#F7F9FA",paper2:"#EEF2F4",found:"#D8E1E6",foundInk:"#2C3640",
    pool:["STORM","LIGHTNING","VOW","MONK","CLOISTER","FRIAR","CONFESSION","PRAYER","FASTING","CELL","BOOKS","ANXIETY","MERCY","THUNDER","SAINT","ANNA","ROBE","BELLS","CANDLE","STUDY"],
    clues:{STORM:"Caught Martin on the road near Stotternheim",LIGHTNING:"Struck close enough to knock him to the ground",VOW:"A promise made in terror, kept out of honor",MONK:"What Martin became two weeks after the storm",CLOISTER:"The Augustinian house he entered in Erfurt",FRIAR:"A monk who also preaches and teaches",CONFESSION:"Martin went to this constantly, terrified of unconfessed sin",FASTING:"One of the disciplines Martin took to extremes",ANNA:"The saint Martin cried out to during the storm",MERCY:"What Martin desperately searched for and could not feel",CELL:"The small monastic room where he studied and prayed",STUDY:"Martin excelled at this despite his torment"},
    lines:["Every trace of the storm and the vow, found. Erfurt is complete.","The frightened monk's cell has given up all its words.","From lightning to cloister, the whole story is here."]},

  wittenberg:{name:"Wittenberg",char:"Professor Luther",archetype:"The Reluctant Rebel",tag:"Ninety-five things worth arguing about",motif:"\uD83D\uDEAA",
    flavor:"A university town gets an argument it never asked for.",bankLabel:"Words from the door and the debate",
    accent:"#B3202B",acc:"#B3202B",accDeep:"#7E141C",accSoft:"#F5D9D9",
    paper:"#FFF9F6",paper2:"#FBEEEC",found:"#F0D6D2",foundInk:"#5C1218",
    pool:["THESES","DOOR","CASTLE","CHURCH","INDULGENCE","PARDON","PRINTER","PRESS","PROFESSOR","DEBATE","TETZEL","PENANCE","PURGATORY","SCHOLAR","NAILS","LATIN","GRACE","FAITH","SALVATION","GOSPEL"],
    clues:{THESES:"Ninety-five points for a debate that got out of hand",DOOR:"The Castle Church's, used as a university bulletin board",INDULGENCE:"A paper promising less time in purgatory, for a price",TETZEL:"The traveling seller of indulgences who provoked Luther",PRINTER:"Turned Luther's Latin document into a Germany-wide argument in weeks",PENANCE:"The sacrament of repentance whose true meaning indulgence-sellers were undermining — selling a piece of paper in place of genuine contrition",PURGATORY:"Where indulgences claimed to shorten a soul's stay",GRACE:"What Luther argued could not be bought",FAITH:"The gate through which Luther said salvation comes",GOSPEL:"The good news Luther felt indulgences obscured",PROFESSOR:"Luther's job at the University of Wittenberg",CASTLE:"The church whose door became famous"},
    lines:["All ninety-five arguments accounted for, more or less.","The door has nothing left to nail. Wittenberg is complete.","Every word of the debate, found."]},

  worms:{name:"Worms",char:"Luther on Trial",archetype:"The Unshaken",tag:"Asked to take it back",motif:"\u2696\uFE0F",
    flavor:"Told to recant, he asks for one night to think it over.",bankLabel:"Words from the imperial trial",
    accent:"#3A5A78",acc:"#3A5A78",accDeep:"#243C52",accSoft:"#DCE6EE",
    paper:"#F6F9FB",paper2:"#EBF1F6",found:"#D4E0E9",foundInk:"#1C2E40",
    pool:["DIET","EMPEROR","CHARLES","CONSCIENCE","RECANT","SUMMONS","HERETIC","TRIAL","WITNESS","EDICT","ESCORT","BOOKS","CROWD","STAND","REASON","SCRIPTURE","COURAGE","BAN","JOURNEY","SILENCE"],
    clues:{DIET:"The imperial assembly that summoned Luther to Worms",EMPEROR:"Charles the Fifth, who presided over the assembly",CONSCIENCE:"Luther said he could not act against this",RECANT:"What Luther was asked, and refused, to do",HERETIC:"The label the church attached to Luther's teaching",EDICT:"The imperial order that followed, declaring Luther an outlaw",ESCORT:"The safe passage promised to Luther for his journey",STAND:"What Luther famously took — tradition remembers his words as 'here I stand, I cannot do otherwise'",REASON:"Luther said he'd need this, or Scripture, to change his mind",COURAGE:"What it took to face the empire alone",BAN:"The legal status Worms placed Luther under"},
    lines:["Every word from the trial, found. He would not take it back.","The whole diet, argued and settled. Worms is complete.","His stand still holds; every word of it is found."]},

  wartburg:{name:"Wartburg",char:"Junker Georg",archetype:"The Hidden Translator",tag:"Hidden in a castle, writing",motif:"\uD83C\uDFF0",
    flavor:"Nearly ten months in hiding. He translated the entire New Testament from Greek in eleven weeks of that — fast enough to shock everyone who read it.",bankLabel:"Words from the hiding and the writing",
    accent:"#3E6B3F",acc:"#3E6B3F",accDeep:"#274A28",accSoft:"#DCEEDC",
    paper:"#F6FBF4",paper2:"#EAF4E8",found:"#D2E8D0",foundInk:"#1A3018",
    pool:["CASTLE","KNIGHT","DISGUISE","HIDING","TRANSLATE","GERMAN","GREEK","INKWELL","QUILL","MANUSCRIPT","BEARD","FOREST","TOWER","SECRET","KIDNAP","SCRIPTURE","PRINTING","LANGUAGE","DEVIL","STUDY"],
    clues:{KNIGHT:"Luther's disguise while in hiding, Junker Georg",DISGUISE:"A beard and a sword hid the monk underneath",TRANSLATE:"Luther's main work during his months at the Wartburg",GERMAN:"The everyday language Luther translated the New Testament into",GREEK:"The original language of the New Testament text",INKWELL:"Legend says Luther threw one at the devil here",QUILL:"The writing tool behind eleven weeks of translation",KIDNAP:"How friends staged Luther's disappearance to protect him",CASTLE:"The fortress above Eisenach where he hid",TOWER:"A part of the castle linked to his study room",SECRET:"Almost no one knew where Luther had gone"},
    lines:["Every word of the hidden translation, found.","The knight's disguise holds no more secrets. Wartburg is complete.","Eleven weeks of work, fully uncovered."]},

  katharina:{name:"Katharina's House",char:"Katharina",archetype:"The Household's Keeper",tag:"A runaway nun and the man she argued with",motif:"\uD83C\uDF3F",
    flavor:"Escaped in a fish barrel, then ran the household, the garden, and half the arguments.",bankLabel:"People and places from the parsonage",
    accent:"#B0602E",acc:"#B0602E",accDeep:"#7C3F1B",accSoft:"#F3DFCC",
    paper:"#FFFAF3",paper2:"#FBEFE0",found:"#EEDCC2",foundInk:"#502F12",
    pool:["KATHARINA","BARREL","CONVENT","ESCAPE","MARRIAGE","HOUSEHOLD","GARDEN","BREWERY","FARM","CHILDREN","KITCHEN","LIVESTOCK","BOARDERS","LEDGER","HERBS","ORCHARD","WEDDING","PARSONAGE","DEBT","LETTERS"],
    clues:{KATHARINA:"The former nun who became Luther's wife",BARREL:"How tradition says Katharina and eleven other nuns escaped their convent — hidden in barrels among herring",CONVENT:"The religious house Katharina left behind",MARRIAGE:"Considered scandalous at the time, a monk and a nun, married",HOUSEHOLD:"Katharina ran this, including boarders, students, and a small farm",BREWERY:"Katharina brewed her own beer for the household",LEDGER:"Katharina kept the household accounts, better than Martin did",BOARDERS:"Students and guests who paid to live with the family, managed by Katharina",GARDEN:"Katharina's orchard and vegetable plot helped feed the family",PARSONAGE:"The former monastery that became the Luther family home"},
    lines:["Every corner of the household, found. Katharina ran a tight one.","The ledger balances. Every word here is accounted for.","From the barrel to the parsonage, complete."]},

  coburg:{name:"Coburg",char:"Luther",archetype:"The Singing Reformer",tag:"A mighty fortress",motif:"\uD83C\uDFBC",
    flavor:"Psalm 46 becomes a hymn the whole congregation can sing, not just the choir.",bankLabel:"Words from the hymn and the psalm",
    accent:"#6E4D9E",acc:"#6E4D9E",accDeep:"#4C3170",accSoft:"#E6DCF3",
    paper:"#FAF8FD",paper2:"#F1EBFA",found:"#E0D2F0",foundInk:"#33204E",
    pool:["FORTRESS","PSALM","HYMN","CONGREGATION","CHOIR","VERSE","MELODY","LUTE","VOICE","WORSHIP","REFUGE","TRUMPET","ORGAN","STANZA","SCRIPTURE","MUSIC","TUNE","SINGING","HERESY","WATCHTOWER"],
    clues:{FORTRESS:"The image Luther used for God in his most famous hymn",PSALM:"Number forty-six, the source of the hymn's imagery",HYMN:"A song of worship meant for every voice in the pew, not only trained ones",CHOIR:"Before Luther, worship music mostly belonged to this trained group",REFUGE:"What the fortress hymn calls God, a very present one",STANZA:"One verse section of a hymn",WORSHIP:"The purpose Luther believed music should serve",MUSIC:"Luther called this gift second only to theology",WATCHTOWER:"A fortress feature echoed in the hymn's protective imagery"},
    lines:["Every verse found. The whole congregation can sing now.","The fortress hymn is complete, word for word.","All found, a mighty tune, fully sung."]},

  augsburg:{name:"Augsburg",char:"Melanchthon",archetype:"The Careful Scribe",tag:"Putting it in writing",motif:"\uD83D\uDCDC",
    flavor:"Philip Melanchthon writes a summary of what Lutherans believe. Luther, banned from the Diet, follows from Coburg by letter. The Saxon chancellor reads the confession aloud. An emperor listens.",bankLabel:"Words from the confession",
    accent:"#2E4C74",acc:"#2E4C74",accDeep:"#1C3252",accSoft:"#DCE4F0",
    paper:"#F7F9FC",paper2:"#ECF0F8",found:"#D6DEEE",foundInk:"#16233A",
    pool:["CONFESSION","MELANCHTHON","ARTICLE","CREED","DOCTRINE","EMPEROR","PRINCES","ASSEMBLY","SIGNATURE","THEOLOGY","UNITY","DEFENSE","STATEMENT","COUNCIL","ALLIANCE","TEACHING","CHURCH","FAITH","READING","SUMMARY"],
    clues:{CONFESSION:"The written statement of belief presented at Augsburg",MELANCHTHON:"Luther's colleague, who wrote the confession; it was read aloud at the Diet by the Saxon chancellor, Christian Beyer",ARTICLE:"One numbered section of the confession's argument",PRINCES:"German rulers who put their names to the confession",ASSEMBLY:"The imperial gathering where the confession was read",UNITY:"What the princes hoped the confession would preserve with Rome",THEOLOGY:"The careful, academic study behind every article",DEFENSE:"What the confession offered against charges of heresy",CREED:"A short statement of core belief",SUMMARY:"In essence, what the confession tried to be"},
    lines:["Every article, read and found. Augsburg is complete.","The confession stands, word for word, fully found.","All signed, all found."]},

  catechism:{name:"The Catechism",char:"The Catechist",archetype:"The Plain Teacher",tag:"Faith explained at the kitchen table",motif:"\uD83D\uDCD6",
    flavor:"Commandments, creed, prayer, and sacraments, explained so plainly a farmhand could teach them to his own children.",bankLabel:"Words from the Small Catechism",
    accent:"#2E7D6E",acc:"#2E7D6E",accDeep:"#1C554A",accSoft:"#DCF0EA",
    paper:"#F6FBF9",paper2:"#E9F5F1",found:"#CDE9E1",foundInk:"#123A30",
    pool:["CATECHISM","COMMANDMENT","PRAYER","CREED","BAPTISM","COMMUNION","SACRAMENT","CONFESSION","ALTAR","WINE","TABLE","HOUSEHOLD","DUTY","NEIGHBOR","HONOR","TRUST","DAILY","BREAD","FORGIVE","TEMPTATION","KINGDOM","HALLOWED","AMEN","FAITH","EXPLAIN"],
    clues:{CATECHISM:"Luther's short, plain-spoken guide to the basics of the faith",COMMANDMENT:"One of ten rules Luther explained one at a time",COMMUNION:"The sacrament of the Lord's Supper — Christ's body and blood, truly given with the bread and wine, for the forgiveness of sins",SACRAMENT:"A sacred act Christ himself instituted, like Baptism and the Supper",CONFESSION:"Admitting sin and receiving forgiveness, one of the six chief parts",ALTAR:"Where the Lord's Supper is received",WINE:"Paired with bread in the Sacrament of the Altar",NEIGHBOR:"The person every commandment, in Luther's reading, points back to",HONOR:"What the fourth commandment asks of children toward parents",TRUST:"What the first commandment is really about, Luther said",DAILY:"The kind of bread the Lord's Prayer asks for, nothing more",BREAD:"Shared at the Lord's Table, and asked for daily in the Lord's Prayer",FORGIVE:"What the prayer asks God to do, as we do for others",TEMPTATION:"What the prayer asks God to lead us away from",HALLOWED:"How the prayer describes God's name, meaning kept holy",HOUSEHOLD:"Luther wrote the catechism for use here, not just in church",EXPLAIN:"Luther's method: never just quote a text, always make it plain"},
    lines:["Every explanation, found, plain as Luther meant it.","The whole catechism, table-taught and complete.","All found. Faith explained, one plain word at a time."]},

  churchyear:{name:"The Church Year",char:"The Sacristan",archetype:"The Keeper of Time",tag:"A year shaped like a story",motif:"\uD83D\uDD6F\uFE0F",
    flavor:"Purple, then white, then green. The church tells its whole story every single year.",bankLabel:"Words from the seasons and feasts",
    accent:"#6A3E7A",acc:"#6A3E7A",accDeep:"#492654",accSoft:"#EADCF0",
    paper:"#FAF7FB",paper2:"#F1E7F5",found:"#E2D0EA",foundInk:"#3A1E44",
    pool:["ADVENT","CHRISTMAS","EPIPHANY","LENT","ASHES","PALMS","FRIDAY","EASTER","PENTECOST","TRINITY","WREATH","CANDLE","FASTING","VIGIL","HARVEST","REFORMATION","SEASON","PURPLE","PARAMENT","LITURGY"],
    clues:{ADVENT:"The season of waiting before Christmas",EPIPHANY:"The season marking the visit of the magi",LENT:"Forty days of fasting and reflection before Easter",ASHES:"Marked on the forehead at the start of Lent",PALMS:"Waved on the Sunday before Easter",EASTER:"The high point of the whole church year",PENTECOST:"The feast marking the coming of the Holy Spirit",TRINITY:"The long green season after Pentecost",PARAMENT:"The colored cloth on the altar that changes with the season",REFORMATION:"The late-October feast day Lutherans added to the calendar",VIGIL:"A watch kept the night before a great feast",WREATH:"An Advent object with four candles, one lit each week"},
    lines:["Every season found. The whole year, told again.","From Advent to Reformation Day, complete.","All found. The calendar keeps its shape."]},

  scripture:{name:"Bible Stories",char:"David",archetype:"The Faithful",tag:"Stories every generation retells",motif:"\uD83D\uDD4A\uFE0F",
    flavor:"Old stories, gently told. Can you find them all?",bankLabel:"People and places from the stories",
    accent:"#C79A3A",acc:"#C79A3A",accDeep:"#8A6A1E",accSoft:"#F6ECD2",
    paper:"#FFFCF4",paper2:"#FBF4E4",found:"#F0E4C6",foundInk:"#5C461A",
    pool:["DANIEL","JONAH","NOAH","MOSES","DAVID","JOSEPH","RUTH","ESTHER","WHALE","LIONS","ARK","FLOOD","GARDEN","SHEPHERD","DOVE","RAINBOW","MANNA","GOLIATH","BASKET","LAMP"],
    clues:{DANIEL:"Kept safe in the lions' den",JONAH:"Swallowed by a great fish",NOAH:"He built the ark",MOSES:"He led his people out of Egypt and through the desert",DAVID:"Shepherd boy who faced Goliath",JOSEPH:"His coat had many colors",WHALE:"The great fish that swallowed Jonah",ARK:"The great boat before the flood",DOVE:"It returned with an olive leaf",RAINBOW:"The sign of the promise",GARDEN:"The first home, full of trees",LAMP:"A light not to be hidden"},
    lines:["Every story gathered. The old words feel warm again.","All found. These stories have been told for a very long time.","Complete. Each one was kept and passed gently along."]}
};
var WKEYS = Object.keys(WORLDS);
if(typeof module!=="undefined"&&module.exports)module.exports={WORLDS:WORLDS,WKEYS:WKEYS};
