/* ============================================================
   LUTHER'S WORLD · TIMELINE SORT (the cards)
   Every card comes from timeline.html, same wording and dates.
   k = sort key (years; BC is negative), y = date shown, t = event,
   a = the Timeline section it belongs to. Cards that share a shown
   date are never dealt into the same round.
   ============================================================ */
var LW_TL_DECKS=[
{
"id": "luther",
"t": "Luther's life",
"d": "From a miner's family in Eisleben to the last trip home.",
"anchor": "luther",
"cards": [
{
"k": 1483,
"y": "1483",
"t": "Martin is born in Eisleben and baptized the next day",
"a": "luther-young"
},
{
"k": 1484,
"y": "1484",
"t": "The family moves to Mansfeld",
"a": "luther-young"
},
{
"k": 1497,
"y": "1497",
"t": "Sent away to school, later in Eisenach",
"a": "luther-young"
},
{
"k": 1501,
"y": "1501",
"t": "Starts at the University of Erfurt",
"a": "luther-monk"
},
{
"k": 1505,
"y": "1505",
"t": "Caught in a lightning storm, he vows to become a monk",
"a": "luther-monk"
},
{
"k": 1507,
"y": "1507",
"t": "Becomes a priest",
"a": "luther-monk"
},
{
"k": 1510,
"y": "About 1510",
"t": "Travels to Rome on business for his order",
"a": "luther-monk"
},
{
"k": 1512,
"y": "1512",
"t": "Becomes a professor in Wittenberg",
"a": "luther-debate"
},
{
"k": 1517,
"y": "1517",
"t": "Sends out the Ninety-Five Theses",
"a": "luther-debate"
},
{
"k": 1520,
"y": "1520",
"t": "Writes that all baptized Christians are priests",
"a": "luther-debate"
},
{
"k": 1521,
"y": "1521",
"t": "Stands before the emperor at Worms",
"a": "luther-debate"
},
{
"k": 1522,
"y": "1522",
"t": "His German New Testament is printed",
"a": "luther-hidden"
},
{
"k": 1523,
"y": "1523",
"t": "Katharina and eleven other nuns escape their convent",
"a": "luther-hidden"
},
{
"k": 1525,
"y": "1525",
"t": "Martin and Katharina marry",
"a": "luther-hidden"
},
{
"k": 1526,
"y": "1526",
"t": "A German order of worship",
"a": "luther-hidden"
},
{
"k": 1529,
"y": "1529",
"t": "The Small Catechism is printed",
"a": "luther-teacher"
},
{
"k": 1530,
"y": "1530",
"t": "The Augsburg Confession is read to the emperor",
"a": "luther-teacher"
},
{
"k": 1534,
"y": "1534",
"t": "His full German Bible is printed",
"a": "luther-teacher"
},
{
"k": 1546,
"y": "1546",
"t": "Dies in Eisleben, the town where he was born",
"a": "luther-teacher"
}
]
},
{
"id": "church",
"t": "The church through time",
"d": "Two thousand years, from Pentecost to today.",
"anchor": "church",
"cards": [
{
"k": 30,
"y": "About AD 30",
"t": "The Holy Spirit comes at Pentecost",
"a": "church-first"
},
{
"k": 55,
"y": "50s",
"t": "Paul writes his letters, the oldest writings in the New Testament",
"a": "church-first"
},
{
"k": 70,
"y": "About 70",
"t": "The Gospel of Mark is written",
"a": "church-first"
},
{
"k": 313,
"y": "313",
"t": "Emperor Constantine makes Christianity legal",
"a": "church-creeds"
},
{
"k": 325,
"y": "325",
"t": "The Council of Nicaea writes the first form of the Nicene Creed",
"a": "church-creeds"
},
{
"k": 400,
"y": "About 400",
"t": "Jerome translates the Bible into Latin",
"a": "church-creeds"
},
{
"k": 1054,
"y": "1054",
"t": "The church in the East and the West split apart",
"a": "church-middle"
},
{
"k": 1385,
"y": "1380s",
"t": "The first full Bible in English, copied by hand",
"a": "church-middle"
},
{
"k": 1455,
"y": "About 1455",
"t": "Gutenberg prints a Bible",
"a": "church-middle"
},
{
"k": 1517,
"y": "1517",
"t": "Luther's Ninety-Five Theses",
"a": "church-reformation"
},
{
"k": 1530,
"y": "1530",
"t": "The Augsburg Confession",
"a": "church-reformation"
},
{
"k": 1536,
"y": "1536",
"t": "William Tyndale, who translated the Bible into English, is executed",
"a": "church-reformation"
},
{
"k": 1638,
"y": "1638",
"t": "Swedish Lutherans settle along the Delaware River",
"a": "church-america"
},
{
"k": 1742,
"y": "1742",
"t": "Henry Melchior Muhlenberg arrives in Pennsylvania",
"a": "church-america"
},
{
"k": 1748,
"y": "1748",
"t": "The first Lutheran synod in America",
"a": "church-america"
},
{
"k": 1832,
"y": "1832",
"t": "Jehu Jones becomes the first Black Lutheran pastor in America",
"a": "church-america"
},
{
"k": 1945,
"y": "1945",
"t": "Dietrich Bonhoeffer, a pastor who resisted the Nazis, is executed",
"a": "church-today"
},
{
"k": 1970,
"y": "1970",
"t": "The first women pastors in churches that later formed the ELCA",
"a": "church-today"
},
{
"k": 1988,
"y": "1988",
"t": "The ELCA begins",
"a": "church-today"
},
{
"k": 1999,
"y": "1999",
"t": "Lutherans and Catholics sign a joint statement on grace and faith",
"a": "church-today"
}
]
},
{
"id": "bible",
"t": "The Bible's story",
"d": "From King David to the first churches. Early Bible dates are estimates.",
"anchor": "bible",
"cards": [
{
"k": -1000,
"y": "About 1000 BC",
"t": "David becomes king",
"a": "bible-kings"
},
{
"k": -960,
"y": "About 960 BC",
"t": "Solomon builds the temple",
"a": "bible-kings"
},
{
"k": -930,
"y": "About 930 BC",
"t": "The kingdom splits in two",
"a": "bible-kings"
},
{
"k": -722,
"y": "722 BC",
"t": "Assyria conquers the northern kingdom",
"a": "bible-kings"
},
{
"k": -587,
"y": "587 BC",
"t": "Babylon destroys Jerusalem and the temple",
"a": "bible-kings"
},
{
"k": -538,
"y": "538 BC",
"t": "The first people return home from exile",
"a": "bible-exile"
},
{
"k": -515,
"y": "About 515 BC",
"t": "The temple is rebuilt",
"a": "bible-exile"
},
{
"k": -5,
"y": "About 6 to 4 BC",
"t": "Jesus is born in Bethlehem",
"a": "bible-jesus"
},
{
"k": 28,
"y": "About AD 28",
"t": "Jesus begins teaching",
"a": "bible-jesus"
},
{
"k": 30,
"y": "About AD 30",
"t": "The cross and the empty tomb",
"a": "bible-jesus"
},
{
"k": 40,
"y": "About AD 30",
"t": "Pentecost",
"a": "bible-church"
},
{
"k": 55,
"y": "50s",
"t": "Paul writes his letters",
"a": "bible-church"
},
{
"k": 70,
"y": "About 70",
"t": "The Gospel of Mark is written",
"a": "bible-church"
}
]
}
];
