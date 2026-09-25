/* ============================================================
   LUTHER'S WORLD · CHURCH WORDS (one glossary for the whole site)
   Used by words.html, the What to Expect page, and the tap-to-explain
   words inside Learn the Faith.

   HOW EACH ENTRY IS WRITTEN (keep every new entry the same way):
   t   the word or phrase
   c   category id (see LW_GLOSS_CATS)
   m   what it means: plain, literal, one or two short sentences
   n   what it does NOT mean: only when a literal reading could
       confuse or scare someone. State it calmly and plainly.
   w   where you will run into it (optional)
   k   other forms to match in text, lowercase (optional)
   a   1 = tappable inside Learn the Faith catechism text. Old words
       and picture words are always tappable; keep "a" for rare,
       specific words so the text doesn't fill up with links.
   Voice rules: 8th-grade words, short sentences, no idioms or
   metaphors inside the explanation, no em dashes, no jokes that
   could be read literally. Describe what Lutherans teach or what
   many churches do; never argue with other churches.
   ============================================================ */
var LW_GLOSS_CATS = [
  ["god", "God and Jesus"],
  ["picture", "Picture words"],
  ["old", "Old words"],
  ["worship", "In worship"],
  ["gifts", "Baptism, communion, and big ideas"],
  ["year", "The church year"],
  ["bible", "The Bible"],
  ["history", "Luther and history"]
];

