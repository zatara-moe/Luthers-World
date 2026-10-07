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
  ["church", "The church today"],
  ["gifts", "Baptism, communion, and big ideas"],
  ["year", "The church year"],
  ["bible", "The Bible"],
  ["history", "Luther and history"]
];

var LW_GLOSSARY = [
  /* ---------- God and Jesus ---------- */
  { t: "Trinity", c: "god", m: "The Christian teaching that there is one God in three persons: the Father, the Son, and the Holy Spirit.", n: "It doesn't mean three gods. Christians believe in one God.", w: "The creeds, Baptism, the blessing at the end of worship" },
  { t: "God the Father", c: "god", m: "The first person of the Trinity. Jesus taught his followers to call God Father. It means God made us and loves and cares for us like the best parent.", n: "It doesn't mean God is a man or has a body.", w: "The Lord's Prayer, the creeds" },
  { t: "Son of God", c: "god", m: "A name for Jesus. Christians believe Jesus is God, and also fully human.", n: "It doesn't mean God had a baby the way people do.", w: "The creeds, the Gospels" },
  { t: "Holy Spirit", c: "god", m: "God, present with us now. The Holy Spirit helps people trust God and keeps the church together.", n: "Older books say Holy Ghost. It is not a scary ghost.", w: "The creeds, Baptism, Pentecost" },
  { t: "Holy Ghost", c: "god", a: 1, k: ["holy ghost"], m: "An older name for the Holy Spirit. Ghost used to mean spirit.", n: "It is not a ghost like in a story about haunted houses.", w: "Luther's Small Catechism in older English" },
  { t: "Christ", c: "god", m: "Greek for anointed one. It means the king God promised. It is a title, like saying Jesus the King.", n: "It isn't Jesus' last name.", w: "Everywhere in church" },
  { t: "Messiah", c: "god", m: "Hebrew for anointed one: the king God promised to send. Christians believe Jesus is the Messiah.", w: "The Old Testament, the Gospels, Advent" },
  { t: "Lord", c: "god", m: "A title that means the one in charge. Christians use it for God and for Jesus.", w: "Prayers, the creeds, hymns" },
  { t: "Almighty", c: "god", a: 1, k: ["almighty"], m: "All-powerful. Nothing is beyond God's reach.", w: "The creeds" },
  { t: "Begotten", c: "god", a: 1, k: ["begotten", "only-begotten"], m: "Born from, not made. The creeds use it to say Jesus shares God's own being.", n: "It doesn't mean Jesus had a beginning like a baby does.", w: "The Nicene Creed, Luther's explanation of the Second Article" },
  { t: "Incarnate", c: "god", a: 1, k: ["incarnate", "incarnation"], m: "Made flesh. It means God became a real human being in Jesus.", w: "The Nicene Creed, Christmas" },
  { t: "Lamb of God", c: "god", a: 1, k: ["lamb of god"], m: "A name for Jesus. In the Bible, lambs were offered to God, so it is a picture of Jesus giving his life for us.", n: "It doesn't mean Jesus is a sheep.", w: "A song sung at communion in many churches" },
  { t: "Redeemer", c: "god", a: 1, k: ["redeemed", "redeem"], m: "Someone who pays to set another person free. Christians call Jesus the Redeemer because he frees us from sin and death.", w: "Luther's explanation of the Second Article" },
  { t: "Grace", c: "god", k: ["grace"], m: "God's love and help that you don't earn. It is a gift.", n: "It isn't a reward for being good.", w: "Everywhere in Lutheran teaching" },
  { t: "Mercy", c: "god", k: ["mercy"], m: "Kindness to someone who is hurting or who did wrong, instead of punishment.", w: "Lord, have mercy; the Psalms" },
  { t: "Glory", c: "god", k: ["glory"], m: "Greatness and honor that belong to God. Giving God glory means praising God.", w: "The Lord's Prayer, hymns" },
  { t: "Holy", c: "god", m: "Set apart for God and belonging to God. God is holy, and God makes people and things holy.", n: "For people, being holy doesn't mean being perfect or better than others.", w: "The creeds, the Lord's Prayer, Holy Communion" },
  { t: "Savior", c: "god", k: ["savior", "saviour"], m: "Someone who rescues. Christians call Jesus the Savior because he rescues people from sin and death.", w: "Christmas, hymns, the Gospels" },

  /* ---------- Picture words ---------- */
  { t: "Body and blood", c: "picture", k: ["body and blood"], m: "The bread and wine at communion. Lutherans believe it is real bread and wine, and Jesus is truly there too, giving himself to you.", n: "Nobody is being hurt. People are eating bread and drinking wine or juice.", w: "Communion, Luther's Small Catechism" },
  { t: "Born again", c: "picture", k: ["born again", "born of water"], m: "A picture of the new life God gives. Lutherans connect it with Baptism.", n: "Nobody is being born again as a baby.", w: "John 3, conversations about faith" },
  { t: "Kingdom of God", c: "picture", k: ["kingdom of god", "thy kingdom"], m: "Wherever God's love is in charge.", n: "It isn't a country on a map.", w: "The Lord's Prayer, the Gospels" },
  { t: "Heaven", c: "picture", k: ["heaven"], m: "Being with God. The Bible uses pictures to describe it, like a city or a feast.", n: "It isn't a place up in the clouds that an airplane could reach.", w: "The Lord's Prayer, the creeds" },
  { t: "Descended to the dead", c: "picture", k: ["descended to the dead", "descended into hell"], m: "A line in the Apostles' Creed. Christians explain it in different ways. Many say it means Jesus really died, the way people die. Lutherans also see it as Jesus showing he has won over death and evil.", n: "Older versions say descended into hell. It doesn't mean Jesus was being punished. Christians believe Jesus won over death.", w: "The Apostles' Creed" },
  { t: "Right hand of God", c: "picture", k: ["right hand"], m: "A picture that means Jesus shares God's power and honor.", n: "It isn't about which side of a chair Jesus sits on.", w: "The creeds" },
  { t: "Sheep and shepherd", c: "picture", k: ["shepherd"], m: "A picture: Jesus cares for people the way a good shepherd cares for sheep. Pastor comes from the word for shepherd.", n: "People are not sheep.", w: "Psalm 23, John 10" },
  { t: "Light of the world", c: "picture", m: "A name Jesus used for himself. It means he shows people the way to God, the way light helps you see.", n: "Jesus isn't a lamp.", w: "John 8, Epiphany" },
  { t: "Bread of life", c: "picture", m: "A name Jesus used for himself. It means he gives what people need to live with God.", n: "Jesus isn't food from a bakery.", w: "John 6" },
  { t: "Old Adam", c: "picture", k: ["old adam"], m: "Luther's name for the part of us that wants to do wrong. Adam was the first person in the Bible.", n: "It isn't an old man named Adam.", w: "Luther's Small Catechism on Baptism" },
  { t: "Drowned", c: "picture", k: ["drowned"], m: "Luther says the old Adam in us should be drowned every day. He means turning away from wrong and starting fresh, remembering our Baptism.", n: "Nobody is being hurt. It is a picture of turning away from wrong and starting fresh, not a real drowning.", w: "Luther's Small Catechism on Baptism" },
  { t: "The Word", c: "picture", m: "Can mean the Bible, God's promises spoken out loud, or Jesus himself. John's Gospel calls Jesus the Word.", w: "Sermons, John 1" },
  { t: "Keys", c: "picture", k: ["office of the keys", "keys"], m: "Jesus gave his followers the power to forgive sins in his name. The church calls this the keys, because forgiveness opens a way back to God.", n: "They aren't real metal keys.", w: "Confession and forgiveness" },
  { t: "Washed", c: "picture", k: ["washing"], m: "A picture of Baptism. The water is real. The cleaning it talks about is God forgiving us.", w: "Baptism" },
  { t: "A mighty fortress", c: "picture", k: ["mighty fortress"], m: "The first line of Luther's best-known hymn, based on Psalm 46. A fortress is a strong castle that keeps people safe. The hymn uses it as a picture of God.", w: "Hymns, Reformation Day" },
  { t: "Take up your cross", c: "picture", m: "Jesus' words for following him even when it is hard.", n: "Nobody has to carry a real cross.", w: "The Gospels" },
  { t: "Fruit of the Spirit", c: "picture", k: ["fruit of the spirit"], m: "A picture from Galatians 5. Love, joy, peace, patience, kindness, and other good gifts grow in people the way fruit grows on a tree, because the Holy Spirit is at work.", n: "It isn't real fruit, and it isn't a list of rules to earn God's love.", w: "Galatians 5" },
  { t: "Vine and branches", c: "picture", k: ["vine and the branches", "vine and branches"], m: "A picture Jesus used in John 15. He is the vine, and his people are the branches. Branches live and grow by staying joined to the vine.", n: "People aren't plants. It means staying close to Jesus.", w: "John 15" },
  { t: "Armor of God", c: "picture", k: ["armor of god", "armour of god"], m: "A picture from Ephesians 6. Truth, doing what is right, the good news of peace, faith, salvation, and God's word protect you the way armor protects a soldier.", n: "It isn't real armor, and it isn't about fighting people.", w: "Ephesians 6" },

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
  { t: "Worthy", c: "old", k: ["worthily", "worthiness"], m: "Ready and fit to receive something. Luther says a person who trusts Jesus' promise that his body and blood are given and shed for you is ready to receive communion.", n: "It doesn't mean you have to be good enough first.", w: "Luther's Small Catechism on the Lord's Supper" },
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
  { t: "Adultery", c: "old", k: ["adultery"], m: "Breaking the promise of marriage, when a husband or wife is unfaithful to the person they married.", w: "The Sixth Commandment" },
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
  { t: "Benediction", c: "worship", k: ["benediction", "blessing"], m: "A blessing spoken at the end of the service. It places everyone in God's hands.", w: "The end of the service" },
  { t: "Hymn", c: "worship", m: "A song of worship that everyone sings together.", w: "The whole service" },
  { t: "Doxology", c: "worship", m: "A short song or prayer of praise to God.", w: "Often after the offering" },
  { t: "Sanctuary", c: "worship", m: "The main room where people worship. It can also mean a safe place.", w: "The church building" },
  { t: "Altar", c: "worship", m: "The table at the front where the bread and wine are set out.", w: "The front of the sanctuary" },
  { t: "Font", c: "worship", m: "The bowl or pool that holds the water for Baptism.", n: "It isn't a style of letters.", w: "Often near the entrance or the front" },
  { t: "Pulpit", c: "worship", m: "The raised stand where the sermon is often preached.", w: "The front of the sanctuary" },
  { t: "Paraments", c: "worship", m: "The colored cloths on the altar and pulpit. The color shows the season of the church year.", w: "The front of the sanctuary" },
  { t: "Narthex", c: "worship", m: "The entry area of a church, before the main room.", w: "The church building" },
  { t: "Worship", c: "worship", k: ["worship"], m: "The gathering of a congregation to praise God: hearing God's word, praying, singing, and often sharing communion.", w: "Sunday, and other days" },
  { t: "Prayer", c: "worship", k: ["prayer", "prayers", "pray"], m: "Talking with God. You can thank God, ask for help, say sorry, or pray for others, in your own words or in words the church shares.", n: "There isn't one right way or one right length. A short prayer counts.", w: "Everywhere" },
  { t: "Lord's Prayer", c: "worship", k: ["lord's prayer", "our father"], m: "The prayer Jesus taught his friends. It begins with the words Our Father. Christians all over the world pray it.", w: "Every service, the Small Catechism, Matthew 6" },
  { t: "Sign of the cross", c: "worship", k: ["sign of the cross"], m: "Tracing a cross with your hand on yourself or on someone else. It reminds you that you belong to Jesus.", n: "Many Lutherans make it too. Luther suggested it in his morning and evening prayers.", w: "Baptism, the blessing, prayer" },
  { t: "Mass", c: "worship", m: "The name the Roman Catholic Church uses for its worship with communion. It comes from the Latin words that send people out at the end. Luther used the word too and wrote a German Mass.", n: "Some Lutheran churches still use the word.", w: "Catholic churches, the history of the Reformation" },
  { t: "Cross", c: "worship", k: ["cross", "crucifix"], m: "The wooden beams where Jesus died. For Christians it became a sign of God's love and of Jesus' victory over death. A cross with the figure of Jesus on it is called a crucifix.", n: "Lutheran churches use both plain crosses and crucifixes.", w: "Church buildings, Good Friday, the sign of the cross" },
  { t: "Host", c: "worship", k: ["host", "hosts", "wafer", "wafers"], m: "A thin round piece of bread used at communion in many churches. Host comes from a Latin word for an offering. Some churches use a regular loaf instead.", n: "Here it doesn't mean someone who hosts a party.", w: "Communion" },
  { t: "Chalice", c: "worship", k: ["chalice"], m: "The cup that holds the wine at communion. Some churches also offer small cups, with wine or grape juice.", w: "Communion" },
  { t: "Prayer of the Day", c: "worship", k: ["prayer of the day"], m: "A short prayer near the start of worship that fits the readings and the season.", w: "The start of worship" },
  { t: "Prayers of intercession", c: "worship", k: ["prayers of intercession", "prayers of the people", "intercession"], m: "Prayers in worship for the church, the world, people in need, and people who are sick or grieving. Intercede means to ask on behalf of someone else.", w: "After the sermon and the creed" },
  { t: "Hymnal", c: "worship", k: ["hymnal", "hymnals"], m: "A book of hymns and songs. Lutheran hymnals usually include the order of worship too, so you can follow along.", n: "You don't have to read music to sing along.", w: "The pew rack, worship" },
  { t: "Vestments", c: "worship", k: ["vestments", "alb", "stole"], m: "Special clothes worn by people leading worship. An alb is a long white robe that recalls Baptism. A stole is a long strip of cloth a pastor wears over the shoulders.", n: "They aren't costumes. They show a role in worship, not that the person is better than anyone.", w: "Worship" },
  { t: "Liturgical colors", c: "worship", k: ["liturgical colors", "liturgical color"], m: "Colors on the altar, the pulpit, and the pastor's stole that change with the church year: blue for Advent, white for Christmas and Easter, purple for Lent, red for Pentecost, and green for the growing seasons after Epiphany and Pentecost.", n: "Some churches use purple in Advent.", w: "The church year" },
  { t: "Paschal candle", c: "worship", k: ["paschal candle", "easter candle"], m: "A large candle first lit at Easter. It stands for the risen Jesus, the light of the world. It is often lit at baptisms and funerals too. Paschal comes from the word for Passover.", w: "Easter, Baptism, funerals" },
  { t: "Lectern", c: "worship", k: ["lectern"], m: "A stand that holds the Bible for the readings. In some churches it is separate from the pulpit.", w: "The front of the church" },

  /* ---------- The church today ---------- */
  { t: "Pastor", c: "church", k: ["pastor", "pastors"], m: "A person called to preach, baptize, lead communion, and care for a congregation. Pastor comes from the word for shepherd.", n: "In many Lutheran churches a pastor can be a man or a woman. Lutherans usually say Pastor, not Father.", w: "Worship, the life of a congregation" },
  { t: "Congregation", c: "church", k: ["congregation", "congregations"], m: "A group of Christians who gather in one place to worship and serve together. A local church.", n: "The building is the church building. The people are the congregation.", w: "Everywhere" },
  { t: "Call", c: "church", m: "When a congregation invites a pastor to serve it, Lutherans say the congregation calls that pastor. They trust that God works through the call.", n: "It isn't a phone call.", w: "When a congregation looks for a new pastor" },
  { t: "Ordination", c: "church", a: 1, k: ["ordination", "ordained"], m: "The service where the church sets someone apart to serve as a pastor, with prayer and the laying on of hands.", n: "It doesn't make a pastor a better Christian. It gives them a job to do for the church.", w: "A synod or congregation service" },
  { t: "Bishop", c: "church", k: ["bishop", "bishops"], m: "A pastor chosen to lead and care for the congregations and pastors in an area called a synod. In many Lutheran churches a bishop can be a man or a woman.", w: "Synod services, ordinations" },
  { t: "Synod", c: "church", a: 1, k: ["synod", "synods"], m: "From the Greek for walking together. In the ELCA, a synod is a group of congregations in one area that work together, led by a bishop.", w: "The ELCA, church news" },
  { t: "Deacon", c: "church", k: ["deacon", "deacons"], m: "Someone called to serve, especially by caring for people in need and connecting the church with the world. Deacon comes from the Greek word for servant.", n: "In many Lutheran churches deacons are called and set apart for this work, the way pastors are for theirs.", w: "Acts 6, the life of a congregation" },
  { t: "Church council", c: "church", k: ["church council"], m: "A group of members chosen by a congregation to help lead its work together with the pastor.", w: "The life of a congregation" },
  { t: "Acolyte", c: "church", k: ["acolyte", "acolytes"], m: "A helper in worship, often a young person, who lights the candles, carries the cross, or helps at communion.", w: "Worship" },
  { t: "Mission", c: "church", k: ["mission", "missions"], m: "From the Latin for sending. The work God sends the church to do: sharing the good news and serving people in need, near and far.", w: "Sending at the end of worship, church projects" },
  { t: "Stewardship", c: "church", k: ["stewardship", "steward"], m: "Caring for what God has given: time, gifts, money, and the earth. A steward is someone who takes care of what belongs to someone else.", w: "Offering time, care for creation" },
  { t: "Denomination", c: "church", k: ["denomination", "denominations"], m: "A family of churches that share beliefs and work together, like Lutherans, Methodists, or Baptists.", n: "Christians in different denominations still share faith in Jesus.", w: "Talking about other churches" },
  { t: "Ecumenical", c: "church", k: ["ecumenical"], m: "Working toward unity among different Christian churches. It comes from the Greek for the whole world where people live.", w: "Services and projects shared with other churches" },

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
  { t: "Saints", c: "gifts", k: ["saints", "saint"], m: "In the Bible, saints means all of God's people, not only famous or very holy people.", n: "You don't have to be perfect to be a saint.", w: "The creeds, All Saints Day" },
  { t: "Communion of saints", c: "gifts", a: 1, k: ["communion of saints"], m: "All of God's people, living and dead, joined together in Christ.", w: "The Apostles' Creed" },
  { t: "Catholic", c: "gifts", a: 1, k: ["catholic"], m: "Small c. It means universal: the whole church, everywhere, in every time. It includes Lutherans.", n: "In the creed, it doesn't mean only the Roman Catholic Church.", w: "The creeds" },
  { t: "Resurrection of the body", c: "gifts", a: 1, k: ["resurrection of the body"], m: "The promise that God will raise the dead to new life, the way Jesus rose on Easter.", w: "The Apostles' Creed, funerals" },
  { t: "Vocation", c: "gifts", m: "Your calling: the ways you serve God and your neighbors in daily life, at home, school, and work.", n: "It means more than a job. Every Christian has one, including kids and students.", w: "Called and Sent" },
  { t: "Catechism", c: "gifts", k: ["catechism", "small catechism", "large catechism"], m: "A short book that teaches the basics of the faith with questions and answers. Luther wrote the Small Catechism in 1529 for families to use at home, and the longer Large Catechism to help teachers explain it.", w: "Study, confirmation" },
  { t: "Confirmation", c: "gifts", k: ["affirmation of baptism"], m: "A time of learning, often for young teens. It ends with a service where young people who were baptized say yes to the promises made at their Baptism. The ELCA calls that service Affirmation of Baptism.", w: "Confirmation class" },
  { t: "Sponsor", c: "gifts", k: ["godparent"], m: "A person who promises to help someone grow in faith after their Baptism. Also called a godparent.", w: "Baptism" },
  { t: "Promise", c: "gifts", k: ["promise", "promises"], m: "Words that say what someone will do. In the Bible, God makes promises and keeps them. Lutherans teach that in Baptism and the Lord's Supper, God gives promises you can see, touch, and taste.", w: "All through this site, Baptism, communion" },
  { t: "Forgiveness", c: "gifts", k: ["forgiveness", "forgive", "forgiven"], m: "Letting go of a wrong instead of holding it against someone. God forgives sins because of Jesus, and Christians are called to forgive others.", n: "Forgiving doesn't mean saying a wrong was okay. It also doesn't mean you have to stay where you aren't safe. If someone is hurting you, tell a pastor, leader, or other trusted adult.", w: "The Lord's Prayer, confession, the creeds" },
  { t: "Salvation", c: "gifts", k: ["salvation"], m: "Being rescued from sin and death to live with God. It is a gift, not a prize.", w: "The creeds, Baptism" },
  { t: "Eternal life", c: "gifts", k: ["eternal life", "life everlasting"], m: "Life with God that never ends. It begins now, through Baptism and faith, and goes on after death.", w: "The creeds, funerals" },
  { t: "Neighbor", c: "gifts", k: ["neighbor", "neighbors", "neighbour"], m: "Anyone God puts in your path. Jesus taught that your neighbor can even be a stranger.", n: "It isn't only the person who lives next door.", w: "The commandments, the Good Samaritan" },
  { t: "Means of grace", c: "gifts", a: 1, k: ["means of grace"], m: "The ways God gives grace to people: God's word, Baptism, and the Lord's Supper.", n: "They aren't ways to earn grace. They are ways God gives it.", w: "Lutheran teaching, worship" },
  { t: "Priesthood of all believers", c: "gifts", a: 1, k: ["priesthood of all believers"], m: "Luther's teaching that every Christian can pray to God directly and serve God in everyday life, not only pastors.", n: "It doesn't mean there is no need for pastors. Congregations still call pastors to preach and give the sacraments.", w: "Luther's writings, vocation" },
  { t: "Saint and sinner", c: "gifts", a: 1, k: ["saint and sinner"], m: "Luther's way of saying that a Christian is, at the same time, made holy by God's forgiveness and still a person who sins.", n: "It isn't an excuse to do wrong. It is comfort: God keeps forgiving.", w: "Lutheran teaching" },
  { t: "Grace alone, faith alone, Scripture alone", c: "gifts", k: ["grace alone", "faith alone", "scripture alone", "christ alone"], m: "Short sayings that sum up the Reformation. We are saved by God's grace alone, received through faith alone, because of Christ alone. The Bible is the final guide for what the church teaches.", n: "Faith alone doesn't mean good works don't matter. Good works grow out of faith. They don't earn God's love.", w: "Reformation Day, Luther's teaching" },
  { t: "Good works", c: "gifts", k: ["good works"], m: "Loving and helpful things people do for others. Lutherans teach that good works grow out of faith and serve our neighbor.", n: "They don't earn God's love or salvation. God gives those as a gift.", w: "Luther's writings, vocation" },
  { t: "Apostles' Creed", c: "gifts", k: ["apostles' creed", "apostles creed"], m: "A short creed used at Baptism and in daily prayer. It has three parts: God the Father, Jesus, and the Holy Spirit.", n: "The apostles didn't write it word for word. It has that name because it teaches what the apostles taught.", w: "Baptism, worship, the Small Catechism" },
  { t: "Nicene Creed", c: "gifts", k: ["nicene creed"], m: "A longer creed, first written at a church meeting in Nicaea in the year 325 and finished later. Christians around the world say it, often at services with communion.", w: "Worship, festival days" },
  { t: "Evangelical", c: "gifts", k: ["evangelical"], m: "It means of the Gospel. The first Lutherans were called this, and many Lutheran churches have it in their name, like the Evangelical Lutheran Church in America.", n: "In a Lutheran church name, it means centered on the good news about Jesus. It isn't about one style of church.", w: "Names of Lutheran churches" },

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
  { t: "Palm Sunday", c: "year", m: "The Sunday before Easter. It remembers Jesus riding into Jerusalem while people waved palm branches. It starts Holy Week.", w: "The start of Holy Week" },
  { t: "Ascension", c: "year", a: 1, k: ["ascension", "ascended"], m: "Forty days after Easter. It remembers Jesus going up to be with the Father, after promising to be with his people always.", n: "It doesn't mean Jesus is far away. Christians believe he is with us everywhere.", w: "Acts 1, late spring" },
  { t: "Transfiguration", c: "year", a: 1, m: "The Sunday before Lent. It remembers when Jesus' face and clothes shone bright on a mountain, in front of three disciples.", w: "The Sunday before Ash Wednesday" },
  { t: "Holy Trinity Sunday", c: "year", k: ["trinity sunday"], m: "The Sunday after Pentecost. It celebrates the one God: Father, Son, and Holy Spirit.", w: "Late spring" },
  { t: "All Saints Day", c: "year", k: ["all saints"], m: "November 1. The church remembers people who died in faith and thanks God for them. Many churches say their names in worship.", w: "Early November" },
  { t: "Christ the King", c: "year", m: "The last Sunday of the church year, just before Advent. It celebrates that Jesus is king over all.", w: "Late November" },
  { t: "Easter Vigil", c: "year", m: "A service on the night before Easter. It begins in the dark with a new fire and the Paschal candle, tells the great stories of the Bible, and often includes Baptism.", w: "The night before Easter" },
  { t: "Time after Pentecost", c: "year", k: ["season after pentecost", "time after pentecost", "ordinary time"], m: "The long season from Holy Trinity Sunday to Christ the King, about half the year. The color is green, for growing in faith.", n: "Some churches call it Ordinary Time. Ordinary here means the Sundays are counted with numbers. It doesn't mean boring.", w: "Summer and fall" },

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
  { t: "Bible", c: "bible", k: ["bible"], m: "A library of books written over more than a thousand years. Together they tell one big story of God and God's people.", w: "Everywhere" },
  { t: "Apocrypha", c: "bible", k: ["apocrypha", "deuterocanonical"], m: "Some books found in Catholic and Orthodox Bibles but not in most Protestant Bibles. Luther placed them in a separate section of his Bible.", n: "That is why your Bible may have more or fewer books than a friend's.", w: "The table of contents in some Bibles" },
  { t: "Ten Commandments", c: "bible", k: ["ten commandments", "commandment", "commandments"], m: "The ten words God gave his people at Mount Sinai. They show how to love God and our neighbor. Luther explains each one in the Small Catechism.", n: "Churches number them in slightly different ways, so a friend's list may look a little different from yours.", w: "Exodus 20, the Small Catechism" },
  { t: "Creation", c: "bible", k: ["creation", "creator"], m: "Everything God made: the world, the sky, plants, animals, and people. The Bible begins with the story of creation. Luther says God made me and still takes care of me.", w: "Genesis 1 and 2, the First Article" },
  { t: "Israel", c: "bible", m: "A name with three meanings in the Bible: a new name God gave Jacob, the people who came from his twelve sons, and their land.", w: "The Old Testament" },
  { t: "Exodus", c: "bible", m: "The second book of the Bible. Exodus means going out. It tells how God freed the people of Israel from slavery in Egypt and led them through the wilderness.", w: "The Old Testament, the Ten Commandments" },
  { t: "Passover", c: "bible", a: 1, k: ["passover"], m: "The feast when Jewish people remember how God led them out of slavery in Egypt. Jesus shared it with his friends before he died.", w: "Exodus 12, Holy Week" },
  { t: "Manna", c: "bible", a: 1, k: ["manna"], m: "Bread from God that the people of Israel found on the ground each morning in the wilderness. Each day there was enough for that day.", w: "Exodus 16, John 6" },
  { t: "Sabbath", c: "bible", k: ["sabbath"], m: "In the Bible, the seventh day, set apart for rest. Sabbath comes from the Hebrew word for rest.", n: "Most Christians gather on Sunday, the day Jesus rose. Luther taught that keeping the day holy means gladly hearing God's word.", w: "Genesis 2, Exodus 20, the Gospels" },
  { t: "Ark", c: "bible", k: ["ark", "noah's ark", "ark of the covenant"], m: "A word with two meanings in the Bible. Noah's ark was the big boat that kept Noah's family and the animals safe in the flood. The ark of the covenant was a holy chest that held the stone tablets of the Ten Commandments.", w: "Genesis 6 to 9, Exodus 25" },
  { t: "Tabernacle", c: "bible", a: 1, k: ["tabernacle"], m: "A large tent where God's people worshiped in the wilderness, before the temple was built.", w: "Exodus" },
  { t: "Temple", c: "bible", k: ["temple"], m: "The house of worship in Jerusalem where God's people offered prayers and sacrifices. Jesus taught there.", w: "The Old Testament, the Gospels" },
  { t: "Synagogue", c: "bible", k: ["synagogue", "synagogues"], m: "A place where Jewish people gather to pray, read Scripture, and learn. Jesus often taught in synagogues.", w: "The Gospels, Acts" },
  { t: "Gentile", c: "bible", a: 1, k: ["gentile", "gentiles"], m: "In the Bible, a person who isn't Jewish. The first Christians learned that the good news is for Gentiles too.", w: "Acts, Paul's letters" },
  { t: "Epistle", c: "bible", a: 1, k: ["epistle", "epistles"], m: "A letter. Many New Testament books are letters to early churches, like Romans and Galatians.", w: "The second reading on many Sundays" },
  { t: "Angel", c: "bible", k: ["angel", "angels"], m: "A messenger from God. In the Bible, angels bring God's news, like telling Mary she would be Jesus' mother.", n: "Angels aren't people who died. In the Bible, angels often begin by telling people not to be afraid.", w: "Christmas, Easter, the Gospels" },
  { t: "Devil", c: "bible", k: ["devil", "satan"], m: "In the Bible, an enemy of God who tries to turn people away from God and tells lies about God. Luther's catechism names the devil, the world, and our own sinful self as what pulls us away from God.", n: "Jesus is stronger. Christians don't have to live in fear.", w: "The Lord's Prayer, the Gospels, the Small Catechism" },
  { t: "Miracle", c: "bible", k: ["miracle", "miracles"], m: "A wonder that shows God's power, like Jesus healing people or feeding a crowd. John's Gospel calls them signs, because they point to who Jesus is.", w: "The Gospels" },
  { t: "Crucifixion", c: "bible", k: ["crucifixion", "crucified"], m: "Death on a cross, a cruel Roman punishment. Jesus was crucified on the day Christians call Good Friday.", n: "Christians remember it with sadness and with thanks, because Jesus gave his life out of love.", w: "The Gospels, the creeds, Good Friday" },
  { t: "Sermon on the Mount", c: "bible", k: ["sermon on the mount"], m: "One of Jesus' longest teachings, in Matthew 5 to 7. It includes the Beatitudes and the Lord's Prayer.", w: "Matthew 5 to 7" },
  { t: "Beatitudes", c: "bible", a: 1, k: ["beatitudes"], m: "The blessings at the start of the Sermon on the Mount. Each one begins with blessed and names people God cares for, like those who are sad or those who make peace.", w: "Matthew 5, All Saints Day" },
  { t: "Great Commission", c: "bible", a: 1, k: ["great commission"], m: "Jesus' last instructions in Matthew 28: go to all nations, make disciples, baptize, and teach. He promised to be with his people always.", w: "Matthew 28, Baptism" },

  /* ---------- Luther and history ---------- */
  { t: "Reformation", c: "history", m: "The time in the 1500s when Luther and others called the church to change, especially in how it taught about God's grace and forgiveness.", w: "Luther's Trail, church history" },
  { t: "Ninety-Five Theses", c: "history", m: "Ninety-five points for debate that Luther wrote in 1517 about indulgences and forgiveness.", n: "Tradition says he posted them on a church door. We know for sure he sent them to his archbishop.", w: "Wittenberg, Reformation Day" },
  { t: "Indulgence", c: "history", m: "In Luther's time, a church letter that promised to lessen the punishment for sin. Some sellers offered them for money.", w: "Wittenberg, the Ninety-Five Theses" },
  { t: "Diet of Worms", c: "history", m: "A meeting of the emperor and leaders in 1521, in the German city of Worms. Luther was asked to take back his writings.", n: "Diet here means a formal meeting. It has nothing to do with food or worms.", w: "Luther's Trail" },
  { t: "Recant", c: "history", m: "To take back what you said or wrote. At Worms, Luther was told to recant his books.", w: "Worms" },
  { t: "Here I stand", c: "history", m: "Words people remember Luther saying at Worms when he refused to take back his writings.", n: "We aren't sure he said these exact words. They sum up what he meant.", w: "Worms" },
  { t: "Monk", c: "history", m: "A man who lives in a religious community, praying and working under promises to God. Luther was a monk before the Reformation.", w: "Erfurt" },
  { t: "Protestant", c: "history", m: "A name for churches that came from the Reformation, like Lutherans. It comes from a protest at a meeting in 1529.", w: "Church history" },
  { t: "Lutheran", c: "history", m: "A Christian in the family of churches shaped by Martin Luther's teaching.", n: "Lutherans don't worship Luther. They follow Jesus.", w: "Everywhere" },
  { t: "ELCA", c: "history", m: "The Evangelical Lutheran Church in America. It began in 1988 when three Lutheran churches joined together.", w: "Church history" },
  { t: "Martin Luther", c: "history", k: ["martin luther"], m: "A German monk who became a Bible professor, a pastor, and a reformer. He lived from 1483 to 1546. He called the church back to God's grace as the Bible teaches it.", w: "Everywhere on this site" },
  { t: "Wittenberg", c: "history", m: "The small German town where Luther taught at the university, preached, and lived with his family. The Reformation started here.", w: "Luther's Trail" },
  { t: "Wartburg", c: "history", m: "A castle in Germany where friends hid Luther for safety in 1521 and 1522. There he translated the New Testament into German in about eleven weeks.", n: "He wasn't a prisoner. He was hidden to protect him, and he went by a made-up name, Junker Jörg.", w: "Luther's Trail" },
  { t: "Augustinian", c: "history", k: ["augustinian", "augustinians"], m: "A member of the religious order Luther joined in 1505. It is named after Saint Augustine, an early church teacher.", w: "Erfurt" },
  { t: "Purgatory", c: "history", a: 1, k: ["purgatory"], m: "A Roman Catholic teaching, in Luther's time and still today, that some people who die in God's grace are made clean before heaven. In Luther's time, people were told indulgences could shorten it.", n: "Lutherans don't teach purgatory. Luther found no promise of it in Scripture and trusted that Jesus' forgiveness is complete.", w: "Indulgences, the Ninety-Five Theses" },
  { t: "Pope", c: "history", k: ["pope", "popes"], m: "The bishop of Rome and leader of the Roman Catholic Church. In Luther's time, Pope Leo X put Luther out of the church.", n: "Today Lutherans and Catholics talk and pray together, and agree on much.", w: "Church history" },
  { t: "Excommunication", c: "history", a: 1, k: ["excommunication", "excommunicated"], m: "Being put out of a church's fellowship and kept from communion. The pope excommunicated Luther in 1521.", w: "Luther's story" },
  { t: "Charles V", c: "history", k: ["charles v", "emperor charles"], m: "The Holy Roman Emperor who ruled much of Europe in Luther's time. He led the meeting at Worms in 1521.", w: "Worms, Augsburg" },
  { t: "Elector", c: "history", k: ["elector", "frederick the wise"], m: "One of the German princes who chose the emperor. Frederick the Wise, the elector of Saxony, protected Luther.", w: "Wittenberg, the Wartburg" },
  { t: "Edict of Worms", c: "history", a: 1, k: ["edict of worms"], m: "The emperor's order after the meeting at Worms in 1521. It made Luther an outlaw and made it a crime to help him.", w: "Worms, the Wartburg" },
  { t: "Printing press", c: "history", k: ["printing press"], m: "A machine that printed many copies of a page quickly. It helped Luther's writings and his German Bible spread across Europe.", w: "Luther's story" },
  { t: "Luther's Bible", c: "history", k: ["luther's bible", "german bible"], m: "Luther's translation of the Bible into everyday German. The New Testament came out in 1522 and the whole Bible in 1534. It helped ordinary people read God's word for themselves.", w: "The Wartburg, Wittenberg" },
  { t: "Katharina von Bora", c: "history", k: ["katharina von bora", "katie luther"], m: "A former nun who married Luther in 1525. She ran their large household, farm, and brewery, and cared for students and guests.", w: "Wittenberg, Luther's Trail" },
  { t: "Philip Melanchthon", c: "history", k: ["philip melanchthon", "melanchthon"], m: "Luther's friend and fellow teacher at Wittenberg. He was a gifted scholar of Greek and wrote the Augsburg Confession.", w: "Wittenberg, Augsburg" },
  { t: "Reformer", c: "history", k: ["reformer", "reformers"], m: "A person who worked to reform, or change, the church in the 1500s. Luther, Philip Melanchthon, and others were reformers.", w: "Church history" },
  { t: "The Freedom of a Christian", c: "history", k: ["freedom of a christian"], m: "A writing by Luther from 1520. It says a Christian is free through faith and, out of love, becomes a servant of all.", w: "Good Friday, Called and Sent" },
  { t: "Augsburg Confession", c: "history", a: 1, k: ["augsburg confession"], m: "A statement of what Lutherans believe, read to the emperor in 1530 in the city of Augsburg. Philip Melanchthon wrote it.", n: "Here confession means saying what you believe, not telling your sins.", w: "Lutheran teaching, church history" },
  { t: "Book of Concord", c: "history", a: 1, k: ["book of concord"], m: "The collection of Lutheran statements of faith, published in 1580. It includes the three creeds, the Augsburg Confession, and Luther's Small and Large Catechisms. Concord means agreement.", w: "Lutheran teaching" },
  { t: "Joint Declaration", c: "history", k: ["joint declaration"], m: "A document Lutheran and Roman Catholic leaders signed in 1999. It says God saves us by grace, through faith in Christ.", n: "Some differences remain, but the two churches don't see each other as enemies.", w: "Church history" },
  { t: "Council of Nicaea", c: "history", k: ["nicaea"], m: "A meeting of church leaders in the year 325, in the city of Nicaea. There they wrote the first form of the Nicene Creed.", w: "The Nicene Creed" },
  { t: "Pontius Pilate", x: 1, c: "history", a: 1, k: ["pontius pilate", "pilate"], m: "The Roman governor of Judea who sentenced Jesus to die on the cross. The creeds name him to say this happened in real history.", n: "Naming Pilate doesn't blame any group of people. Jesus died for the sins of all.", w: "The creeds, Good Friday" }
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
