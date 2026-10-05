/* ============================================================
   LUTHER'S WORLD · TODAY'S FOUR (the word bank)
   Sixteen church words, four hidden groups of four. One puzzle a
   day, the same for everyone, built from this bank.

   HOW EACH GROUP IS WRITTEN (keep new groups the same way):
   c   the group's name, shown when it is solved
   f   family id. Two groups from the same family never share a
       puzzle, so a day never has two "places" groups.
   t   tier 1 to 4. 1 is the plainest, 4 takes a second look.
       Each day tries to use one of each.
   w   exactly four words. Short, so they fit a phone tile.
   x   one plain sentence on why they belong together
   h   where to learn more on this site (relative link)
   Voice rules: 8th-grade words, no em dashes, describe what the
   church teaches or what many congregations do, mark legends as
   tradition. Words may repeat across groups on purpose (Bread,
   John, Peace); that is what makes the sorting interesting. The
   builder never puts two groups with a shared word in one day.
   ============================================================ */
var LW_TODAY_BANK = [
  /* ---------- tier 1: plain groups ---------- */
  { c: "The four Gospels", f: "bible-books", t: 1, w: ["Matthew", "Mark", "Luke", "John"], x: "The four books that tell the story of Jesus. Each one tells it a little differently.", h: "worlds/scripture.html" },
  { c: "Seasons of the church year", f: "year", t: 1, w: ["Advent", "Lent", "Easter", "Pentecost"], x: "The church tells the whole story of Jesus every year, season by season.", h: "worlds/churchyear.html" },
  { c: "Colors you see in church", f: "colors", t: 1, w: ["Blue", "Purple", "White", "Green"], x: "Blue for Advent, purple for Lent, white for Christmas and Easter, green for the growing seasons.", h: "learn/seasons-and-colors" },
  { c: "Stops on Luther's Trail", f: "places", t: 1, w: ["Eisleben", "Erfurt", "Wittenberg", "Worms"], x: "Where he was born, where the storm found him, where he taught, and where he faced the emperor.", h: "index.html" },
  { c: "Days of Holy Week", f: "holyweek", t: 1, w: ["Palm Sunday", "Maundy Thursday", "Good Friday", "Holy Saturday"], x: "The week that leads to Easter: the parade, the supper, the cross, and the waiting.", h: "learn/hosanna" },
  { c: "The Christmas story", f: "christmas", t: 1, w: ["Bethlehem", "Shepherds", "Manger", "Angels"], x: "Luke tells of a town, a feeding trough, a night sky full of angels, and shepherds who ran to see.", h: "learn/christmas" },
  { c: "Noah's story", f: "ot-story", t: 1, w: ["Ark", "Flood", "Dove", "Rainbow"], x: "Genesis 6 to 9. The rainbow is God's promise sign at the end.", h: "worlds/scripture.html" },
  { c: "In the Exodus", f: "ot-story", t: 1, w: ["Moses", "Pharaoh", "Plagues", "Manna"], x: "God brings the people out of Egypt and feeds them in the wilderness.", h: "learn/rescued-and-led" },
  { c: "Books of the Bible", f: "bible-books", t: 1, w: ["Genesis", "Exodus", "Psalms", "Acts"], x: "Two from the beginning of the Old Testament, the Bible's songbook, and the story of the first church.", h: "worlds/scripture.html" },
  { c: "Old Testament heroes", f: "ot-people", t: 1, w: ["Noah", "Joseph", "David", "Daniel"], x: "A boat builder, a dreamer, a shepherd king, and a man who kept praying in a den of lions.", h: "worlds/scripture.html" },

  /* ---------- tier 2: you know these, once you see them ---------- */
  { c: "The first five books", f: "bible-books", t: 2, w: ["Genesis", "Leviticus", "Numbers", "Deuteronomy"], x: "The books of Moses, also called the Torah. Exodus is the fifth.", h: "worlds/scripture.html" },
  { c: "Words in the Lord's Prayer", f: "prayer", t: 2, w: ["Hallowed", "Kingdom", "Bread", "Trespasses"], x: "Hallowed means holy. Trespasses means sins. Daily bread means everything we need to live.", h: "learn/teach-us-to-pray" },
  { c: "Chief parts of the catechism", f: "catechism", t: 2, w: ["Commandments", "Creed", "Baptism", "Communion"], x: "Luther's Small Catechism has six parts. These four, plus the Lord's Prayer and Confession.", h: "worlds/catechism.html" },
  { c: "The shape of worship", f: "worship", t: 2, w: ["Gathering", "Word", "Meal", "Sending"], x: "Most Lutheran services follow these four movements, in this order.", h: "learn/the-shape" },
  { c: "Women of the Bible", f: "women", t: 2, w: ["Ruth", "Esther", "Miriam", "Hannah"], x: "A loyal daughter-in-law, a brave queen, Moses' sister, and the mother of Samuel.", h: "learn/women-of-faith" },
  { c: "Twelve apostles", f: "apostles", t: 2, w: ["Peter", "Andrew", "Thomas", "Philip"], x: "Four of the twelve Jesus called. Peter and Andrew were brothers, and fishermen.", h: "learn/called-and-sent" },
  { c: "Prophets", f: "prophets", t: 2, w: ["Isaiah", "Jeremiah", "Ezekiel", "Amos"], x: "People God sent to speak hard truth and give hope. Each has a book named for him.", h: "learn/kings-and-prophets" },
  { c: "Made in the first days", f: "creation", t: 2, w: ["Light", "Sky", "Land", "Sea"], x: "Genesis 1 tells creation as a week of work. These come on the first three days.", h: "learn/in-the-beginning" },
  { c: "Easter morning", f: "easter", t: 2, w: ["Tomb", "Stone", "Garden", "Magdalene"], x: "John 20. Mary Magdalene comes to the garden tomb and finds the stone rolled away.", h: "learn/christ-is-risen" },
  { c: "The day of Pentecost", f: "pentecost", t: 2, w: ["Wind", "Fire", "Jerusalem", "Languages"], x: "Acts 2. A sound like wind, something like flames, and the good news in every language at once.", h: "learn/pentecost" },
  { c: "Letters from Paul", f: "bible-books", t: 2, w: ["Romans", "Galatians", "Ephesians", "Philippians"], x: "Paul wrote to young churches. Luther's big discovery about grace came from reading Romans.", h: "worlds/scripture.html" },
  { c: "At Communion", f: "communion", t: 2, w: ["Bread", "Wine", "Body", "Blood"], x: "Jesus said, this is my body, this is my blood, given for you. Lutherans take him at his word.", h: "learn/the-lords-table" },
  { c: "People around Luther", f: "people", t: 2, w: ["Katharina", "Melanchthon", "Frederick", "Staupitz"], x: "His wife, his closest colleague, the prince who protected him, and the mentor who sent him to study.", h: "worlds/katharina.html" },
  { c: "Who Jesus is called", f: "jesus", t: 2, w: ["Messiah", "Shepherd", "Lamb", "Emmanuel"], x: "The anointed one, the one who leads, the one who gives himself, and God with us.", h: "learn/the-messiah" },

  /* ---------- tier 3: church words worth knowing ---------- */
  { c: "The Reformation \"alones\"", f: "solas", t: 3, w: ["Grace", "Faith", "Scripture", "Christ"], x: "Grace alone, faith alone, Scripture alone, Christ alone. Short sayings for Luther's big discovery.", h: "paths.html" },
  { c: "Words in the Apostles' Creed", f: "creed", t: 3, w: ["Almighty", "Maker", "Catholic", "Resurrection"], x: "Catholic here means the whole church everywhere, not one denomination.", h: "learn/creed-path" },
  { c: "Words about forgiveness", f: "forgive", t: 3, w: ["Confession", "Absolution", "Repentance", "Pardon"], x: "Saying what went wrong, hearing out loud that it is forgiven, turning around, and being set free.", h: "learn/forgiven-out-loud" },
  { c: "Names for Communion", f: "communion", t: 3, w: ["Eucharist", "Supper", "Sacrament", "Table"], x: "Eucharist means thanksgiving. Lord's Supper, the Sacrament of the Altar, and the Lord's Table all mean the same meal.", h: "learn/given-for-you" },
  { c: "Songs sung in the service", f: "liturgy", t: 3, w: ["Kyrie", "Gloria", "Sanctus", "Agnus Dei"], x: "Lord have mercy, Glory to God, Holy holy holy, and Lamb of God. Old names for songs most Lutherans know by heart.", h: "words.html" },
  { c: "Old words we still say", f: "oldwords", t: 3, w: ["Amen", "Alleluia", "Hosanna", "Maranatha"], x: "Hebrew and Aramaic words the church never translated: so be it, praise the Lord, save us, come Lord.", h: "words.html" },
  { c: "The Advent wreath", f: "advent", t: 3, w: ["Hope", "Peace", "Joy", "Love"], x: "Many congregations name the four candles this way, one for each Sunday of Advent.", h: "learn/waiting-in-the-dark" },
  { c: "Fruit of the Spirit", f: "fruit", t: 3, w: ["Patience", "Kindness", "Faithfulness", "Gentleness"], x: "Galatians 5 lists nine. Love, joy, and peace come first. These four are in the list too.", h: "learn/alive-in-us" },
  { c: "In the Ten Commandments", f: "commandments", t: 3, w: ["Honor", "Steal", "Covet", "Sabbath"], x: "Honor your parents, do not steal, do not covet, remember the Sabbath day.", h: "learn/ten-words" },
  { c: "On the Luther Rose", f: "rose", t: 3, w: ["Cross", "Heart", "Rose", "Ring"], x: "A black cross in a red heart, on a white rose, in a sky-blue field, inside a gold ring. Luther explained each part.", h: "about.html" },
  { c: "In \"A Mighty Fortress\"", f: "hymn", t: 3, w: ["Fortress", "Bulwark", "Refuge", "Strength"], x: "Luther's best-known hymn is built on Psalm 46: God is our refuge and strength.", h: "worlds/coburg.html" },
  { c: "At the Diet of Worms", f: "worms", t: 3, w: ["Emperor", "Recant", "Edict", "Conscience"], x: "Asked to take back his books, Luther said his conscience was bound to Scripture. The emperor's edict made him an outlaw.", h: "worlds/worms.html" },
  { c: "Luther at the Wartburg", f: "wartburg", t: 3, w: ["Disguise", "Beard", "Greek", "Translation"], x: "Hidden as Knight George, he grew a beard and turned the Greek New Testament into German.", h: "worlds/wartburg.html" },
  { c: "Katharina von Bora", f: "people", t: 3, w: ["Nun", "Wagon", "Brewery", "Accounts"], x: "A former nun who escaped on a merchant's wagon, then ran the brewery, the farm, and the books.", h: "worlds/katharina.html" },
  { c: "Things in the chancel", f: "church-objects", t: 3, w: ["Altar", "Font", "Pulpit", "Lectern"], x: "The table, the water, the place for preaching, and the stand for reading. Most Lutheran churches have all four.", h: "expect.html" },
  { c: "Baptism words", f: "baptism", t: 3, w: ["Water", "Promise", "Name", "Child"], x: "Plain water joined to God's promise, in the name of the Father, Son, and Holy Spirit. Most Lutherans baptize children.", h: "learn/water-and-word" },

  /* ---------- tier 4: take a second look ---------- */
  { c: "Years in the Reformation", f: "years", t: 4, w: ["1517", "1521", "1529", "1530"], x: "The Ninety-Five Theses, the Diet of Worms, the Small Catechism, and the Augsburg Confession.", h: "timeline.html" },
  { c: "Years in Luther's life", f: "years", t: 4, w: ["1483", "1505", "1525", "1546"], x: "Born, caught in the storm and made his vow, married Katharina, and died in the town where he was born.", h: "timeline.html" },
  { c: "Also a book of the Bible", f: "bible-books", t: 4, w: ["Numbers", "Judges", "Kings", "Acts"], x: "Ordinary words that are also books: Numbers, Judges, 1 and 2 Kings, and Acts.", h: "worlds/scripture.html" },
  { c: "Called from their boats", f: "apostles", t: 4, w: ["Peter", "Andrew", "James", "John"], x: "The first four disciples were fishermen. Jesus said he would make them fish for people.", h: "learn/the-neighbor" },
  { c: "Words that mean \"holy\"", f: "oldwords", t: 4, w: ["Hallowed", "Sanctus", "Saint", "Sacred"], x: "Hallowed is old English, Sanctus is Latin, and a saint is a holy person. Luther said every baptized person is one.", h: "words.html" },
  { c: "Things Luther wrote", f: "writings", t: 4, w: ["Theses", "Catechism", "Hymns", "Letters"], x: "Ninety-five theses, a small catechism, dozens of hymns, and thousands of letters.", h: "worlds/wittenberg.html" },
  { c: "In the Christmas story too", f: "christmas", t: 4, w: ["Mary", "Joseph", "Elizabeth", "Zechariah"], x: "Luke 1 and 2. Elizabeth and Zechariah were the parents of John the Baptist.", h: "learn/god-with-us" },
  { c: "Mountains in the Bible", f: "ot-story", t: 4, w: ["Sinai", "Carmel", "Olives", "Zion"], x: "Where Moses got the commandments, where Elijah faced the prophets of Baal, where Jesus prayed, and the hill of Jerusalem.", h: "worlds/scripture.html" },
  { c: "Shapes of the church year", f: "year", t: 4, w: ["Epiphany", "Ascension", "Trinity", "All Saints"], x: "Days many people miss: the wise men, Jesus' return to the Father, the Sunday after Pentecost, and the day we remember those who died in faith.", h: "learn/the-seasons" },
  { c: "Said at the end of a service", f: "worship", t: 4, w: ["Blessing", "Dismissal", "Go", "Peace"], x: "The Sending: a blessing, then the words Go in peace, serve the Lord. The people answer, Thanks be to God.", h: "learn/the-sending" }
];