var LW_GLOSSARY = [
  /* ---------- God and Jesus ---------- */
  { t: "Trinity", c: "god", m: "The Christian teaching that there is one God in three persons: the Father, the Son, and the Holy Spirit.", n: "It doesn't mean three gods. Christians believe in one God.", w: "The creeds, Baptism, the blessing at the end of worship" },
  { t: "God the Father", c: "god", m: "A way to say God made us and loves and cares for us like the best parent.", n: "It doesn't mean God is a man or has a body.", w: "The Lord's Prayer, the creeds" },
  { t: "Son of God", c: "god", m: "A name for Jesus. Christians believe Jesus is God, and also fully human.", n: "It doesn't mean God had a baby the way people do.", w: "The creeds, the Gospels" },
  { t: "Holy Spirit", c: "god", m: "God, present with us now. The Holy Spirit helps people trust God and keeps the church together.", n: "Older books say Holy Ghost. It is not a scary ghost.", w: "The creeds, Baptism, Pentecost" },
  { t: "Holy Ghost", c: "god", a: 1, k: ["holy ghost"], m: "An older name for the Holy Spirit. Ghost used to mean spirit.", n: "It is not a ghost like in a story about haunted houses.", w: "Luther's Small Catechism in older English" },
  { t: "Christ", c: "god", m: "Greek for anointed one. It means the king God promised. It is a title, like saying Jesus the King.", n: "It isn't Jesus' last name.", w: "Everywhere in church" },
  { t: "Messiah", c: "god", m: "Hebrew for anointed one: the king God promised to send. Christians believe Jesus is the Messiah.", w: "The Old Testament, the Gospels, Advent" },
  { t: "Lord", c: "god", m: "A title that means the one in charge. Christians use it for God and for Jesus.", w: "Prayers, the creeds, hymns" },
  { t: "Almighty", c: "god", a: 1, k: ["almighty"], m: "All-powerful. Nothing is beyond God's reach.", w: "The creeds" },
  { t: "Begotten", c: "god", a: 1, k: ["begotten", "only-begotten"], m: "Born from, not made. The creeds use it to say Jesus shares God's own being.", n: "It doesn't mean Jesus had a beginning like a baby does.", w: "The Nicene Creed, Luther's explanation of the Second Article" },
  { t: "Incarnate", c: "god", a: 1, k: ["incarnate", "incarnation"], m: "Made flesh. It means God became a real human being in Jesus.", w: "The Nicene Creed, Christmas" },
  { t: "Lamb of God", c: "god", a: 1, k: ["lamb of god"], m: "A name for Jesus. In the Bible, lambs were offered to God, so it is a picture of Jesus giving his life for us.", n: "It doesn't mean Jesus is a sheep.", w: "A song sung before communion in many churches" },
  { t: "Redeemer", c: "god", a: 1, k: ["redeemed", "redeem"], m: "Someone who pays to set another person free. Christians call Jesus the Redeemer because he frees us from sin and death.", w: "Luther's explanation of the Second Article" },
  { t: "Grace", c: "god", k: ["grace"], m: "God's love and help that you don't earn. It is a gift.", n: "It isn't a reward for being good.", w: "Everywhere in Lutheran teaching" },
  { t: "Mercy", c: "god", k: ["mercy"], m: "Kindness to someone who is hurting or who did wrong, instead of punishment.", w: "Lord, have mercy; the Psalms" },
  { t: "Glory", c: "god", k: ["glory"], m: "Greatness and honor that belong to God. Giving God glory means praising God.", w: "The Lord's Prayer, hymns" },

  /* ---------- Picture words ---------- */
  { t: "Body and blood", c: "picture", k: ["body and blood"], m: "The bread and wine at communion. Lutherans believe it is real bread and wine, and Jesus is truly there too, giving himself to you.", n: "Nobody is being hurt. People are eating bread and drinking wine or juice.", w: "Communion, Luther's Small Catechism" },
  { t: "Born again", c: "picture", k: ["born again", "born of water"], m: "A picture of the new life God gives. Lutherans connect it with Baptism.", n: "Nobody is being born again as a baby.", w: "John 3, conversations about faith" },
  { t: "Kingdom of God", c: "picture", k: ["kingdom of god", "thy kingdom"], m: "Wherever God's love is in charge.", n: "It isn't a country on a map.", w: "The Lord's Prayer, the Gospels" },
  { t: "Heaven", c: "picture", k: ["heaven"], m: "Being with God. The Bible uses pictures to describe it, like a city or a feast.", n: "It isn't a place up in the clouds that an airplane could reach.", w: "The Lord's Prayer, the creeds" },
  { t: "Descended to the dead", c: "picture", k: ["descended to the dead", "descended into hell"], m: "A line in the Apostles' Creed. Christians explain it in different ways. Many say it means Jesus really died, the way people die.", w: "The Apostles' Creed" },
  { t: "Right hand of God", c: "picture", k: ["right hand"], m: "A picture that means Jesus shares God's power and honor.", n: "It isn't about which side of a chair Jesus sits on.", w: "The creeds" },
  { t: "Sheep and shepherd", c: "picture", k: ["shepherd"], m: "A picture: Jesus cares for people the way a good shepherd cares for sheep. Pastor comes from the word for shepherd.", n: "People are not sheep.", w: "Psalm 23, John 10" },
  { t: "Light of the world", c: "picture", m: "A name Jesus used for himself. It means he shows people the way to God, the way light helps you see.", n: "Jesus isn't a lamp.", w: "John 8, Epiphany" },
  { t: "Bread of life", c: "picture", m: "A name Jesus used for himself. It means he gives what people need to live with God.", n: "Jesus isn't food from a bakery.", w: "John 6" },
  { t: "Old Adam", c: "picture", k: ["old adam"], m: "Luther's name for the part of us that wants to do wrong. Adam was the first person in the Bible.", n: "It isn't an old man named Adam.", w: "Luther's Small Catechism on Baptism" },
  { t: "Drowned", c: "picture", k: ["drowned"], m: "Luther says the old Adam in us should be drowned every day. He means turning away from wrong and starting fresh, remembering our Baptism.", n: "Nobody is being put under water or hurt.", w: "Luther's Small Catechism on Baptism" },
  { t: "The Word", c: "picture", m: "Can mean the Bible, God's promises spoken out loud, or Jesus himself. John's Gospel calls Jesus the Word.", w: "Sermons, John 1" },
  { t: "Keys", c: "picture", k: ["office of the keys", "keys"], m: "Jesus gave his followers the power to forgive sins in his name. The church calls this the keys, because forgiveness opens a way back to God.", n: "They aren't real metal keys.", w: "Confession and forgiveness" },
  { t: "Washed", c: "picture", k: ["washing"], m: "A picture of Baptism. The water is real. The cleaning it talks about is God forgiving us.", w: "Baptism" },
  { t: "A mighty fortress", c: "picture", k: ["mighty fortress"], m: "The first line of Luther's best-known hymn, based on Psalm 46. A fortress is a strong castle that keeps people safe. The hymn uses it as a picture of God.", w: "Hymns, Reformation Day" },
  { t: "Take up your cross", c: "picture", m: "Jesus' words for following him even when it is hard.", n: "Nobody has to carry a real cross.", w: "The Gospels" },

  /* ---------- Old words (older English, mostly from Luther's Small Catechism) ---------- */
  { t: "Hallowed", c: "old", k: ["hallowed"], m: "An old word for holy. Hallowed be thy name means may your name be treated as holy.", w: "The Lord's Prayer" },
  { t: "Trespasses", c: "old", k: ["trespasses", "trespass"], m: "An old word for sins, the wrong things we do and the good things we fail to do.", n: "Nobody is walking on someone's lawn.", w: "The Lord's Prayer" },
  { t: "Thy, thee, thine", c: "old", k: ["thy", "thine", "thee"], m: "Old ways to say your and you. People used them when talking to someone close.", n: "They aren't fancier or holier words. They are just old.", w: "The Lord's Prayer, old hymns" },
  { t: "Art", c: "old", k: ["who art"], m: "An old word for are. Who art in heaven means who are in heaven.", n: "It has nothing to do with drawing or painting.", w: "The Lord's Prayer" },
  { t: "Fear God", c: "old", k: ["fear and love god", "fear, love, and trust"], m: "In Luther's catechism, fear means awe and deep respect.", n: "It doesn't mean being scared of God.", w: "Luther's explanation of every commandment" },
  { t: "Sanctify", c: "old", k: ["sanctified", "sanctifies", "sanctify"], m: "To make holy, or to set apart for God. Luther says the Holy Spirit does this.", w: "Luther's explanation of the Third Article" },
  { t: "Remission", c: "old", k: ["remission"], m: "An old word for forgiveness. Remission of sins means sins are forgiven.", n: "It isn't the medical word about an illness getting better.", w: "Communion, the Small Catechism" },
  { t: "Covet", c: "old", k: ["covet"], m: "To want something that belongs to someone else so much that it pulls you toward taking it.", w: "The Ninth and Tenth Commandments" },
  { t: "False witness", c: "old", k: ["false witness", "false testimony"], m: "Lying about someone, especially in a way that hurts them.", w: "The Eighth Commandment" },
  { t: "Contrition", c: "old", k: ["contrition"], m: "Real sorrow for something you did wrong.", w: "Luther's Small Catechism on Baptism" },
  { t: "Righteousness", c: "old", k: ["righteousness", "righteous"], m: "Being right with God. Lutherans teach it is a gift God gives through Jesus.", w: "Paul's letters, the Second Article" },
  { t: "Blessedness", c: "old", k: ["blessedness"], m: "Deep happiness and peace that come from God.", w: "Luther's explanation of the Second Article" },
  { t: "Temptation", c: "old", k: ["temptation"], m: "A pull toward doing something wrong.", w: "The Lord's Prayer" },
  { t: "Evil", c: "old", k: ["evil"], m: "Everything that hurts people and goes against God: sin, harm, and suffering. Deliver us from evil asks God to keep us safe from it.", w: "The Lord's Prayer" },
  { t: "Daily bread", c: "old", k: ["daily bread"], m: "Luther says it means everything we need for life: food, home, family, work, good weather, peace, and more.", n: "It means much more than bread.", w: "The Lord's Prayer" },
  { t: "Comprehended", c: "old", k: ["comprehended"], m: "An old word for included or held inside. Water comprehended in God's command means water that comes with God's command.", n: "It doesn't mean understood, the way it's used today.", w: "Luther's Small Catechism on Baptism" },
  { t: "Instituted", c: "old", k: ["instituted"], m: "Started or set up. Luther says Jesus himself instituted the Lord's Supper.", w: "Luther's Small Catechism on the Lord's Supper" },
  { t: "Worthy", c: "old", k: ["worthily", "worthiness"], m: "Ready and fit to receive something. Luther says the person who trusts Jesus' words, given and shed for you, is worthy to receive communion.", n: "It doesn't mean you have to be good enough first.", w: "Luther's Small Catechism on the Lord's Supper" },
  { t: "Signify", c: "old", k: ["signify", "signifies"], m: "To mean, or to point to something.", w: "Luther's Small Catechism on Baptism" },
  { t: "Thereto", c: "old", k: ["thereto"], m: "An old word for to that. In addition thereto means in addition to that.", w: "Luther's explanation of the First Article" },
  { t: "Homestead", c: "old", k: ["homestead"], m: "A house and the land around it.", w: "Luther's explanation of the First Article" },
  { t: "Yonder", c: "old", k: ["yonder"], m: "An old word for over there. Yonder in eternity means in the life to come with God.", w: "Luther's explanation of the Second Petition" },
  { t: "Verily", c: "old", k: ["verily"], m: "An old word for truly.", w: "Old Bible translations, prayers" },
  { t: "Livest and reignest", c: "old", k: ["livest", "reignest"], m: "Old ways to say lives and reigns. People used them when praying to God.", w: "Old prayers" },
  { t: "Best construction", c: "old", k: ["best construction"], m: "Luther says to put the best construction on everything. It means to explain what others do in the kindest way you honestly can.", n: "Nobody is building anything.", w: "The Eighth Commandment" },
  { t: "Esteem", c: "old", k: ["esteem"], m: "Respect and value. To hold someone in esteem means to honor them.", w: "The Fourth Commandment" },
  { t: "Slander", c: "old", k: ["slander", "defame"], m: "Telling lies or spreading stories that hurt someone's good name. Defame means the same thing.", w: "The Eighth Commandment" },
  { t: "Witchcraft", c: "old", k: ["witchcraft"], m: "Trying to use magic or secret powers. Luther lists it as one way people misuse God's name.", w: "The Second Commandment" },
  { t: "Petition", c: "old", k: ["petition", "petitions"], m: "A request. Luther divides the Lord's Prayer into seven petitions, one for each thing we ask.", w: "The Lord's Prayer" },
  { t: "Adultery", c: "old", k: ["adultery"], m: "Breaking the promise of marriage by being unfaithful to your husband or wife.", w: "The Sixth Commandment" },
  { t: "Chaste", c: "old", k: ["chaste"], m: "Pure and respectful. In Luther's catechism it means honoring your own body and other people's, and keeping the promises you make in relationships.", w: "The Sixth Commandment" },
  { t: "Brake", c: "old", m: "An old way to write broke. He brake it means he broke the bread.", n: "It has nothing to do with stopping a car.", w: "Luther's Small Catechism on the Lord's Supper" },
  { t: "Supped", c: "old", k: ["supped"], m: "An old word for ate supper.", w: "Luther's Small Catechism on the Lord's Supper" },

  /* ---------- In worship ---------- */
  { t: "Liturgy", c: "worship", m: "The order of worship: the parts of the service and the words people say or sing together.", w: "Every service" },
  { t: "Invocation", c: "worship", m: "Calling on God's name at the start of worship, often in the name of the Father, and of the Son, and of the Holy Spirit.", w: "The start of many services" },
  { t: "Confession and forgiveness", c: "worship", m: "Near the start of many services, everyone tells God they have sinned. Then the one leading worship announces that God forgives them.", w: "The start of many services" },
  { t: "Lord, have mercy", c: "worship", k: ["kyrie"], m: "A short prayer asking for God's help and kindness. Its old Greek name is Kyrie.", w: "Sung near the start of many services" },
  { t: "Gloria", c: "worship", m: "Latin for glory. A song of praise sung near the start of many services.", w: "Many services, except in Advent and Lent" },
  { t: "Alleluia", c: "worship", m: "Hebrew for praise the Lord. Many churches don't say it during Lent, then say it loudly at Easter.", w: "Songs, Easter" },
  { t: "Amen", c: "worship", k: ["amen"], m: "Means yes, it's true. It's how people agree with a prayer.", w: "The end of every prayer" },
  { t: "Lectionary", c: "worship", m: "A list of Bible readings for each Sunday that repeats every few years.", w: "The Word part of the service" },
  { t: "Sermon", c: "worship", m: "A talk that explains the Bible readings and shares God's promises.", w: "After the readings" },
  { t: "Creed", c: "worship", m: "From the Latin for I believe. A short statement of what Christians believe. The Apostles' Creed and the Nicene Creed are the ones you'll hear most.", w: "After the sermon in many services" },
  { t: "Peace be with you", c: "worship", m: "A greeting people share with each other. Many people answer, And also with you.", n: "It isn't a question.", w: "Before communion in many churches" },
  { t: "Offering", c: "worship", m: "Gifts people give to support the church and help others.", n: "You never have to give to belong.", w: "Often just before communion" },
  { t: "Benediction", c: "worship", m: "A blessing spoken at the end of the service.", w: "The end of the service" },
  { t: "Hymn", c: "worship", m: "A song of worship that everyone sings together.", w: "The whole service" },
  { t: "Doxology", c: "worship", m: "A short song or prayer of praise to God.", w: "Often after the offering" },
  { t: "Sanctuary", c: "worship", m: "The main room where people worship. It can also mean a safe place.", w: "The church building" },
  { t: "Altar", c: "worship", m: "The table at the front where the bread and wine are set out.", w: "The front of the sanctuary" },
  { t: "Font", c: "worship", m: "The bowl or pool that holds the water for Baptism.", n: "It isn't a style of letters.", w: "Often near the entrance or the front" },
  { t: "Pulpit", c: "worship", m: "The raised stand where the sermon is often preached.", w: "The front of the sanctuary" },
  { t: "Paraments", c: "worship", m: "The colored cloths on the altar and pulpit. The color shows the season of the church year.", w: "The front of the sanctuary" },
  { t: "Narthex", c: "worship", m: "The entry area of a church, before the main room.", w: "The church building" },

  /* ---------- Baptism, communion, and big ideas ---------- */
  { t: "Sacrament", c: "gifts", a: 1, k: ["sacrament"], m: "A holy act Jesus commanded, joined to something you can see and touch, with God's promise attached. Lutherans usually count two: Baptism and the Lord's Supper.", w: "Baptism and communion" },
  { t: "Baptism", c: "gifts", k: ["baptism", "baptized"], m: "Water and God's word. God makes a promise to the person being baptized and welcomes them into God's family. Lutherans baptize people of any age.", w: "The font, the start of Christian life" },
  { t: "Communion", c: "gifts", k: ["lord's supper", "sacrament of the altar", "eucharist"], m: "The meal Jesus gave his friends: bread and wine. It is also called the Lord's Supper, the Eucharist, and the Sacrament of the Altar.", w: "Many services" },
  { t: "Real presence", c: "gifts", m: "Lutherans teach that Jesus is truly there in the bread and wine of communion. The bread is still bread and the wine is still wine.", w: "Communion" },
  { t: "Absolution", c: "gifts", a: 1, k: ["absolution"], m: "The announcement that God forgives your sins.", w: "Confession and forgiveness" },
  { t: "Confession", c: "gifts", k: ["confession"], m: "Telling God honestly what you have done wrong. It can be done together in worship or in private.", n: "In the Lutheran church, Confession can also mean a statement of what the church believes, like the Augsburg Confession.", w: "Worship, the Small Catechism" },
  { t: "Faith", c: "gifts", k: ["faith"], m: "Trusting God. Lutherans teach that faith itself is a gift from the Holy Spirit.", n: "It isn't the same as being sure about every question.", w: "Everywhere" },
  { t: "Sin", c: "gifts", k: ["sin", "sins"], m: "Anything that breaks trust with God or hurts other people, in what we think, say, or do.", w: "Confession, the commandments" },
  { t: "Repentance", c: "gifts", k: ["repentance", "repent"], m: "Turning around: being sorry for wrong and turning back to God.", w: "Lent, Luther's Ninety-Five Theses" },
  { t: "Law and Gospel", c: "gifts", m: "Two ways God speaks. The Law shows what God wants and where we fall short. The Gospel is the good news of what God gives us in Jesus.", w: "Lutheran preaching and teaching" },
  { t: "Justification", c: "gifts", m: "Being made right with God. Lutherans teach it happens by God's grace, through faith in Jesus, and not by what we earn.", w: "The heart of the Reformation" },
  { t: "Saints", c: "gifts", k: ["saints"], m: "In the Bible, all of God's people. That includes you.", n: "You don't have to be perfect to be a saint.", w: "The creeds, All Saints Day" },
  { t: "Communion of saints", c: "gifts", a: 1, k: ["communion of saints"], m: "All of God's people, living and dead, joined together in Christ.", w: "The Apostles' Creed" },
  { t: "Catholic", c: "gifts", a: 1, k: ["catholic"], m: "Small c. It means universal: the whole church, everywhere, in every time. It includes Lutherans.", n: "In the creed, it doesn't mean only the Roman Catholic Church.", w: "The creeds" },
  { t: "Resurrection of the body", c: "gifts", a: 1, k: ["resurrection of the body"], m: "The promise that God will raise the dead to new life, the way Jesus rose on Easter.", w: "The Apostles' Creed, funerals" },
  { t: "Vocation", c: "gifts", m: "Your calling: the ways you serve God and your neighbors in daily life, at home, school, and work.", n: "It means more than a job. Every Christian has one, including kids and students.", w: "Called and Sent" },
  { t: "Catechism", c: "gifts", m: "A short book that teaches the basics of the faith with questions and answers. Luther wrote the Small Catechism in 1529 for families to use at home.", w: "Study, confirmation" },
  { t: "Confirmation", c: "gifts", k: ["affirmation of baptism"], m: "A time of learning, often for young teens, that ends with a service where you say yes to the promises made at your Baptism. The ELCA calls that service Affirmation of Baptism.", w: "Confirmation class" },
  { t: "Sponsor", c: "gifts", k: ["godparent"], m: "A person who promises to help someone grow in faith after their Baptism. Also called a godparent.", w: "Baptism" },

  /* ---------- The church year ---------- */
  { t: "Church year", c: "year", m: "A calendar of seasons that walks through the story of Jesus every year.", w: "Colors in the sanctuary" },
  { t: "Advent", c: "year", m: "The four weeks before Christmas. A time of waiting and getting ready. Many churches use blue, and some use purple.", w: "Late November and December" },
  { t: "Christmas", c: "year", m: "The celebration of Jesus' birth. In the church it lasts twelve days, not one.", w: "December 25 to January 5" },
  { t: "Epiphany", c: "year", m: "From the Greek for showing. It celebrates Jesus being shown to the whole world, starting with the wise men.", w: "January 6 and the weeks after" },
  { t: "Lent", c: "year", m: "Forty days of getting ready for Easter, not counting Sundays. Often marked with purple.", w: "Late winter and spring" },
  { t: "Ash Wednesday", c: "year", m: "The first day of Lent. In many churches, a cross of ashes is marked on people's foreheads.", n: "The ashes wash off. They are a reminder, not a punishment.", w: "The start of Lent" },
  { t: "Holy Week", c: "year", m: "The week before Easter, starting with Palm Sunday.", w: "The last week of Lent" },
  { t: "Maundy Thursday", c: "year", m: "The Thursday before Easter, when Jesus shared the Last Supper. Maundy comes from the Latin for commandment.", w: "Holy Week" },
  { t: "Good Friday", c: "year", m: "The day Christians remember Jesus' death on the cross.", n: "It's called good because of what Jesus did for us, even though it is a sad day.", w: "Holy Week" },
  { t: "Easter", c: "year", m: "The celebration of Jesus rising from the dead. In the church it lasts fifty days.", w: "Spring" },
  { t: "Pentecost", c: "year", m: "From the Greek for fiftieth. The day the Holy Spirit came, fifty days after Easter. Many churches use red.", w: "Late spring" },
  { t: "Reformation Day", c: "year", m: "October 31. It remembers the day in 1517 when Luther sent out his Ninety-Five Theses.", w: "Late October" },

  /* ---------- The Bible ---------- */
  { t: "Scripture", c: "bible", k: ["scripture", "scriptures"], m: "Another word for the Bible.", w: "Everywhere" },
  { t: "Old Testament", c: "bible", m: "The first part of the Bible, written mostly in Hebrew before Jesus was born.", n: "Old doesn't mean out of date. Christians read it as God's word too.", w: "The first reading on many Sundays" },
  { t: "New Testament", c: "bible", m: "The second part of the Bible, written in Greek after Jesus lived. It tells about Jesus and the first churches.", w: "The second and Gospel readings" },
  { t: "Gospel", c: "bible", k: ["gospel"], m: "Good news. It is also the name for the four books that tell about Jesus' life: Matthew, Mark, Luke, and John.", w: "The last reading on many Sundays" },
  { t: "Covenant", c: "bible", k: ["covenant", "testament"], m: "A promise that binds two sides together. In the Bible, God makes covenants with people.", w: "The Lord's Supper, the Old Testament" },
  { t: "Parable", c: "bible", m: "A short story Jesus told to teach something about God.", n: "The people in a parable usually aren't real people. The story is made up to teach a point.", w: "The Gospels" },
  { t: "Prophet", c: "bible", m: "Someone God sent to speak God's message to the people.", n: "A prophet isn't mainly a fortune teller.", w: "The Old Testament" },
  { t: "Apostle", c: "bible", k: ["apostles", "apostolic"], m: "Someone sent out. The first leaders Jesus sent to tell others about him.", w: "The Apostles' Creed, Acts" },
  { t: "Disciple", c: "bible", k: ["disciples"], m: "A student and follower. Jesus' disciples learned from him and followed him.", w: "The Gospels" },
  { t: "Psalm", c: "bible", k: ["psalms"], m: "A song or prayer from the Bible's songbook, the book of Psalms. There are 150.", w: "Often read or sung between the readings" },
  { t: "Pharisee", c: "bible", m: "A member of a group of Jewish teachers in Jesus' time who worked hard to keep God's law.", n: "Not every Pharisee was against Jesus. Some listened to him and helped him.", w: "The Gospels" },

  /* ---------- Luther and history ---------- */
  { t: "Reformation", c: "history", m: "The time in the 1500s when Luther and others called the church to change and return to the Bible's teaching about grace.", w: "Luther's Trail, church history" },
  { t: "Ninety-Five Theses", c: "history", m: "Ninety-five points for debate that Luther wrote in 1517 about indulgences and forgiveness.", n: "Tradition says he posted them on a church door. We know for sure he sent them to his archbishop.", w: "Wittenberg, Reformation Day" },
  { t: "Indulgence", c: "history", m: "In Luther's time, a church letter that promised to lessen the punishment for sin. Some sellers offered them for money.", w: "Wittenberg, the Ninety-Five Theses" },
  { t: "Diet of Worms", c: "history", m: "A meeting of the emperor and leaders in 1521, in the German city of Worms. Luther was asked to take back his writings.", n: "Diet here means a formal meeting. It has nothing to do with food or worms.", w: "Luther's Trail" },
  { t: "Recant", c: "history", m: "To take back what you said or wrote. At Worms, Luther was told to recant his books.", w: "Worms" },
  { t: "Here I stand", c: "history", m: "Words people remember Luther saying at Worms when he refused to take back his writings.", n: "We aren't sure he said these exact words. They sum up what he meant.", w: "Worms" },
  { t: "Monk", c: "history", m: "A man who lives in a religious community, praying and working under promises to God. Luther was a monk before the Reformation.", w: "Erfurt" },
  { t: "Protestant", c: "history", m: "A name for churches that came from the Reformation, like Lutherans. It comes from a protest at a meeting in 1529.", w: "Church history" },
  { t: "Lutheran", c: "history", m: "A Christian in the family of churches shaped by Martin Luther's teaching.", n: "Lutherans don't worship Luther. They follow Jesus.", w: "Everywhere" },
  { t: "ELCA", c: "history", m: "The Evangelical Lutheran Church in America. It began in 1988 when three Lutheran churches joined together.", w: "Church history" }
];

/* Words that become tappable in catechism text: [form, entry], longest first. */
function lwGlossAuto() {
  var out = [];
  LW_GLOSSARY.forEach(function (e) {
    if (e.x || !(e.c === "old" || e.c === "picture" || e.a)) return; /* x:1 keeps a word on the list page but not dotted in lessons */
    var forms = (e.k && e.k.length) ? e.k : [e.t.toLowerCase()];
    forms.forEach(function (f) { out.push([f, e]); });
  });
  return out.sort(function (a, b) { return b[0].length - a[0].length; });
}

/* Look up an entry by its term or any matching form (case does not matter). */
function lwGlossFind(word) {
  if (!word) return null;
  var w = String(word).toLowerCase();
  for (var i = 0; i < LW_GLOSSARY.length; i++) {
    var e = LW_GLOSSARY[i];
    if (e.t.toLowerCase() === w) return e;
    if (e.k && e.k.indexOf(w) > -1) return e;
  }
  return null;
}
