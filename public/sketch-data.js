/* ============================================================
   LUTHER'S WORLD · SKETCH THE WORD (the decks)
   Draw-and-guess for a group. One person draws, their team
   guesses, and when the word is found everyone sees what it means.

   HOW EACH DECK IS WRITTEN (keep new ones the same way):
   id, name, line   shown on the picker and the wheel
   color, soft      wedge color and card tint
   items[]          w  the word to draw (short, drawable)
                    m  what it means, one or two plain sentences
                    s  trail stop key (optional). When every word
                       from a stop that came up in a round is
                       solved, that stop is stamped.
   Voice rules: 8th-grade words, no em dashes, describe what the
   church teaches or what many congregations do, mark legends as
   tradition. Pick words a person can draw with a finger in a
   minute: things, places, actions, not ideas.
   ============================================================ */
var LW_SKETCH_DECKS = [
  { id: "luther", name: "Luther's life", line: "Storms, doors, castles, and a wagon. Things from the trail.", color: "#7a1e24", soft: "#f5d9d9", items: [
    { w: "Lightning", m: "On July 2, 1505, lightning struck near Luther on the road. He cried out a vow to become a monk, and kept it.", s: "erfurt" },
    { w: "Monk", m: "Luther joined the Augustinian friars in Erfurt two weeks after the storm. A friar is a monk who also preaches and teaches.", s: "erfurt" },
    { w: "Mine", m: "Luther's father, Hans, started as a miner and came to lease mines and furnaces of his own.", s: "eisleben" },
    { w: "Birthday cake", m: "Luther was born in Eisleben on November 10, 1483, and baptized the next day, St. Martin's Day. That is where his name came from.", s: "eisleben" },
    { w: "Church door", m: "Tradition says Luther posted the Ninety-Five Theses on the Wittenberg church door. Historians still debate it. We know he mailed them to his archbishop.", s: "wittenberg" },
    { w: "Printing press", m: "Printers turned Luther's Latin theses into German and sent them across Europe in weeks. Printing made the Reformation fast.", s: "wittenberg" },
    { w: "Emperor", m: "At Worms in 1521 Luther stood before Emperor Charles V and would not take back his books.", s: "worms" },
    { w: "Crowd", m: "Thousands lined the streets when Luther rode into Worms in April 1521. He came under the emperor's promise of safe passage, and kept it on the way home too.", s: "worms" },
    { w: "Castle", m: "After Worms, friends hid Luther in the Wartburg castle for almost a year.", s: "wartburg" },
    { w: "Knight", m: "In hiding, Luther dressed as a knight called Junker Jorg, with a beard and a sword.", s: "wartburg" },
    { w: "Ink", m: "The story of Luther throwing an inkpot at the devil is a legend. Visitors were shown a stain on the wall for years.", s: "wartburg" },
    { w: "Wagon", m: "Katharina von Bora and other nuns escaped on a merchant's wagon in 1523. Hiding in fish barrels is tradition, not record.", s: "katharina" },
    { w: "Garden", m: "Katharina ran the household: a garden, an orchard, animals, a brewery, and a house full of students.", s: "katharina" },
    { w: "Lute", m: "Luther played the lute and wrote hymns so the whole congregation could sing, not only the choir.", s: "coburg" },
    { w: "Fortress", m: "A Mighty Fortress Is Our God is Luther's best-known hymn, built on Psalm 46.", s: "coburg" },
    { w: "Scroll", m: "The Augsburg Confession, read aloud to the emperor in 1530, is still the basic statement of what Lutherans believe.", s: "augsburg" },
    { w: "Signature", m: "Seven princes and two city councils signed the Augsburg Confession. Luther could not be there; he was an outlaw, so he followed from Coburg by letter.", s: "augsburg" },
    { w: "Poster", m: "The Small Catechism first came out in 1529 as big sheets to hang on a wall, then as a little book.", s: "catechism" },
    { w: "Dinner table", m: "Luther wrote the Small Catechism for families to learn at home, in the plain words the head of a household could teach.", s: "catechism" },
    { w: "Rose", m: "The Luther Rose: a black cross in a red heart on a white rose in a blue sky, inside a gold ring. Luther's own seal.", s: "wittenberg" }
  ] },
  { id: "bible", name: "Bible stories", line: "Arks, slings, lions, and loaves.", color: "#8a6a1c", soft: "#f6ecd2", items: [
    { w: "Ark", m: "Noah built a boat big enough for his family and the animals. Genesis 6 to 9.", s: "scripture" },
    { w: "Rainbow", m: "After the flood, God set a rainbow in the sky as a promise sign. Genesis 9.", s: "scripture" },
    { w: "Ladder", m: "Jacob dreamed of a ladder to heaven with angels going up and down. Genesis 28.", s: "scripture" },
    { w: "Burning bush", m: "God spoke to Moses from a bush that burned but did not burn up. Exodus 3.", s: "scripture" },
    { w: "Stone tablets", m: "God gave Moses the Ten Commandments on Mount Sinai. Exodus 20.", s: "scripture" },
    { w: "Sling", m: "David, a shepherd boy, faced the giant Goliath with a sling and a stone. 1 Samuel 17.", s: "scripture" },
    { w: "Lion", m: "Daniel kept praying when it was against the law, and spent a night in the lions' den. Daniel 6.", s: "scripture" },
    { w: "Large fish", m: "Jonah was swallowed by a large fish. The book never says whale. Jonah 1 and 2.", s: "scripture" },
    { w: "Manger", m: "Mary laid the newborn Jesus in a manger, a feeding trough for animals. Luke 2.", s: "scripture" },
    { w: "Star", m: "Wise men followed a star to find the child Jesus. Matthew 2.", s: "scripture" },
    { w: "Fishing net", m: "Jesus called fishermen to follow him and said he would make them fish for people. Mark 1.", s: "scripture" },
    { w: "Loaves and fish", m: "Jesus fed a crowd of thousands with five loaves and two fish. John 6.", s: "scripture" },
    { w: "Boat in a storm", m: "Jesus slept in a boat while a storm raged, then calmed the wind and the waves. Mark 4.", s: "scripture" },
    { w: "Donkey", m: "On Palm Sunday Jesus rode into Jerusalem on a donkey, not a war horse. Matthew 21.", s: "scripture" },
    { w: "Empty tomb", m: "On Easter morning the women found the stone rolled away and the tomb empty. Luke 24.", s: "scripture" },
    { w: "Tongues of fire", m: "At Pentecost something like flames rested on the disciples and they spoke in many languages. Acts 2.", s: "scripture" }
  ] },
  { id: "church", name: "In church", line: "Things you see on a Sunday.", color: "#5b2a54", soft: "#f3ecf2", items: [
    { w: "Altar", m: "The table at the front where the bread and wine are set for Communion." },
    { w: "Font", m: "The bowl or pool of water where people are baptized. Often near the door, because baptism is how people enter the church." },
    { w: "Pulpit", m: "The raised stand where the sermon is preached." },
    { w: "Candle", m: "Candles on the altar mark Jesus as the light of the world. A tall paschal candle is lit at Easter and at baptisms and funerals." },
    { w: "Hymnal", m: "The book of hymns and the order of worship. Many Lutheran churches use the red Evangelical Lutheran Worship book." },
    { w: "Offering plate", m: "A plate or basket passed down the row for gifts. You never have to put anything in. Just pass it on." },
    { w: "Stole", m: "The long strip of colored cloth a pastor wears over the shoulders. Its color follows the church season." },
    { w: "Steeple", m: "The tower on many church buildings, often with a bell and a cross on top." },
    { w: "Pew", m: "The long wooden benches people sit on. You can sit anywhere." },
    { w: "Chalice", m: "The cup used for the wine at Communion." },
    { w: "Organ", m: "The big instrument with pipes that leads the singing in many churches. Others use a piano, guitars, or a band." },
    { w: "Bell", m: "Many churches ring a bell before worship, and some ring it during the Lord's Prayer." },
    { w: "Handshake", m: "During the peace, people turn to each other and say, Peace be with you. A wave or a nod is fine too." },
    { w: "Bulletin", m: "The paper handed out at the door that lists everything in order, so you always know what comes next." },
    { w: "Kneeling", m: "Some people kneel to pray or to receive Communion. Sitting or standing is always fine." },
    { w: "Cross", m: "The sign of Jesus' death and resurrection. It is on the altar, on the wall, and traced on your forehead at baptism." }
  ] },
  { id: "year", name: "The church year", line: "Wreaths, ashes, palms, and the colors.", color: "#6e4d9e", soft: "#eadcf0", items: [
    { w: "Advent wreath", m: "Four candles, one lit each Sunday before Christmas. Many churches add a white Christ candle in the middle.", s: "churchyear" },
    { w: "Blue", m: "The color of Advent in many Lutheran churches: the color of hope and of the sky before dawn.", s: "churchyear" },
    { w: "Shepherd", m: "Shepherds were the first to hear that Jesus was born. Luke 2.", s: "churchyear" },
    { w: "Three gifts", m: "At Epiphany, January 6, the church remembers the wise men and their gifts of gold, frankincense, and myrrh.", s: "churchyear" },
    { w: "Ashes", m: "On Ash Wednesday a cross of ashes is traced on the forehead. Lent begins.", s: "churchyear" },
    { w: "Purple", m: "The color of Lent, forty days of getting ready for Easter, not counting Sundays.", s: "churchyear" },
    { w: "Palm branch", m: "On Palm Sunday people wave palm branches as Jesus rides into Jerusalem.", s: "churchyear" },
    { w: "Washing feet", m: "On Maundy Thursday some churches wash feet, as Jesus did for his disciples. John 13.", s: "churchyear" },
    { w: "Crown of thorns", m: "On Good Friday the church remembers Jesus' death on the cross.", s: "churchyear" },
    { w: "Butterfly", m: "A picture of Easter: new life out of what looked like an end.", s: "churchyear" },
    { w: "Lily", m: "White lilies fill many churches at Easter. White is the color of Christmas and Easter.", s: "churchyear" },
    { w: "Dove", m: "A picture of the Holy Spirit, who came down like a dove at Jesus' baptism.", s: "churchyear" },
    { w: "Red", m: "The color of Pentecost, for the Holy Spirit's fire, and of Reformation Day.", s: "churchyear" },
    { w: "Green", m: "The color of the long growing season after Pentecost, and of the weeks after Epiphany.", s: "churchyear" },
    { w: "Calendar", m: "The church year starts on the first Sunday of Advent, four Sundays before Christmas.", s: "churchyear" }
  ] },
  { id: "picture", name: "Picture words", line: "Shepherd, vine, door, rock. Pictures the Bible uses for God and for us.", color: "#2e7d6e", soft: "#dcf0ea", items: [
    { w: "Shepherd", m: "The Lord is my shepherd, says Psalm 23. Jesus calls himself the good shepherd, who knows his sheep by name. John 10." },
    { w: "Lamb", m: "Lamb of God is a name for Jesus: the one who gives himself for the world. John 1." },
    { w: "Light", m: "Jesus said, I am the light of the world. Christians are called to let their light shine. Matthew 5." },
    { w: "Bread", m: "Jesus said, I am the bread of life. Daily bread in the Lord's Prayer means everything we need to live. John 6." },
    { w: "Vine", m: "Jesus said, I am the vine, you are the branches. Stay connected and you bear fruit. John 15." },
    { w: "Door", m: "Jesus said, I am the door. Through him the sheep come in and go out and find pasture. John 10." },
    { w: "Rock", m: "The wise builder builds on rock. Jesus called Simon Peter the rock. Matthew 7 and 16." },
    { w: "Keys", m: "The keys stand for forgiveness: the church's job of announcing that sins are forgiven. Matthew 16." },
    { w: "Seed", m: "Jesus told a story about a sower throwing seed on different kinds of soil. The seed is God's word. Mark 4." },
    { w: "Salt", m: "You are the salt of the earth, Jesus told his followers. Salt keeps food good and brings out its taste. Matthew 5." },
    { w: "Water", m: "Jesus offered living water to a woman at a well. In baptism, plain water joined to God's promise gives new life. John 4." },
    { w: "Anchor", m: "Hope is an anchor for the soul, says Hebrews 6. The anchor was an early Christian symbol." },
    { w: "Fish", m: "Early Christians drew a fish as a secret sign. The Greek letters for fish spell Jesus Christ, God's Son, Savior." },
    { w: "Armor", m: "Put on the whole armor of God, says Ephesians 6: truth, faith, peace, salvation, and the word." },
    { w: "Mustard seed", m: "The kingdom of God is like a mustard seed, the smallest seed that grows into a big shrub. Mark 4." },
    { w: "Lost sheep", m: "A shepherd leaves ninety-nine sheep to find one that is lost. That is how God looks for us. Luke 15." }
  ] }
];
