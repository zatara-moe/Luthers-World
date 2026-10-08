/* ============================================================
   LUTHER'S WORLD · LEARN THE FAITH · English lesson content
   The nine books, stop by stop (STOPS, CHAPTERS, PRAYER, WASHED, TEN,
   RISEN, STORY, SENT, WORSHIP), plus the creeds, readings, reading
   checks and memory lines they share. The app (confirmation.html) and
   the static /learn/ pages both read this file. Spanish lives in
   es/books-es.js, which swaps its stops in after this loads.
   Edit lessons here, never inside confirmation.html.
   ============================================================ */
/* ================================================================
   THE CREED PATH · content
   Shaped by a real confirmation curriculum (five sessions on the creeds),
   and usable by anyone, anytime: confirmation, new members, or the curious.
   Scripture: retold in our own words, with a link to the full NRSV text.
   To show the NRSV text itself, set SCRIPTURE.mode to "quote" and add
   scripture-nrsv.js (kept aside until permission is confirmed). Creeds: the ecumenical
   ELLC texts used in Evangelical Lutheran Worship.
   Every "why" line and prayer describes what Lutherans teach, not one congregation's practice.
   ================================================================ */
var SCRIPTURE = { mode:"link", version:"NRSVUE", label:"NRSV" };
var QUOTES = {};
var ICON = {
  scroll:"M8 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8M8 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2M10 8h6M10 12h6M10 16h4",
  sun:"M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  key:"M7.5 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM10 10l10 10M15 15l2.5-2.5M18 18l2.5-2.5",
  flame:"M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z",
  pen:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4"
};

var APOSTLES = [
  "I believe in God, the Father almighty, creator of heaven and earth.",
  "I believe in Jesus Christ, God's only Son, our Lord, who was conceived by the Holy Spirit, born of the virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried; he descended to the dead. On the third day he rose again; he ascended into heaven, he is seated at the right hand of the Father, and he will come to judge the living and the dead.",
  "I believe in the Holy Spirit, the holy catholic church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen."
];
var NICENE = [
  "We believe in one God, the Father, the Almighty, maker of heaven and earth, of all that is, seen and unseen.",
  "We believe in one Lord, Jesus Christ, the only Son of God, eternally begotten of the Father, God from God, Light from Light, true God from true God, begotten, not made, of one Being with the Father; through him all things were made. For us and for our salvation he came down from heaven, was incarnate of the Holy Spirit and the virgin Mary and became truly human. For our sake he was crucified under Pontius Pilate; he suffered death and was buried. On the third day he rose again in accordance with the scriptures; he ascended into heaven and is seated at the right hand of the Father. He will come again in glory to judge the living and the dead, and his kingdom will have no end.",
  "We believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son,* who with the Father and the Son is worshiped and glorified, who has spoken through the prophets. We believe in one holy catholic and apostolic church. We acknowledge one baptism for the forgiveness of sins. We look for the resurrection of the dead, and the life of the world to come. Amen."
];

var GLOSS = {
  "council":"A group of leaders in Jerusalem. Some of them worked with Pilate against Jesus. They didn't speak for all Jewish people, and Joseph was one of those who said no.",
  "catholic":"Small c. It means universal: the whole church, everywhere, in every time. It includes Lutherans.",
  "almighty":"All-powerful. Nothing is beyond God's reach.",
  "Christ":"Greek for “anointed one.” It means the same thing as the Hebrew word Messiah.",
  "Advocate":"Jesus' name for the Holy Spirit: one who stands beside you and speaks up for you, like a helper.",
  "Messiah":"Hebrew for “anointed one,” the king God promised. In Greek the word is Christ.",
  "begotten":"Born from, not made. The creed's way of saying Jesus shares God's own being.",
  "Pentecost":"A Jewish harvest festival fifty days after Passover. The Holy Spirit came on this day.",
  "commandment":"A command from God. Jesus named loving God and loving neighbor as the greatest two.",
  "Sabbath":"The seventh day, set apart for rest. God rested after creating.",
  "*":"The words “and the Son” were added in the Western church centuries after Nicaea. Eastern churches never added them, so hymnals mark them."
};

var STOPS = [
{ n:1, slug:"nicaea", share:"The oldest words of faith, said together for seventeen centuries.", lines:["I believe in God, the Father almighty","creator of heaven and earth","I believe in Jesus Christ, God's only Son, our Lord","I believe in the Holy Spirit","the forgiveness of sins","the life everlasting"], key:"nicaea", place:"Nicaea, AD 325", arch:"The Council", icon:"scroll",
  acc:"#2e4c74", deep:"#1c3252", soft:"#dce4f0",
  question:"What is a creed, and why do we use them?",
  hook:"Long before anyone wrote a creed, God's people had a sentence they said every day: “Hear, O Israel.” Centuries later, in the city of Nicaea, church leaders argued for weeks and then wrote down what the whole church believes. Today you'll see why believing is something we say together.",
  readings:[
    { ref:"Deuteronomy 6:6–7", sum:"Moses tells God's people to keep God's words close to their hearts, and to talk about them with their children everywhere: at home, on the road, at bedtime, and in the morning.", gloss:[] },
    { ref:"Mark 12:29–31", sum:"Someone asks Jesus which commandment matters most. Jesus answers with the prayer God's people say every day, that the Lord our God is one, and names two commandments: love God with everything you are, and love your neighbor as yourself.", gloss:["commandment"] }
  ],
  creed:{ name:"The Apostles' Creed", lines:APOSTLES },
  terms:{
    CREED:{type:"idea",clue:"A short statement of what a community believes, said together",why:"It comes from the Latin credo, “I believe.” Saying it together reminds us we never believe alone."},
    SHEMA:{type:"thing",clue:"The prayer “Hear, O Israel” from Deuteronomy 6, which Jesus called the greatest commandment",why:"Jewish families still pray it every day. Jesus prayed it too."},
    TRINITY:{type:"idea",clue:"One God in three persons: Father, Son, and Holy Spirit",why:"The word isn't in the Bible, but the church found the truth there. Most creeds have three parts because of it."},
    MONOTHEISM:{type:"idea",clue:"Believing in only one God",why:"It's the first thing the Shema says: the Lord is one."},
    NICAEA:{type:"place",clue:"The city where church leaders met in AD 325 and wrote the first form of the Nicene Creed",why:"They argued for weeks about who Jesus is. Their answer is still said in churches around the world."},
    CATHOLIC:{type:"idea",clue:"A word in the creeds that means universal: the whole church everywhere",why:"Small c. It includes Lutherans, and every Christian in every time and place."}
  },
  gospel:"CREED",
  prompts:[
    { q:"What's a slogan or motto you know by heart? Why does it stick?" },
    { q:"In your own words, what are the two greatest commandments?" },
    { q:"Why do you think God asked people to write these words on their doorposts?" },
    { q:"What part of the Apostles' Creed stands out to you?", pick:["God the Father","creator of heaven and earth","Jesus rose again","the Holy Spirit","the forgiveness of sins","the communion of saints","life everlasting"], stem:"The part that stands out to me is " }
  ],
  quiz:[
    {q:"Which of these is not the name of a creed?",o:["Apostles'","Athanasian","Lutheran","Nicene"],a:2,why:"The Apostles', Nicene, and Athanasian are the three creeds most churches share. There's no separate Lutheran Creed: Lutherans say the same creeds as Christians around the world."},
    {q:"Which of these is not one of the three persons of the Trinity?",o:["Father","Son","Holy Spirit","Mary"],a:3,why:"Father, Son, and Holy Spirit. Lutherans honor Mary as the mother of Jesus and an example of faith, but she is not part of the Trinity."},
    {q:"The belief in only one God is called…",o:["Unitarianism","monotheism","Christianity","relativism"],a:1,why:"Mono means one, theos means God. Jews, Christians, and Muslims are all monotheists."},
    {q:"A creed is…",o:["a prayer we say out loud","a hymn","a statement of shared beliefs","another name for the pulpit"],a:2,why:"A creed says what we believe together. We often say it in worship, but it's a statement of faith."},
    {q:"Christian creeds are based on…",o:["a pastor's sermon","Luther's writings","the hymnal","biblical statements of belief"],a:3,why:"Every line of the creeds grows out of Scripture."},
    {q:"The very first short creeds, like “Jesus is Lord,” come from…",o:["the New Testament itself","the Middle Ages","the Reformation","when Lutherans first came to North America"],a:0,why:"Short creeds like “Jesus is Lord” are already in the New Testament. The longer Nicene Creed came later, in AD 325."},
    {q:"Creeds are important to the church for…",o:["guarding against false teachings","maintaining Christian unity","teaching new believers","all of the above"],a:3,why:"All three. Creeds protect, unite, and teach."},
    {q:"Who was the Lutheran church named after?",o:["Martin Luther","Martin Luther King Jr.","Katie Luther","a place, not a person"],a:0,why:"Martin Luther, though he himself didn't love the idea of a church named after him."}
  ],
  reflect:{ q:"Why say what we believe out loud, together?", answers:[
    {src:"Deuteronomy 6:7 · in our words",ref:"Deuteronomy 6:7",text:"Talk about God's words with your children, at home and on the road, at night and in the morning."},
    {src:"Mark 12:29 · in our words",ref:"Mark 12:29",text:"Jesus names the prayer God's people say every day: the Lord our God is one."},
    {src:"The Apostles' Creed",text:"I believe in God, the Father almighty, creator of heaven and earth."}
  ]},
  go:{ title:"This Sunday, notice when the congregation says a creed together.", body:"Which one was it? Who was standing near you? Save one line you heard to your pocket." },
  stampLine:"You heard the oldest words of faith, and saw why we say them together.",
  parent:{ open:"God, help us listen to each other tonight. Amen.", qs:[
    {ask:"“What's a saying our family repeats a lot?”",help:"Listen for",text:"Anything counts. Family sayings work like tiny creeds: they tell us who we are."},
    {ask:"“Why do you think churches say the same creeds again and again?”",help:"If they say “it's boring”",text:"That's honest. Ask: what's something you'd never want to stop saying to people you love?"},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther asked it after every part of the Small Catechism. It turns a lesson into something you live."}
  ], share:"Tell which creed you grew up saying, or one line of it you've always liked." },
  leader:{
    pray:"“God of all generations, your people have always said your words together. Open our ears and our hearts today, so we can hear what we believe. Amen.”",
    open:{say:"Think of a slogan everyone knows. A sports brand, a restaurant, a song.",ask:"Why do some words stick with us for years?",tip:"Go first if it's quiet. Pick something funny."},
    read:{say:"God's people have been saying these words for many centuries. Let's read them.",ask:"Who wants to read the first card?",tip:"Nobody has to read aloud. You can read it, or ask a volunteer."},
    talk:{say:"A creed is a slogan for faith, except it's true and it's ours. Luther would ask: what does this mean?",ask:"Which line of the Apostles' Creed would you keep if you could only keep one?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“God, thank you for words that are older than all of us. Go with us this week. Amen.”",ask:"Before we pray: what one line are you keeping?",tip:"Remind students about this week's go and do."}
  }
},
{ n:2, slug:"creation", share:"Everything God made, and why God called it very good.", lines:["I believe in God, the Father almighty","creator of heaven and earth","maker of heaven and earth","of all that is, seen and unseen"], key:"creation", place:"Creation", arch:"The Maker", icon:"sun",
  acc:"#3e6b3f", deep:"#274a28", soft:"#dceedc",
  question:"What do we say about God the Creator?",
  hook:"Every creed begins in the same place: God made everything. Before light, before land, before you, God spoke, and it was good. Today you'll look at the world as something made on purpose.",
  readings:[
    { ref:"Genesis 1:1–2", sum:"In the beginning, God creates the heavens and the earth. Before anything has shape, a wind from God moves over the dark waters.", gloss:[] },
    { ref:"Genesis 1:27", sum:"God creates human beings, male and female, in God's own image.", gloss:[] },
    { ref:"Genesis 1:31", sum:"God looks at everything God has made and calls it very good.", gloss:[] }
  ],
  creed:{ name:"The First Article, with Luther's explanation", lines:[APOSTLES[0], NICENE[0], "What does this mean? I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them; in addition thereto, clothing and shoes, meat and drink, house and homestead, wife and children, fields, cattle, and all my goods; that He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me; for all which I owe it to Him to thank, praise, serve, and obey Him. This is most certainly true."] },
  terms:{
    CREATOR:{type:"person",clue:"What the first part of every creed calls God",why:"Before anything else, the creeds say who made everything, and that it matters."},
    SABBATH:{type:"idea",clue:"The seventh day, when God rested and blessed rest",why:"Rest isn't laziness. It's a gift God built into creation."},
    IMAGE:{type:"idea",clue:"What every human is made in, according to Genesis 1:27",why:"Every person you meet carries God's image. That's why every person has dignity."},
    GOOD:{type:"idea",clue:"The word God says over creation again and again in Genesis 1",why:"The world is not an accident or a mistake. God called it very good."},
    STEWARD:{type:"person",clue:"Someone who takes care of what belongs to another, like we care for God's creation",why:"Luther's Small Catechism says God gives us everything we need. Stewards protect it and share it."},
    STARS:{type:"thing",clue:"Made on the fourth day, along with the sun and moon",why:"Ancient people often worshiped the stars. Genesis says they're simply things God made."}
  },
  gospel:"GOOD",
  prompts:[
    { q:"Who's an artist, musician, or athlete you admire? What do they create?" },
    { q:"How do you understand God creating the world?" },
    { q:"What words would you use to describe God the Creator?", pick:["maker","artist","generous","powerful","patient","creative","caring","beyond everything"], stem:"God the Creator is " }
  ],
  quiz:[
    {q:"According to Genesis 1, what was created on the fourth day?",o:["Ants","Trees","Cows","Stars"],a:3,why:"Day four: the sun, the moon, and the stars."},
    {q:"The seventh day was set aside as a day for…",o:["football","shopping","sabbath","calling friends"],a:2,why:"Sabbath means rest. God rested and blessed the day."},
    {q:"Which of the following did God create?",o:["Animals","Your clothes","Your house","All of the above"],a:3,why:"God made the animals directly, and gives people the gifts and materials to make clothes and houses. Luther's catechism says God provides clothing, shoes, house, and home."},
    {q:"The Latin phrase creatio ex nihilo means…",o:["God created everything out of nothing","God used an instruction manual","snakes with legs are called ex nihilo snakes","creating something with tempting trees"],a:0,why:"Nothing existed before God. Everything that is comes from God's word."},
    {q:"Genesis tells about creation in chapter 1, and again in a different way in chapter 2.",o:["True","False"],a:0,why:"True. Genesis 1 tells the seven days. Genesis 2 tells the story of the garden."},
    {q:"God created everything long ago and now just sits back and watches.",o:["True","False"],a:1,why:"False. Christians believe God keeps creating and caring for the world every day."}
  ],
  reflect:{ q:"What do you say about God the Creator?", answers:[
    {src:"Genesis 1:31 · in our words",ref:"Genesis 1:31",text:"God looked at everything God had made, and it was very good."},
    {src:"The Apostles' Creed",text:"I believe in God, the Father almighty, creator of heaven and earth."},
    {src:"The Nicene Creed",text:"Maker of heaven and earth, of all that is, seen and unseen."}
  ]},
  go:{ title:"Spend ten minutes outside this week, without your phone.", body:"Notice one thing God made that you've never really looked at. Add it to your pocket." },
  stampLine:"You looked at the world as something made on purpose, and called it good.",
  parent:{ open:"Creator God, thank you for this table and everyone at it. Amen.", qs:[
    {ask:"“What's something beautiful you noticed this week?”",help:"Listen for",text:"Small things count: a sunset, a dog, a song. That's where the creed starts."},
    {ask:"“Do you think science and faith fight each other?”",help:"If they say “yes”",text:"Many Lutherans see Genesis telling who made the world and why, while science explores how. You can hold both."},
    {ask:"“What does it mean that everyone is made in God's image?”",help:"Why this question",text:"It turns a Bible verse into how we treat people at school and at home."}
  ], share:"Tell about a place in creation where you've felt close to God." },
  leader:{
    pray:"“Creator God, you made the stars and you made each of us. Help us notice your work today. Amen.”",
    open:{say:"Name an artist, musician, or athlete you admire.",ask:"What do they create that no one else could?",tip:"Let students name anyone. Creativity is the point."},
    read:{say:"The Bible starts with God creating, over and over, and calling it good.",ask:"What word shows up again and again in Genesis 1?",tip:"The answer is “good.” Let them find it."},
    talk:{say:"The first part of every creed is about God the Creator. Luther would ask: what does this mean?",ask:"If God made everything good, what does that mean for how we treat the earth and each other?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Maker of all things, thank you for making us. Send us out to care for your world. Amen.”",ask:"Before we pray: what one line are you keeping?",tip:"Remind students about this week's go and do."}
  }
},
{ n:3, slug:"caesarea-philippi", share:"Jesus gave Peter the keys of the kingdom.", lines:["God's only Son, our Lord","born of the virgin Mary","On the third day he rose again","he will come to judge the living and the dead"], key:"caesarea", place:"Caesarea Philippi", arch:"The Question", icon:"key",
  acc:"#8a4f14", deep:"#5c3410", soft:"#f5dfc0",
  question:"What do we say about Jesus?",
  hook:"A city far north of Jerusalem, full of shrines to other gods. Everyone there had an answer about who was divine. That's where Jesus stops and asks his friends a question.",
  readings:[
    { ref:"Matthew 16:15–16", sum:"Jesus asks his disciples who they say he is. Peter answers that Jesus is the Messiah, the Son of the living God.", gloss:["Messiah"] },
    { ref:"John 14:6", sum:"Jesus tells Thomas that he himself is the way, the truth, and the life, and the one who brings us to the Father.", gloss:[] }
  ],
  creed:{ name:"The Second Article, with Luther's explanation", lines:[APOSTLES[1], "What does this mean? I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord, who has redeemed me, a lost and condemned creature, purchased and won me from all sins, from death, and from the power of the devil, not with gold or silver, but with His holy, precious blood and with His innocent suffering and death, in order that I may be His own, and live under Him in His kingdom, and serve Him in everlasting righteousness, innocence, and blessedness, even as He is risen from the dead, lives and reigns to all eternity. This is most certainly true."] },
  terms:{
    MESSIAH:{type:"person",clue:"The anointed one God promised. In Greek, the Christ.",why:"Peter's answer, “You are the Messiah,” is the heart of every creed's second part."},
    PETER:{type:"person",clue:"The disciple who answered, “You are the Messiah, the Son of the living God.”",why:"A few verses later he got it wrong, and Jesus kept him anyway. There's room for us too."},
    KEYS:{type:"thing",clue:"What Jesus promised to give Peter, a sign of the kingdom",why:"Lutherans have long tied the keys to forgiveness. The church opens the door by forgiving sins."},
    SALVATION:{type:"idea",clue:"Being rescued from sin and death, as a free gift",why:"We don't earn it. Christ gives it. That's grace."},
    CROSS:{type:"thing",clue:"What Jesus said his followers would take up",why:"Luther taught that God is found where we least expect: in the cross, in suffering, and in love."},
    WAY:{type:"idea",clue:"Jesus said, “I am the ___, the truth, and the life.”",why:"Jesus is more than a guide who points the way. He is the path."}
  },
  gospel:"SALVATION",
  prompts:[
    { q:"How do other people describe Jesus in these readings?" },
    { q:"What does Jesus promise his followers?" },
    { q:"How would you describe Jesus to a friend who has never heard of him?", pick:["a teacher","God with us","a friend","the Messiah","someone who forgives","keeps his promises","rose from the dead","shows us what God is like","rescues people"], stem:"Jesus is " }
  ],
  quiz:[
    {q:"Jesus is…",o:["Savior","Messiah","God","all of the above"],a:3,why:"All three. The creeds say he is God's only Son, our Lord, who saves."},
    {q:"Jesus was born…",o:["to the virgin Mary","fully human and fully divine","A only","A and B"],a:3,why:"The creed says born of the virgin Mary, and the church teaches he is fully human and fully divine."},
    {q:"Pontius Pilate was…",o:["an airline pilot for Rome Air","ruler of Egypt","the Roman governor over Jerusalem","center for the Roman basketball team"],a:2,why:"He was the Roman governor of Judea. The creed names him so we remember this happened in real history."},
    {q:"Salvation is…",o:["earned through good works","a free gift","only for people who believe the right things","given only to people who have not sinned"],a:1,why:"A free gift. That's the heart of Lutheran faith: grace."},
    {q:"“Righteousness” is something…",o:["you can achieve by hard work","you can achieve by much prayer","you can achieve by trying your very best","Christ gives by his death and resurrection"],a:3,why:"Luther discovered this in Romans 1:17: God's righteousness is a gift, not a test."},
    {q:"Redemption is…",o:["what the bank does when you deposit money","the opposite of crucifixion","being rescued from sin and death","a goofy word"],a:2,why:"To redeem means to buy back or rescue. Christ rescues us."},
    {q:"The longest part of the Apostles' Creed is…",o:["the first part","the second part","the third part","none: they're all the same length"],a:1,why:"The second part, about Jesus. The church had the most to say about him."}
  ],
  reflect:{ q:"Who do you say Jesus is?", answers:[
    {src:"Matthew 16:16 · in our words",ref:"Matthew 16:16",text:"Peter tells Jesus: you are the Messiah, the Son of the living God."},
    {src:"The Apostles' Creed",text:"I believe in Jesus Christ, God's only Son, our Lord."},
    {src:"The Nicene Creed",text:"True God from true God, begotten, not made."}
  ]},
  go:{ title:"Ask one older member: “Who do you say Jesus is?”", body:"Coffee hour counts. Save one thing they say to your pocket. Creeds are written with many minds and hearts." },
  stampLine:"Jesus gave Peter the keys of the kingdom. You heard Peter's answer, and gave your own.",
  parent:{ open:"Jesus, help us be honest with each other tonight. Amen.", qs:[
    {ask:"“Who did people think Jesus was, back then?”",help:"Listen for",text:"A prophet, John the Baptist come back, Elijah. Matthew 16 lists them."},
    {ask:"“Who do you think he is? Not the right answer. Your answer.”",help:"If they say “I don't know”",text:"That's honest. Peter got it right, then got it wrong a few verses later. Faith has room for that."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"It builds on Luther's catechism question, “What does this mean?” It turns a story into something you live."}
  ], share:"Tell one short moment when faith in Jesus mattered to you. One minute is plenty." },
  leader:{
    pray:"“Lord Jesus, you asked your friends who they thought you were. Open our minds and our mouths today, so we can answer honestly. Amen.”",
    open:{say:"Think of someone everyone describes differently. A coach, a musician, a teacher.",ask:"What would three different people say about them?",tip:"If it goes quiet, go first. Pick someone funny."},
    read:{say:"Jesus asked his friends the same kind of question, in a city full of other gods.",ask:"Who wants to read the first card?",tip:"Nobody has to read aloud. You can read it for the group."},
    talk:{say:"People had lots of answers about Jesus. Peter had one too. Luther would ask: what does this mean?",ask:"Who do you say Jesus is? What does that mean for your week?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“God, thank you for every question we asked today. Go with us this week. Amen.”",ask:"Before we pray: what one line are you keeping?",tip:"Remind students about this week's go and do."}
  }
},
{ n:4, slug:"pentecost", share:"Wind, fire, and the good news in every language at once.", lines:["I believe in the Holy Spirit","the communion of saints","the forgiveness of sins","the resurrection of the body","the life everlasting"], key:"pentecost", place:"Jerusalem at Pentecost", arch:"The Wind", icon:"flame",
  acc:"#a52a33", deep:"#7e141c", soft:"#f5d9d9",
  question:"What do we say about the Holy Spirit?",
  hook:"Fifty days after Easter, Jesus' friends are together in one room. Suddenly there's a sound like a roaring wind, something like fire, and everyone hears the good news in their own language. The Holy Spirit has arrived.",
  readings:[
    { ref:"John 14:26", sum:"Jesus promises that the Father will send the Holy Spirit, the Advocate, to teach the disciples and remind them of everything Jesus said.", gloss:["Advocate"] },
    { ref:"Acts 2:2–4", sum:"On Pentecost, a sound like a rushing wind fills the house. Something like tongues of fire rests on each disciple. They are filled with the Holy Spirit and begin speaking in other languages.", gloss:[] }
  ],
  creed:{ name:"The Third Article, with Luther's explanation", lines:[APOSTLES[2], "What does this mean? I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith; even as He calls, gathers, enlightens, and sanctifies the whole Christian Church on earth, and keeps it with Jesus Christ in the one true faith; in which Christian Church He forgives daily and richly all sins to me and all believers, and at the last day will raise up me and all the dead, and will give to me and to all believers in Christ everlasting life. This is most certainly true."] },
  terms:{
    PENTECOST:{type:"event",clue:"The day the Holy Spirit came, fifty days after Easter",why:"Some call it the church's birthday. It's why many churches use red that Sunday."},
    ADVOCATE:{type:"person",clue:"Jesus' name for the Holy Spirit in John 14: one who stands beside you",why:"The Spirit isn't far away. The Spirit stands with you, teaching and reminding."},
    WIND:{type:"thing",clue:"The sound that filled the house at Pentecost",why:"In both Hebrew and Greek, one word means spirit, breath, and wind."},
    FIRE:{type:"thing",clue:"What appeared over each disciple at Pentecost",why:"Fire gives warmth and light. The Spirit gives courage to speak."},
    RED:{type:"idea",clue:"The church's color for the Day of Pentecost",why:"In many churches, look for it on the altar and on what worship leaders wear on Pentecost Sunday."},
    LANGUAGES:{type:"thing",clue:"What the disciples suddenly spoke, so everyone could understand",why:"God's good news isn't for one people or one language. It's for everyone."}
  },
  gospel:"ADVOCATE",
  prompts:[
    { q:"In John 14, how does Jesus describe the Advocate, and what will the Spirit do?" },
    { q:"In Acts, what does the Holy Spirit cause people to do?" },
    { q:"What words would you use to describe what the Holy Spirit does?", pick:["gives courage","teaches","reminds","comforts","brings people together","gives life","helps us pray","stays with us"], stem:"The Holy Spirit " }
  ],
  quiz:[
    {q:"Pentecost comes…",o:["the first Sunday after June 1","the first day of summer","50 days after Easter","whenever it rains"],a:2,why:"The name comes from the Greek word for fiftieth. Count fifty days from Easter."},
    {q:"The color the church uses for the Day of Pentecost is…",o:["purple","red","green","white"],a:1,why:"Red, for the fire of the Spirit. (The long season after Pentecost is green.)"},
    {q:"Pentecost happened in…",o:["Bethlehem","Jerusalem","Nazareth","Rome"],a:1,why:"Jerusalem, where people from many nations had gathered for the festival."},
    {q:"At Pentecost, people heard the disciples…",o:["singing","taking up a collection","chanting for more food","speaking in many languages"],a:3,why:"Everyone heard the good news in their own language."},
    {q:"Pentecost is celebrated as the day…",o:["Jesus first entered the temple","the Holy Spirit came","Peter went to Rome","Saul met Christ on the road"],a:1,why:"The day the Holy Spirit came to the disciples."},
    {q:"The Holy Spirit was around…",o:["before Jesus","after Jesus","with Jesus","all of the above"],a:3,why:"All of the above. The Spirit moved over the waters at creation and has always been God."},
    {q:"The Holy Spirit can easily be defined by…",o:["fire","wind","water","none of these: the Spirit is hard to define"],a:3,why:"The Bible uses fire, wind, water, and a dove as pictures, but none of them captures the Spirit completely."},
    {q:"The Holy Spirit is…",o:["the same as God the Father","the same as Jesus","one of the three persons of the Triune God","just hanging out alone"],a:2,why:"One God, three persons. The Spirit is fully God, not the Father and not the Son."}
  ],
  reflect:{ q:"What does the Holy Spirit do?", answers:[
    {src:"John 14:26 · in our words",ref:"John 14:26",text:"The Holy Spirit will teach us and remind us of everything Jesus said."},
    {src:"The Nicene Creed",text:"We believe in the Holy Spirit, the Lord, the giver of life."},
    {src:"Luther's Small Catechism · in our words",text:"Luther taught that the Holy Spirit calls us to faith through the good news."}
  ]},
  go:{ title:"On Sunday, look for something red in the sanctuary.", body:"Or ask someone at church about a time the Spirit helped them speak up. Save what you notice to your pocket." },
  stampLine:"The Spirit came like wind and fire. You named what the Spirit does in your own words.",
  parent:{ open:"Holy Spirit, be with us at this table. Amen.", qs:[
    {ask:"“Have you ever felt brave when you didn't expect to?”",help:"Listen for",text:"That's a doorway to talking about the Spirit giving courage."},
    {ask:"“Why do you think the Spirit came with many languages?”",help:"If they're not sure",text:"God wanted everyone to understand. No one is left out of the good news."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question turns Pentecost into something you notice at school and at home."}
  ], share:"Tell about a time someone's words came at just the right moment for you." },
  leader:{
    pray:"“Come, Holy Spirit. Fill this room the way you filled that house in Jerusalem, and give us courage to speak. Amen.”",
    open:{say:"Think of a time you were nervous to speak up.",ask:"What helped you find the words?",tip:"Share your own story first. Keep it short."},
    read:{say:"Jesus promised a helper. Then one morning in Jerusalem, it happened.",ask:"Who wants to read the first card?",tip:"Nobody has to read aloud. You can read it for the group."},
    talk:{say:"The third part of the creed is about the Holy Spirit. Luther would ask: what does this mean?",ask:"Where have you seen the Spirit bring people together?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Spirit of God, go with us this week. Give us words when we need them. Amen.”",ask:"Before we pray: what one line are you keeping?",tip:"Next week students write their own creed. Remind them to bring their pocket lines."}
  }
},
{ n:5, slug:"your-table", share:"A statement of faith, in my own words.", lines:["maker of heaven and earth","Light from Light, true God from true God","For us and for our salvation","the Lord, the giver of life","his kingdom will have no end","the life of the world to come"], key:"table", place:"Your Table", arch:"The Confessor", icon:"pen",
  acc:"#7a5c14", deep:"#5c4610", soft:"#faf3e2",
  question:"What do you say about faith and God?",
  hook:"You've heard what the church has said for two thousand years. Now it's your turn. Your creed doesn't need fancy words, and it doesn't need to be long. It needs to be yours.",
  readings:[],
  creed:{ name:"The Nicene Creed", lines:NICENE },
  terms:{},
  gospel:null,
  prompts:[],
  quiz:[],
  reflect:null,
  go:{ title:"Share your creed draft with a mentor, leader, or trusted adult at church.", body:"It's a conversation, not a test." },
  stampLine:"You said what you believe, in your own words. Your church family will be glad to hear it.",
  parent:{ open:"God, thank you for the faith growing in our home. Amen.", qs:[
    {ask:"“Can I hear your creed, or even just one line?”",help:"Listen for",text:"Don't correct. Ask what they mean by the line they're proudest of."},
    {ask:"“What's one thing you believe now that you didn't a few weeks ago?”",help:"If they're not sure",text:"That's okay. When you're confirmed, you say yes to what God already promised you at baptism."},
    {ask:"“Do you know the day you were baptized?”",help:"Why this question",text:"Look it up together. Their creed page has a place for the date. If they haven't been baptized, that's okay. Talk about what Baptism is, and that it's a gift for any age."}
  ], share:"Tell them one line you'd put in your own creed." },
  leader:{
    pray:"“God, you called each of us by name at baptism. Today help us find our own words to answer you. Amen.”",
    open:{say:"Most creeds have three parts: Creator, Savior, Spirit.",ask:"Which part do you already know what you want to say?",tip:"Some students will want the three-part shape, some won't. Both are fine."},
    read:{say:"Here's the Nicene Creed, the one said by Christians all over the world.",ask:"Which line feels most like yours?",tip:"If no one wants to read aloud, read it yourself."},
    talk:{say:"Now open your pocket. Everything you saved is waiting.",ask:"What's one line you'll keep in your creed, and why?",tip:"Let quiet students write the whole time. Sharing can wait."},
    close:{say:"“God, thank you for every word written today. Bless each creed, and bless the one who wrote it. Amen.”",ask:"Who will share their draft with a mentor or leader this week?",tip:"Have each learner show their draft to a mentor or leader first. If your congregation shares creeds in worship, they can share it there too."}
  }
}
];

var HARD = [
  {q:"Did God really make the world in six days?",a:"Genesis 1 tells us who made the world and that it is good. Many Lutherans read it as true without reading it as a science textbook. Faith and science do not have to be enemies."},
  {q:"Why does the creed say “catholic”?",a:"Small c. It means universal: the whole church, everywhere, in every time. It does not mean only the Roman Catholic Church."},
  {q:"What does the star by “and the Son” mean?",a:"Those words were added in the Western church centuries after the Council of Nicaea. Eastern churches never added them, so the hymnal marks them to show the history."},
  {q:"What if I'm not sure I believe all of it?",a:"You're in good company. Confirmation is saying yes to the promise God made at your baptism, and that promise doesn't depend on having no questions."},
  {q:"What if I was never baptized?",a:"You're welcome here, and you can do every stop. Baptism is a gift for any age. Many churches baptize older kids and adults, sometimes as part of confirmation. Talk with a leader at your church when you're ready. There's no test to pass first."},
  {q:"Why do bad things happen if God is good?",a:"Christians have wrestled with this for a long time. The cross shows God doesn't stay far away from suffering. It's okay to say: I don't know, but I believe God is with us in it."},
  {q:"Are Lutherans and Catholics enemies?",a:"No. In 1999, Lutheran and Roman Catholic church leaders signed a joint statement. They agreed on basic truths about how God saves us: by grace, through faith in Christ, and not because of anything we earn. Some differences remain."}
];

var STEPS = [["hook","Hook"],["read","Read"],["play","Practice"],["write","Write"],["reflect","Reflect"],["go","Go"],["keep","Keep"]];
var STEPS5 = [["hook","Hook"],["read","Read"],["write","Write"],["go","Go"],["keep","Keep"]];
var DEFAULT_DATES = []; /* evergreen: no built-in class dates */

/* ================================================================
   HOW THE CHURCH GOT HERE · content (history and traditions, any age)
   Written fresh from standard sources; the class's original notes had
   date errors. Each chapter adds one event to the class timeline.
   ================================================================ */
ICON.church="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5";
ICON.cal="M4 5h16v16H4zM4 9h16M9 3v4M15 3v4";
ICON.staff="M8 21V8a4 4 0 0 1 8 0v1";
ICON.star="M12 3l2.5 5.5L20 9l-4.5 4 1.2 6L12 16l-4.7 3 1.2-6L4 9l5.5-.5z";
ICON.crown="M3 18h18M4 18l-1-10 5 4 4-7 4 7 5-4-1 10";
ICON.book="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h7z";
ICON.drop="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z";
ICON.wheat="M12 21V8M12 8c-3 0-4-3-4-5 3 0 4 2 4 5zM12 8c3 0 4-3 4-5-3 0-4 2-4 5zM12 14c-3 0-4-3-4-5 3 0 4 2 4 5zM12 14c3 0 4-3 4-5-3 0-4 2-4 5z";
ICON.spark="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5L19 19M5 19l3.5-3.5M15.5 8.5L19 5";

var CHURCH_DATES=[];

var CHAPTERS=[
{ n:1, slug:"church-history", share:"Two thousand years of the church, in ten minutes.", key:"history", place:"From Jesus' friends to the ELCA", short:"Two thousand years", arch:"The long story", icon:"church",
  acc:"#3c4854", deep:"#2c3640", soft:"#dce3e8",
  question:"How did a few friends of Jesus become a church of millions?",
  hook:"It started with a handful of people in Jerusalem who couldn't stop talking about an empty tomb. Two thousand years later, you're part of the same story. Today you'll walk the whole thing in ten minutes.",
  article:[
    "Around AD 30, Jesus' first followers began telling the good news in Jerusalem. The apostle Paul's letters, written in the 50s, are the oldest writings in the New Testament. The Gospel of Mark followed around AD 70.",
    "Early Christians were often misunderstood. Some Romans thought they were strange, even dangerous, and at times they were persecuted. Then in 313 the emperor Constantine made Christianity legal, and in 325 church leaders met at Nicaea and wrote the first form of the Nicene Creed.",
    "In 1054, the church in the East and the church in the West split apart. Today we call them the Orthodox and Roman Catholic churches. In 1517, a monk named Martin Luther asked hard questions about forgiveness. That started the Reformation.",
    "In the 1600s, Lutherans began coming to North America. Swedish Lutherans settled along the Delaware River in 1638. Others came to what is now New York and the Virgin Islands. Over time, many Lutheran church groups formed. Three of them voted in 1987 to join together, and on January 1, 1988, they began as one church: the Evangelical Lutheran Church in America, or ELCA."
  ],
  readings:[{ ref:"Acts 2:42", sum:"The first Christians stay close to the apostles' teaching, to one another, to sharing bread, and to prayer.",gloss:[]}],
  terms:{
    APOSTLE:{type:"person",clue:"Someone sent out to share the good news, like the first leaders of the church",why:"Apostle means “one who is sent.” Every Christian is sent out too."},
    CONSTANTINE:{type:"person",clue:"The Roman emperor who made Christianity legal in 313",why:"Christians could now worship and build churches in the open without fear of the law."},
    SCHISM:{type:"event",clue:"The split in 1054 between the Eastern and Western churches",why:"Schism means a split. Christians today still pray and work to heal divisions."},
    REFORMATION:{type:"event",clue:"The movement that began in 1517 to reform the church",why:"Luther wanted to fix the church he loved, not start a new one."},
    ELCA:{type:"thing",clue:"The church that began on January 1, 1988, when three Lutheran churches joined together",why:"It's our church family today: thousands of congregations across the United States and the Caribbean."}
  },
  gospel:"REFORMATION", quiz:[],
  talk:{ q:"If the church's story is a very long book, what would you want our chapter to be about?", pick:["welcoming people","helping neighbors","telling the good news","music","caring for creation","young people leading"] },
  go:{ title:"Find out when your congregation was founded.", body:"Ask the church office or an older member. What was happening in the world that year? Save it to your pocket." },
  event:{year:30,label:"About AD 30",text:"Jesus' friends begin telling the good news in Jerusalem"},
  stampLine:"You walked two thousand years in ten minutes, and found your own place in the story.",
  parent:{ open:"God of every generation, thank you for the people who passed faith on to us. Amen.", qs:[
    {ask:"“Who taught you about faith when you were my age?”",help:"If you're the one answering",text:"Name one person. It shows your student that faith is passed hand to hand."},
    {ask:"“What surprised you in the church's story?”",help:"Listen for",text:"Persecution, the split in 1054, Luther. Any of it is a good doorway."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther asked it after everything. It turns history into something you live."}
  ], share:"Tell how our family came to this church, or to faith at all." },
  leader:{
    pray:"“God of the ages, your church has carried the good news for two thousand years. Help us see our place in the story. Amen.”",
    open:{say:"Think of the oldest thing in your house.",ask:"How did it get passed down to you?",tip:"Share your own first. Something small and funny works."},
    read:{say:"Tonight we cover two thousand years in about eight minutes.",ask:"Which moment would you have wanted to see?",tip:"Take turns reading one paragraph each, or read it yourself."},
    talk:{say:"Every generation added a chapter. Luther would ask: what does this mean?",ask:"What would you want our congregation's chapter to be about?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for everyone who carried the faith to us. Make us good carriers too. Amen.”",ask:"Before we pray: what's one date you'll remember?",tip:"This week's go and do: find out when your congregation was founded."}
  }
},
{ n:2, slug:"seasons-and-colors", share:"Why the church has its own calendar, with colors to match.", key:"year", place:"The church year and its colors", short:"The church year", arch:"The seasons", icon:"cal",
  acc:"#3e6b3f", deep:"#274a28", soft:"#dceedc",
  question:"Why does the church have its own calendar, and what do the colors mean?",
  hook:"Your school year starts in the fall. The church year starts in Advent, four Sundays before Christmas. Every season has a color, and once you know them, you can walk into church and tell what time it is.",
  article:[
    "The church year walks through the life of Jesus every year. It begins with Advent, four weeks of waiting and hope before Christmas. Many ELCA congregations use blue for Advent, and some use purple.",
    "Christmas and Easter are the two great festivals, and their color is white, for joy and light. Christmas lasts twelve days. Easter isn't one day but a fifty-day season. The Council of Nicaea in 325 helped set how Christians decide Easter's date.",
    "Lent is forty days, not counting Sundays, of turning back to God before Easter. Its color is purple. On the Day of Pentecost the color is red, for the fire of the Holy Spirit. Red also appears on Reformation Sunday.",
    "The longest season is the time after Pentecost, from early summer until late November. Its color is green, for growing. If you see green on the altar in summer or fall, that's why."
  ],
  readings:[{ ref:"Ecclesiastes 3:1", sum:"There is a right time for everything that happens under heaven.",gloss:[]}],
  terms:{
    ADVENT:{type:"season",clue:"The four weeks of waiting and hope that begin the church year",why:"Advent means “coming.” We wait for Christmas, and for Christ to come again."},
    LENT:{type:"season",clue:"Forty days of turning back to God before Easter, marked by purple",why:"Lent isn't about being gloomy. It's about making room for God."},
    EASTER:{type:"season",clue:"A fifty-day season of joy, marked by white",why:"Easter is so big the church celebrates it for seven weeks."},
    GREEN:{type:"color",clue:"The color of the long season after Pentecost, for growing",why:"Most Sundays of the year are green. Faith grows slowly, like plants."},
    PARAMENTS:{type:"thing",clue:"The colored cloths on the altar and pulpit that change with the seasons",why:"They're a quiet way the sanctuary tells you what time it is in the church year."}
  },
  gospel:"EASTER", quiz:[],
  talk:{ q:"Which season of the church year feels most like where you are right now?", pick:["Advent: waiting","Christmas: joy","Epiphany: seeing clearly","Lent: starting over","Easter: new life","Pentecost: courage","green: growing"] },
  go:{ title:"This Sunday, check the color of the paraments.", body:"What color are the cloths on the altar and pulpit? What season does that mean? Save it to your pocket." },
  event:{year:325,label:"AD 325",text:"The Council of Nicaea helps set the date of Easter"},
  stampLine:"You learned to read the church's calendar. Now every Sunday tells you what time it is.",
  parent:{ open:"God of every season, thank you for this time together. Amen.", qs:[
    {ask:"“What's your favorite season of the church year?”",help:"Listen for",text:"Christmas is a common answer. Ask what they'd miss if it disappeared."},
    {ask:"“Why do you think Easter lasts fifty days?”",help:"If they're not sure",text:"Because resurrection is too big for one day. That's a good answer to share."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe your family marks a season at home: an Advent wreath, a Lent practice."}
  ], share:"Tell about a church season or tradition you remember from growing up." },
  leader:{
    pray:"“God of time and seasons, teach us to notice where we are in your story. Amen.”",
    open:{say:"Name your favorite season of the year.",ask:"What makes it feel different from the others?",tip:"Then ask if anyone knows the church has seasons too."},
    read:{say:"The church has its own calendar, and it has colors.",ask:"What color should be on the altar right now?",tip:"If you can, bring a parament or photo to show."},
    talk:{say:"The church year retells Jesus' life every year. Luther would ask: what does this mean?",ask:"Which season feels most like your life right now, and why?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for every season, the waiting ones and the joyful ones. Amen.”",ask:"Before we pray: which color will you look for Sunday?",tip:"This week's go and do: check the paraments."}
  }
},
{ n:3, slug:"church-leaders", share:"Pastors, deacons, and a calling for everyone.", key:"leaders", place:"Who leads the church", short:"Leaders", arch:"The callings", icon:"staff",
  acc:"#2e4c74", deep:"#1c3252", soft:"#dce4f0",
  question:"Who leads the church, and do you have a calling too?",
  hook:"Pastors preach and baptize. Councils make decisions. But Luther said something surprising: every baptized Christian is a priest. Today you'll find out who leads the church, and where you fit.",
  article:[
    "In the ELCA, pastors are called to preach, teach, and lead worship, and to baptize and share the Lord's Supper. Deacons are ordained too. They are called to Word and Service, often in places like hospitals, schools, and outreach ministries.",
    "Every congregation also has a church council. The congregation chooses its members to make decisions together. Congregations belong to a synod, a group of churches in one region, led by a bishop. The whole ELCA has one presiding bishop.",
    "In 1520 Luther wrote that all baptized Christians are priests. Today this idea is often called the priesthood of all believers. A farmer, a parent, and a shoemaker serve God in their work just as truly as a monk does.",
    "This is called vocation. God calls every person to serve others wherever they are: at school, at home, on a team, or at work."
  ],
  readings:[{ ref:"1 Peter 2:9", sum:"Peter tells ordinary believers that they are God's own people, a royal priesthood, called out of darkness into God's light to tell what God has done.",gloss:[]}],
  terms:{
    PASTOR:{type:"person",clue:"A leader called to preach, teach, baptize, and share the Lord's Supper",why:"Pastor means shepherd. A pastor cares for a community like a shepherd cares for sheep."},
    DEACON:{type:"person",clue:"A leader called to serve, often in hospitals, schools, and outreach",why:"Deacon comes from a Greek word for servant. Many see the seven helpers in Acts 6, who made sure widows had food, as the first deacons."},
    COUNCIL:{type:"thing",clue:"Members elected by a congregation to make decisions together",why:"The church isn't run by one person. Members lead together."},
    BISHOP:{type:"person",clue:"The leader of a synod, a regional group of congregations",why:"ELCA bishops are elected. They care for pastors and churches."},
    VOCATION:{type:"idea",clue:"God's call to serve neighbors wherever you are, at school, home, or work",why:"You don't have to wait until you're grown up. You have a calling now."}
  },
  gospel:"VOCATION", quiz:[],
  talk:{ q:"Where do you think God is calling you to serve right now?", pick:["at home","at school","on a team","with friends","at church","in my neighborhood","with animals","through music or art"] },
  go:{ title:"Find out who's on your church council, and thank one of them.", body:"A short “thank you for leading” goes a long way. Save what they say to your pocket." },
  event:{year:1520,label:"1520",text:"Luther writes that all baptized Christians are priests"},
  stampLine:"You met the church's leaders, and found out you have a calling too.",
  parent:{ open:"God, thank you for calling each of us. Amen.", qs:[
    {ask:"“What do you think a pastor does all week?”",help:"Listen for",text:"Most kids think only Sunday. It's a fun chance to talk about visits, planning, and care."},
    {ask:"“Where do you think God is calling you right now?”",help:"If they say “nowhere”",text:"Luther would say: being a good friend and a good student is a calling."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Name one way your family serves neighbors, or could."}
  ], share:"Tell about your work or daily life as a place where you serve God." },
  leader:{
    pray:"“God who calls, thank you for leaders, and for calling every one of us. Amen.”",
    open:{say:"Think of a great leader you know, not someone famous.",ask:"What makes them a good leader?",tip:"Coaches and teachers make great examples."},
    read:{say:"Let's find out who leads the church, and what Luther said about the rest of us.",ask:"Which role surprised you?",tip:"If a council member is nearby, invite them to say hello."},
    talk:{say:"Luther said every baptized person has a calling. Luther would ask: what does this mean?",ask:"Where is God calling you to serve right now?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Send us out to serve wherever we are this week. Amen.”",ask:"Before we pray: who will you thank this week?",tip:"This week's go and do: thank a council member."}
  }
},
{ n:4, slug:"women-of-faith", share:"The first witness of Easter, and the women who carried the faith.", key:"women", place:"Women of the Bible and the church", short:"Women of faith", arch:"The witnesses", icon:"star",
  acc:"#5b2a54", deep:"#3f2247", soft:"#f3ecf2",
  question:"Who are the women who carried the faith, and why do their stories matter?",
  hook:"The first person to see the risen Jesus was a woman, and she was sent to tell the others. Women have led, taught, and carried the faith from the beginning. Today you'll meet some of them.",
  article:[
    "Miriam led God's people in song after they crossed the sea (Exodus 15). Deborah was a judge and prophet who led Israel (Judges 4).",
    "Mary Magdalene was the first to see the risen Jesus, and he sent her to tell the disciples (John 20). Paul calls Phoebe a deacon of the church (Romans 16), and Priscilla taught a preacher named Apollos (Acts 18).",
    "Katharina von Bora left a convent and married Martin Luther in 1525. She ran their large household, a farm, and a brewery, and cared for students, guests, and the sick.",
    "In 1970, two of the churches that later formed the ELCA ordained their first women pastors. In 2013, the ELCA chose Elizabeth Eaton as its first woman presiding bishop."
  ],
  readings:[{ ref:"John 20:18", sum:"Mary Magdalene goes to the disciples and tells them she has seen the risen Lord.",gloss:[]}],
  terms:{
    MIRIAM:{type:"person",clue:"The prophet who led God's people in song after crossing the sea",why:"One of the oldest songs in the Bible is hers. Worship leaders follow in her steps."},
    DEBORAH:{type:"person",clue:"A judge and prophet who led Israel in the book of Judges",why:"People came to her for wisdom and justice. She led when others were afraid."},
    MAGDALENE:{type:"person",clue:"Mary, the first to see the risen Jesus and tell the disciples",why:"The good news of Easter first came through her. Some call her the apostle to the apostles."},
    PHOEBE:{type:"person",clue:"The woman Paul calls a deacon of the church in Romans 16",why:"She likely carried Paul's letter to Rome, one of the most important letters he wrote."},
    KATHARINA:{type:"person",clue:"Katharina von Bora, who married Martin Luther in 1525 and ran their household",why:"Luther called her “my lord Katie.” She kept the Reformation's busiest home running."}
  },
  gospel:"MAGDALENE", quiz:[],
  talk:{ q:"Which woman in faith, from the Bible or from your own life, would you like to thank?", pick:["my mom","my grandma","a teacher","a pastor","Mary Magdalene","Miriam","Katharina","a friend"] },
  go:{ title:"Ask a woman in your congregation how she came to faith.", body:"Listen for one sentence you want to remember. Save it to your pocket." },
  event:{year:1970,label:"1970",text:"The first women are ordained as Lutheran pastors in America"},
  stampLine:"You met the witnesses. The first Easter message came from one of them.",
  parent:{ open:"God, thank you for the women who taught us faith. Amen.", qs:[
    {ask:"“Which of these women's stories did you like best?”",help:"Listen for",text:"Mary Magdalene and Katharina often stand out. Ask why."},
    {ask:"“Why do you think the first Easter message came through a woman?”",help:"If they're not sure",text:"In Jesus' day, many people did not count women as reliable witnesses. God chose her anyway."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe thank a woman who taught you faith."}
  ], share:"Tell about a woman who shaped your faith." },
  leader:{
    pray:"“God, thank you for the women who carried your good news from the very first Easter morning. Amen.”",
    open:{say:"Think of a woman who taught you something important.",ask:"What did she teach you?",tip:"Grandmothers, teachers, and coaches all count."},
    read:{say:"From Miriam to our own church, women have always led in faith.",ask:"Which story was new to you?",tip:"Take turns reading, or read it yourself."},
    talk:{say:"Jesus sent Mary Magdalene to share the news first. Luther would ask: what does this mean?",ask:"Which woman of faith would you like to thank, and why?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for every witness who told us you are risen. Make us witnesses too. Amen.”",ask:"Before we pray: whose story will you remember?",tip:"This week's go and do: ask a woman how she came to faith."}
  }
},
{ n:5, slug:"the-messiah", share:"The promised king who came as a servant.", key:"messiah", place:"The Messiah", short:"The Messiah", arch:"The promise", icon:"crown",
  acc:"#7a5c14", deep:"#5c4610", soft:"#faf3e2",
  question:"What did God's people hope for, and how did Jesus surprise them?",
  hook:"For centuries God's people waited for a promised king. When he came, he was laid in a manger, ate with outcasts, and died on a cross. Nobody expected a Messiah like that.",
  article:[
    "Messiah is a Hebrew word meaning “anointed one.” Kings were anointed with oil, so the Messiah was the king God promised, from the family of King David. In Greek the word is Christos, which is where we get “Christ.”",
    "About 700 years before Jesus, the prophet Isaiah promised a child who would be called Prince of Peace. Many people hoped the Messiah would be a warrior who would drive out their enemies.",
    "Jesus surprised everyone. He healed the sick, ate with people others avoided, and called himself a servant. Instead of taking a throne, he went to the cross, and then rose again.",
    "In 1741, George Frideric Handel wrote Messiah. The music tells this whole story. Many churches still sing its “Hallelujah” chorus at Christmas and Easter."
  ],
  readings:[{ ref:"Isaiah 9:6", sum:"Isaiah promises a child who will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.",gloss:[]}],
  terms:{
    MESSIAH:{type:"title",clue:"A Hebrew word meaning “anointed one,” the king God promised",why:"When we say Jesus Christ, we're saying Jesus the Messiah."},
    ANOINT:{type:"idea",clue:"To pour oil on someone, a sign they're chosen for a task",why:"Kings and priests were anointed. At baptism, some congregations mark the cross with oil too."},
    ISAIAH:{type:"person",clue:"The prophet who promised a child called Prince of Peace",why:"Christians read his words at Christmas because Jesus fulfilled them."},
    DAVID:{type:"person",clue:"The shepherd king whose family line the Messiah would come from",why:"Jesus was born in Bethlehem, David's hometown."},
    SERVANT:{type:"title",clue:"What Jesus called himself, instead of a warrior king",why:"Jesus showed that God's power looks like love that serves."}
  },
  gospel:"SERVANT", quiz:[],
  talk:{ q:"What kind of king do you think people need today?", pick:["a fair one","one who listens","a peacemaker","one who serves","one who forgives","one who stays close"] },
  go:{ title:"Listen to the “Hallelujah” chorus from Handel's Messiah.", body:"Or ask your choir director about it. What do you notice? Save a line to your pocket." },
  event:{year:-700,label:"About 700 BC",text:"Isaiah promises a child called Prince of Peace"},
  stampLine:"You met the promised king, and found out he came as a servant.",
  parent:{ open:"Jesus, Prince of Peace, be with us tonight. Amen.", qs:[
    {ask:"“What kind of king were people expecting?”",help:"Listen for",text:"A warrior, someone powerful. That sets up the surprise."},
    {ask:"“How was Jesus different?”",help:"If they're not sure",text:"He served, healed, forgave, and went to the cross. Then rose."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: power looks like serving. Where could we serve?"}
  ], share:"Tell about someone you know who leads by serving." },
  leader:{
    pray:"“Jesus, promised one, you came as a servant. Open our eyes to see you today. Amen.”",
    open:{say:"Imagine the perfect superhero.",ask:"What powers would they have?",tip:"Then ask: what if the hero's power was serving others?"},
    read:{say:"God's people waited centuries for a promised king.",ask:"What surprised you about how he came?",tip:"Read the Isaiah passage aloud, or ask a volunteer."},
    talk:{say:"Jesus wasn't the Messiah anyone expected. Luther would ask: what does this mean?",ask:"What kind of king do people need today?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Prince of Peace, rule in our hearts this week. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: listen to the Hallelujah chorus."}
  }
},
{ n:6, slug:"the-bible", share:"How the Bible got into everyone's language.", key:"bible", place:"How the Bible got into your language", short:"The Bible for everyone", arch:"The translators", icon:"book",
  acc:"#1f6f6b", deep:"#14504d", soft:"#d7eeec",
  question:"How did the Bible get from ancient languages into your hands?",
  hook:"The Bible was first written in Hebrew and Greek. For about a thousand years, churches in western Europe read it in Latin, a language most people didn't speak. Some people risked their lives to change that.",
  article:[
    "The Old Testament was written mostly in Hebrew, and the New Testament in Greek. Around AD 400 a scholar named Jerome translated the Bible into Latin. His translation, the Vulgate, was used in western Europe for a thousand years.",
    "In the 1380s, followers of John Wycliffe made the first full Bible in English. They copied it by hand. Around 1455, Johannes Gutenberg printed a Bible on his new printing press. After that, books were much easier to make.",
    "While hiding at the Wartburg castle, Luther translated the New Testament into German in about eleven weeks. It was printed in 1522, after he went home to Wittenberg. He wanted it to sound like people talking at home and in the market. His full German Bible came in 1534.",
    "William Tyndale printed an English New Testament in 1526 and was executed for his work in 1536. Today the complete Bible has been translated into more than 700 languages, and part of it into thousands more."
  ],
  readings:[{ ref:"Psalm 119:105", sum:"God's word is like a lamp that lights up the path ahead.",gloss:[]}],
  terms:{
    VULGATE:{type:"thing",clue:"Jerome's Latin translation of the Bible, used for a thousand years",why:"It was a gift in its day. Over time, fewer and fewer people could understand Latin."},
    WYCLIFFE:{type:"person",clue:"John Wycliffe, whose followers made the first complete Bible in English",why:"Their Bibles were copied by hand, so each one took months to make."},
    GUTENBERG:{type:"person",clue:"The inventor whose printing press made Bibles far easier to make",why:"Without the press, Luther's writings could never have spread so fast."},
    TYNDALE:{type:"person",clue:"William Tyndale, who printed an English New Testament and died for it",why:"Much of his wording lives on in English Bibles today."},
    WARTBURG:{type:"place",clue:"The castle where Luther hid and translated the New Testament into German",why:"You can still visit the room where he worked."}
  },
  gospel:"WARTBURG", quiz:[],
  talk:{ q:"If you translated one Bible verse into the way your friends talk, which would it be?", pick:["John 3:16","Psalm 23","“Love your neighbor”","“Do not be afraid”","“I am with you always”","Psalm 119:105"] },
  go:{ title:"Find the oldest Bible in your house or your church.", body:"What translation is it? Who owned it? Save one thing you learn to your pocket." },
  event:{year:1522,label:"1522",text:"Luther publishes his German New Testament"},
  stampLine:"You followed the Bible from Hebrew and Greek into your own language.",
  parent:{ open:"God, thank you for your word in our own language. Amen.", qs:[
    {ask:"“Why do you think people wanted the Bible in their own language?”",help:"Listen for",text:"So they could understand it themselves. That was Luther's whole point."},
    {ask:"“Would you risk something to share the Bible?”",help:"If they're not sure",text:"Tyndale did. Ask what they'd want to protect."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe read one verse together each night."}
  ], share:"Show your student your own Bible, and a verse you've underlined or love." },
  leader:{
    pray:"“God who speaks, thank you for everyone who carried your word into our language. Amen.”",
    open:{say:"Say “hello” in as many languages as you know.",ask:"What's it like to hear something important in a language you don't speak?",tip:"If anyone speaks another language at home, invite them to share."},
    read:{say:"For about a thousand years, many people in western Europe heard the Bible only in Latin.",ask:"Who would you most like to meet from this story?",tip:"Bring a few different Bible translations to compare, if you can."},
    talk:{say:"Luther wanted the Bible to sound like home. Luther would ask: what does this mean?",ask:"How would you put a favorite verse into everyday words?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for your word, a lamp for our feet. Light our path this week. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: find the oldest Bible you can."}
  }
},
{ n:7, slug:"why-we-confirm", share:"Saying yes to a promise God already made.", key:"confirm", place:"Why we confirm", short:"Why we confirm", arch:"The yes", icon:"drop",
  acc:"#2a6f97", deep:"#1c4f6d", soft:"#dbeaf3",
  question:"Where did confirmation come from, and what does it really mean?",
  hook:"Many people are baptized as babies, before they can talk, and someone else makes promises for them. Confirmation is when you stand up and say yes for yourself, to a promise God already made. Not baptized yet? You belong here too, and a leader at your church would be glad to talk with you.",
  article:[
    "In the early church, adults who wanted to become Christians spent months learning the faith. Then they were baptized, often on Easter. Later, most people were baptized as babies. So the church added a second service when they were older, led by a bishop. It came to be called confirmation.",
    "Luther came to teach that there are two sacraments: Baptism and the Lord's Supper. Jesus commanded both and tied his promise to them. Luther didn't count confirmation as a sacrament. But he cared a lot about teaching young people the faith.",
    "In 1529 Luther wrote the Small Catechism so parents could teach the basics at home: the Ten Commandments, the Creed, and the Lord's Prayer, each with the question “What does this mean?”",
    "In the ELCA the confirmation service is called Affirmation of Baptism. You're not earning anything. You're saying yes to the promise God made to you at the font."
  ],
  readings:[{ ref:"Isaiah 43:1", sum:"God tells the people not to be afraid: God has called them by name, and they belong to God.",gloss:[]}],
  terms:{
    BAPTISM:{type:"event",clue:"The sacrament where God first claims you by name, with water and the word",why:"Luther said to remember your baptism every day. God's promise never runs out."},
    SACRAMENT:{type:"idea",clue:"A holy act Jesus commanded, with an earthly sign and God's promise",why:"Lutherans usually count two: Baptism and the Lord's Supper."},
    CATECHISM:{type:"thing",clue:"Luther's little book from 1529 for teaching the faith at home",why:"Luther wrote it so parents could teach it at the kitchen table. That includes yours."},
    AFFIRMATION:{type:"idea",clue:"The ELCA's name for the confirmation service: saying yes to your baptism",why:"You're answering a promise, not passing a test."},
    SPONSOR:{type:"person",clue:"Someone who stands with you and prays for you at baptism or confirmation",why:"Nobody says yes alone. The whole congregation promises to walk with you."}
  },
  gospel:"AFFIRMATION", quiz:[],
  talk:{ q:"What do you want to say yes to when you're confirmed?", pick:["God's promise","my church family","following Jesus","asking questions","serving others","keeping on learning"] },
  go:{ title:"Find out the story of your baptism, or how your church baptizes people.", body:"If you were baptized, ask a parent for the date and who was there, or look for a certificate or photo. If you weren't, ask a leader how your church welcomes older kids and adults who want to be baptized. Save what you learn to your pocket." },
  event:{year:1529,label:"1529",text:"Luther writes the Small Catechism for families"},
  stampLine:"You found out confirmation is your yes to a promise God already made.",
  parent:{ open:"God, thank you for claiming our child at baptism. Amen.", qs:[
    {ask:"“Do you want to hear about your baptism day?”",help:"Share",text:"Who was there, what happened, a photo if you have one. If they weren't baptized as a baby, share what you hope for them instead, and that Baptism is a gift for any age."},
    {ask:"“What do you think you're saying yes to?”",help:"If they're not sure",text:"To God's promise, and to being part of this church family."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther said to make the sign of the cross each morning. It's a way to remember your baptism."}
  ], share:"Tell what you hoped and prayed for your child at their baptism." },
  leader:{
    pray:"“God, you called each of us by name at baptism. Help us hear your yes today. Amen.”",
    open:{say:"Think of a promise someone made to you and kept.",ask:"How did it feel when they kept it?",tip:"Then connect: baptism is God's promise to us."},
    read:{say:"Confirmation is older than Luther. Here's where it came from.",ask:"What surprised you?",tip:"If your baptismal font is nearby, gather around it."},
    talk:{say:"Confirmation is saying yes to God's yes. Luther would ask: what does this mean?",ask:"What do you want to say yes to?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for calling us by name. Help us say yes to you. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: learn the story of your baptism, or how your church baptizes people of any age."}
  }
},
{ n:8, slug:"thanksgiving", share:"Gratitude, daily bread, and the first Thanksgiving.", key:"thanks", place:"Thanksgiving", short:"Thanksgiving", arch:"The gratitude", icon:"wheat",
  acc:"#8a4f14", deep:"#5c3410", soft:"#f5dfc0",
  question:"What does the Bible say about giving thanks, and where did Thanksgiving come from?",
  hook:"Thanksgiving comes once a year. Scripture asks for thanks in everything. Today you'll look at gratitude in the Bible, in Luther's catechism, and in the story of the American holiday.",
  article:[
    "The Psalms are full of thanks. Psalm 100 invites the whole earth to come into God's presence with thanksgiving. Paul wrote that we should give thanks in all circumstances (1 Thessalonians 5:18).",
    "In the Small Catechism Luther explains “daily bread” as everything we need: food, clothing, home, family, work, good weather, friends, and more. All of it is a gift, so our response is to thank and praise God.",
    "In 1621, English colonists at Plymouth and the Wampanoag people shared a harvest feast. The Wampanoag, who had lived there for thousands of years, remember that time and what followed very differently than the familiar story. Their story matters too.",
    "In 1863, during the Civil War, President Abraham Lincoln named a national day of thanks. Americans have kept it every November since."
  ],
  readings:[{ ref:"1 Thessalonians 5:18", sum:"Paul says to give thanks in every circumstance, because that is God's will for us in Christ Jesus.",gloss:[]}],
  terms:{
    GRATITUDE:{type:"idea",clue:"The feeling and habit of noticing gifts and saying thank you",why:"Gratitude doesn't mean everything is easy. It means noticing God is still giving."},
    BREAD:{type:"thing",clue:"In the Lord's Prayer, “daily ___” means everything we need for life",why:"Luther included good friends and good weather. Everything is a gift."},
    PSALMS:{type:"thing",clue:"The Bible's book of 150 songs and prayers, full of thanks",why:"Jesus prayed the Psalms. You can too."},
    WAMPANOAG:{type:"people",clue:"The Native nation who shared the 1621 harvest feast at Plymouth",why:"They still live in Massachusetts today, and their story deserves to be heard."},
    LINCOLN:{type:"person",clue:"The president who proclaimed a national Thanksgiving in 1863",why:"He called for thanks in the middle of a terrible war."}
  },
  gospel:"BREAD", quiz:[],
  talk:{ q:"What's one gift in your life you've never thanked God for?", pick:["my family","my friends","food","a pet","my school","my church","my health","music"] },
  go:{ title:"Write three thank-you notes this week: one to God, one to a person, one to someone at church.", body:"Short is fine. Save one line to your pocket." },
  event:{year:1863,label:"1863",text:"Lincoln proclaims a national Thanksgiving"},
  stampLine:"You found out gratitude is a way of seeing everything as a gift.",
  parent:{ open:"Giver of all good things, thank you for this table and this food. Amen.", qs:[
    {ask:"“What's something you're thankful for that isn't a thing?”",help:"Listen for",text:"People, feelings, moments. That's Luther's daily bread."},
    {ask:"“Why do you think it's important to hear the Wampanoag side of the story?”",help:"If they're not sure",text:"Because honesty is part of giving thanks well."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe start meals by naming one thing each."}
  ], share:"Tell about a hard time when you still found something to be thankful for." },
  leader:{
    pray:"“Giver of every good gift, open our eyes to notice your gifts today. Amen.”",
    open:{say:"Name something small that made you happy this week.",ask:"Did you thank anyone for it?",tip:"Tiny things count: a snack, a text, sunshine."},
    read:{say:"Scripture asks us to give thanks in everything.",ask:"What's on Luther's list of daily bread that surprised you?",tip:"Handle the 1621 story respectfully. It's okay to say both stories matter."},
    talk:{say:"Everything is a gift. Luther would ask: what does this mean?",ask:"What gift have you never said thank you for?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for daily bread and every good gift. Make us grateful people. Amen.”",ask:"Before we pray: who will get your thank-you note?",tip:"This week's go and do: three thank-you notes."}
  }
},
{ n:9, slug:"christmas", share:"Candles, trees, Saint Nicholas, and one night in Bethlehem.", key:"christmas", place:"Christmas", short:"Christmas", arch:"The birth", icon:"spark",
  acc:"#a52a33", deep:"#7e141c", soft:"#f5d9d9",
  question:"How did the church's Christmas traditions grow around the birth of Jesus?",
  hook:"Christmas traditions grew over hundreds of years. Think of the date, candles, trees, gifts, and a bishop named Nicholas. Every one of them points back to one night in Bethlehem.",
  article:[
    "Luke's Gospel tells of Jesus born in Bethlehem and laid in a manger, with shepherds as the first visitors. The Bible doesn't give the date. The first record of Christians celebrating on December 25 comes from Rome in the year 336.",
    "Nicholas was a bishop in the 300s, in what is now Turkey. People remember him for helping the poor in secret. His feast day, December 6, grew into many gift traditions, including Santa Claus.",
    "The Advent wreath began in 1839 with Johann Wichern, a Lutheran pastor in Germany. He ran a home for poor children. He made a wreath with a candle for each day before Christmas, so the children could count down.",
    "Christmas trees became popular in Germany too. A well-loved legend says Luther brought candles into a tree after seeing stars through the branches. There's no proof, but it's a lovely picture of light in the dark."
  ],
  readings:[{ ref:"Luke 2:10–11", sum:"An angel tells shepherds not to be afraid. There is good news of great joy for all people: a Savior, the Messiah, has been born in the city of David.",gloss:[]}],
  terms:{
    NATIVITY:{type:"event",clue:"The birth of Jesus, told in Luke and Matthew",why:"Francis of Assisi set up a famous live manger scene in 1223, to help people picture that night."},
    INCARNATION:{type:"idea",clue:"God becoming human in Jesus: God “in the flesh.”",why:"Christmas is the Incarnation: God came close enough to touch."},
    NICHOLAS:{type:"person",clue:"A bishop in the 300s remembered for secret gifts to the poor, celebrated December 6",why:"The real Nicholas gave in secret. That's the heart of Christmas giving."},
    WICHERN:{type:"person",clue:"The Lutheran pastor who made the first Advent wreath in 1839",why:"He made it for children who had very little. Our wreaths still count down with them."},
    EPIPHANY:{type:"event",clue:"January 6, when the church remembers the Magi visiting Jesus",why:"The Magi came from far away. Jesus is good news for the whole world."}
  },
  gospel:"INCARNATION", quiz:[],
  talk:{ q:"Which Christmas tradition matters most to you, and why?", pick:["the Advent wreath","candlelight service","the manger scene","giving gifts","family meals","singing carols","Christmas Eve worship"] },
  go:{ title:"Give one gift in secret this week, the way Nicholas did.", body:"It doesn't have to cost anything: a note, a chore, a kindness. Save what happened to your pocket." },
  event:{year:336,label:"AD 336",text:"The first record of Christmas celebrated on December 25"},
  stampLine:"You followed Christmas traditions back to one night in Bethlehem, and the good news of great joy.",
  parent:{ open:"Jesus, born in Bethlehem, be born in our home this Christmas. Amen.", qs:[
    {ask:"“What's your favorite family Christmas tradition?”",help:"Listen for",text:"Anything. Ask where you think that tradition came from."},
    {ask:"“What do you think Christmas would be without the gifts?”",help:"If they're not sure",text:"The first gift was Jesus. Everything else echoes that."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe give a secret gift together, the way Nicholas did."}
  ], share:"Tell about a Christmas you remember from childhood." },
  leader:{
    pray:"“God of light, you came to us as a child. Fill us with good news of great joy today. Amen.”",
    open:{say:"Name one Christmas tradition in your home.",ask:"Where do you think it came from?",tip:"Advent wreaths, cookies, pajamas: all count."},
    read:{say:"Every Christmas tradition started somewhere. We'll trace a few.",ask:"Which story was new to you?",tip:"Light an Advent candle if you can."},
    talk:{say:"God came close in Jesus. Luther would ask: what does this mean?",ask:"Which tradition matters most to you, and why?",tip:"Write first, then share. Anyone can pass."},
    close:{say:"“Thank you for coming close to us in Jesus. Help us bring light to someone this week. Amen.”",ask:"Before we pray: who will get your secret gift?",tip:"This week's go and do: a secret gift."}
  }
}
];
var CSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

/* ================================================================
   BIBLE-IN-HAND COMPANION
   Students use their own printed NRSV. We never show the text: we point
   to it, ask about it, and help them remember it.
   ================================================================ */
var OT_BOOKS=["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther","Job","Psalms","Proverbs","Ecclesiastes","Song of Solomon","Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi"];
var NT_BOOKS=["Matthew","Mark","Luke","John","Acts","Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"];

/* "Look closely": one question per passage, answerable only by reading it
   in a printed NRSV. Answers are single words or short phrases. */
var LOOK={
"Deuteronomy 6:6–7":{q:"In verse 6, where should God's words be kept?",o:["in your heart","in a scroll","in the temple","in your pocket"],a:0},
"Mark 12:29–31":{q:"How many commandments does Jesus name as the greatest?",o:["one","two","three","ten"],a:1},
"Genesis 1:1–2":{q:"In verse 2, what swept over the face of the waters?",o:["a bird","fire","a wind from God","the sun"],a:2},
"Genesis 1:27":{q:"In whose image are human beings created?",o:["the angels'","God's","the animals'","Adam's"],a:1},
"Genesis 1:31":{q:"What does God say about everything that was made?",o:["it was finished","it was very good","it was enough","it was strange"],a:1},
"Matthew 16:15–16":{q:"Peter calls Jesus the Messiah and the Son of the ___ God.",o:["only","holy","living","highest"],a:2},
"John 14:6":{q:"Jesus says he is the way, the truth, and the…",o:["light","life","door","vine"],a:1},
"John 14:26":{q:"What does Jesus call the Holy Spirit in this verse?",o:["the Shepherd","the Advocate","the Teacher","the Light"],a:1},
"Acts 2:2–4":{q:"In verse 2, what did the sound from heaven sound like?",o:["thunder","trumpets","a violent wind","a crowd"],a:2},
"Acts 2:42":{q:"Which of these is NOT one of the four things the first Christians devoted themselves to?",o:["the apostles' teaching","fellowship","the breaking of bread","fasting"],a:3},
"Ecclesiastes 3:1":{q:"For everything there is a…",o:["reason","season","price","prayer"],a:1},
"1 Peter 2:9":{q:"What kind of priesthood does Peter say believers are?",o:["holy","ancient","royal","hidden"],a:2},
"John 20:18":{q:"What did Mary Magdalene announce to the disciples?",o:["the tomb was locked","she had seen the Lord","the stone was gone","an angel spoke"],a:1},
"Isaiah 9:6":{q:"Which is NOT one of the names given to the child?",o:["Wonderful Counselor","Mighty God","Prince of Peace","Lord of Hosts"],a:3},
"Psalm 119:105":{q:"God's word is a lamp to my…",o:["feet","eyes","heart","house"],a:0},
"Isaiah 43:1":{q:"God says, “I have called you by…”",o:["grace","name","love","heart"],a:1},
"1 Thessalonians 5:18":{q:"When does Paul say to give thanks?",o:["on Sundays","at meals","in all circumstances","when things go well"],a:2},
"Luke 2:10–11":{q:"Where does the angel say the Savior was born?",o:["Jerusalem","Nazareth","the city of David","Galilee"],a:2}
};

/* One memory verse per stop or chapter: practiced with the student's own
   Bible open, then closed. Self-checked, then scheduled for review. */
var MEMORY={creed:{1:"Mark 12:29–31",2:"Genesis 1:31",3:"Matthew 16:15–16",4:"John 14:26"},
  church:{1:"Acts 2:42",2:"Ecclesiastes 3:1",3:"1 Peter 2:9",4:"John 20:18",5:"Isaiah 9:6",6:"Psalm 119:105",7:"Isaiah 43:1",8:"1 Thessalonians 5:18",9:"Luke 2:10–11"}};

/* Spaced review: box 1 comes back tomorrow, then 3, 7, 14, 30 days. */
var SRS_DAYS=[0,1,3,7,14,30];

/* ================================================================
   TEACH US TO PRAY · content (the Lord's Prayer, any age)
   Seven stops, one for each part of the prayer as Luther's Small
   Catechism teaches it. The prayer and Luther's explanations use the
   1921 Triglot Concordia translation, which is in the public domain
   and matches the wording in Memorize. Scripture is retold in our own
   words, with a link to the full NRSV text. Look-it-up questions are
   written so they work in any common English translation.
   Every "why" line, prayer, and guide describes what Lutherans teach, not one congregation's practice.
   ================================================================ */
ICON.heart="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z";
ICON.speech="M4 5h16v11H9l-5 4z";
ICON.sprout="M12 21v-9M12 12c0-4 3-7 7-7 0 4-3 7-7 7zM12 14c0-3-2-5-5-5 0 3 2 5 5 5";
ICON.bread="M4 11a8 5 0 0 1 16 0v8H4zM8 11v3M12 11v3M16 11v3";
ICON.mend="M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 0 0-9 3M20 12a8 8 0 0 1-14 5l-2 2v-6h6l-2 2a5 5 0 0 0 9-3";
ICON.shield="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z";
ICON.amen="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6";

var PSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];
var PSTEPS7=[["hook","Hook"],["read","Read"],["write","Write"],["go","Go"],["keep","Keep"]];

var PRAYER=[
{n:1,slug:"our-father",share:"Why Jesus taught us to start a prayer with “Our Father.”",key:"father",place:"Our Father",short:"Our Father",arch:"The Invitation",icon:"heart",acc:"#8b3a62",deep:"#6a2a4a",soft:"#f7e4ee",
 question:"Why do we call God “Father” when we pray?",
 hook:"Jesus' friends watched him pray, often before sunrise and sometimes all night. One day one of them asked him to teach them how. His answer starts with two words. Today you'll find out why those two come first.",
 article:["Most people learn the Lord's Prayer by hearing it, long before anyone explains it. Christians have prayed it every day for about two thousand years. The Bible has two versions: a longer one in Matthew and a shorter one in Luke.",
  "Jesus spoke Aramaic. When he prayed, he called God Abba, the word a child used for their father. People never forgot it. Paul kept the Aramaic word in letters to churches that spoke Greek.",
  "If “father” is a hard word for you, because of your own dad or because you never had one, you're not alone. Jesus used the word for the best kind of parent: one who wants to hear from you and gives good things. That's the Father this prayer talks to.",
  "“Our” matters too. Nobody prays this prayer alone, even in an empty room. Every time you say it, you're praying with everyone else who says it, and they're family."],
 creed:{name:"The opening and Luther's explanation",lines:["Our Father who art in heaven.","What does this mean? God would by these words tenderly invite us to believe that He is our true Father, and that we are His true children, so that we may with all boldness and confidence ask Him as dear children ask their dear father."]},
 lines:["Our Father who art in heaven","He is our true Father","we are His true children","with all boldness and confidence","as dear children ask their dear father"],
 readings:[
  {ref:"Luke 11:1–2",sum:"Jesus finishes praying, and one of his disciples asks him to teach them, the way John the Baptist taught his followers. Jesus begins with the word “Father.”",gloss:[]},
  {ref:"Matthew 6:7–9",sum:"Jesus tells his followers not to pile up words, as if God hears better when we talk longer. God already knows what you need before you ask. Then he gives them the prayer.",gloss:[]},
  {ref:"Luke 11:11–13",sum:"Jesus asks the parents in the crowd whether they'd hand their child a snake when the child asked for a fish. If people who get plenty wrong still give good gifts, the Father will give the Holy Spirit to anyone who asks.",gloss:[]}],
 terms:{
  ABBA:{type:"word",clue:"The Aramaic word Jesus used for his father, the way a child would say it",why:"Jesus invites you to talk to God that close up."},
  DISCIPLE:{type:"person",clue:"A follower and student of Jesus",why:"The disciples asked to learn how to pray. You're allowed to ask too."},
  PRAYER:{type:"practice",clue:"Talking with God, out loud or in your head",why:"No special words are required. Jesus gave us some anyway, for days when we can't find our own."},
  HEAVEN:{type:"place",clue:"Where the prayer says our Father is",why:"“In heaven” says God is bigger than anything on earth, and still listening to you."},
  CHILDREN:{type:"person",clue:"What Luther says we are when we pray this prayer: God's true ___",why:"You don't earn a place in this family. You're already in it."}},
 gospel:"CHILDREN",quiz:[],
 talk:{q:"If you could ask God one thing right now, what would it be?",pick:["help","an answer","for someone else","a thank you","I don't know yet","to feel close"]},
 go:{title:"Pray the Lord's Prayer once a day this week.",body:"Pick one time: waking up, before a meal, or lying in bed. Say it slowly enough to notice one word. Save that word to your pocket."},
 stampLine:"You learned the first words Jesus taught, and why they're family words.",
 parent:{open:"Our Father, thank you for this table and everyone at it. Amen.",qs:[
  {ask:"“Who taught you the Lord's Prayer?”",help:"Listen for",text:"Maybe nobody remembers. That's how it travels: people learn it by praying it together. Tell how you learned it."},
  {ask:"“What's the difference between talking to a boss and talking to a good parent?”",help:"If it goes quiet",text:"You can ask a good parent for anything, even small things. That's how Jesus says to pray."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's own question. Maybe: we pray it together once a day, at dinner or bedtime."}],
  share:"Tell them about a time the Lord's Prayer helped you, even if you prayed it without thinking."},
 leader:{pray:"“Our Father, you want to hear from us. Teach us to pray, the way you taught your friends. Amen.”",
  open:{say:"Think of someone you can text anything, even something silly.",ask:"What makes them easy to talk to?",tip:"Some students have hard relationships with their fathers, or none. Say plainly that God is the good parent this prayer describes."},
  read:{say:"Jesus' friends asked him how to pray. Here's what he told them.",ask:"Why do you think Jesus said not to pile up words?",tip:"Nobody has to read aloud. Ask a volunteer, or read each one yourself."},
  talk:{say:"Luther said this opening invites us to ask God boldly, the way children ask a parent.",ask:"If you knew God was listening, what would you ask for?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"Pray the Lord's Prayer together, slowly.",ask:"Before we pray: which word will you listen for?",tip:"This week's go and do: pray it once a day."}}},

{n:2,slug:"gods-name",share:"What “hallowed” means, and how a name gets kept holy.",key:"name",place:"Hallowed Be Thy Name",short:"God's Name",arch:"The Name",icon:"speech",acc:"#3d4f8f",deep:"#2b3a6e",soft:"#e5e9f7",
 question:"What does it mean to keep God's name holy?",
 hook:"At the burning bush, Moses asked God a bold question: what's your name? God answered. A name is how you call someone, and people use names kindly or carelessly. Today you'll find out what it means to keep God's name holy, and why Luther said it starts with us.",
 article:["Hallowed is an old English word for holy. It's where Halloween got its name: All Hallows' Eve, the night before the day that honors the saints.",
  "At the burning bush, God gave Moses a name: I AM WHO I AM. In Hebrew it's written with four letters, and many Jewish people treat it with so much respect that they don't say it aloud. Most English Bibles print it as LORD, in small capital letters. Look for it in your Bible.",
  "Luther pointed out that God's name is already holy. We can't make it holier. We're asking that it be holy among us: that we use it with love, tell the truth about God, and live in a way that doesn't embarrass the family name."],
 creed:{name:"The first petition and Luther's explanation",lines:["Hallowed be Thy name.","What does this mean? God's name is indeed holy in itself; but we pray in this petition that it may become holy among us also.","How is this done? When the Word of God is taught in its truth and purity, and we, as the children of God, also lead holy lives in accordance with it."]},
 lines:["Hallowed be Thy name","God's name is indeed holy in itself","that it may become holy among us also","as the children of God"],
 readings:[
  {ref:"Exodus 3:13–15",sum:"Moses asks what he should say when the Israelites want to know God's name. God answers, I AM WHO I AM, and says this is the name people will remember forever.",gloss:[]},
  {ref:"Exodus 20:7",sum:"One of the Ten Commandments: don't misuse the name of the LORD your God.",gloss:[]},
  {ref:"Psalm 8:1",sum:"The psalm opens by praising God's name as glorious across the whole earth. It closes with the same words.",gloss:[]}],
 terms:{
  HALLOWED:{type:"word",clue:"An old word for holy, and the reason Halloween has its name",why:"You've been saying it for years. Now you know what it means."},
  MOSES:{type:"person",clue:"The man at the burning bush who asked God's name",why:"He asked a bold question and got an answer. Your questions are welcome too."},
  LORD:{type:"title",clue:"How most English Bibles print God's personal name, in small capital letters",why:"When you see it, you're looking at the name God gave Moses."},
  NAME:{type:"idea",clue:"How we call someone, and also what people say about them when they're not in the room",why:"Keeping God's name holy includes how we talk about God, as well as how we talk to God."},
  WITNESS:{type:"person",clue:"Someone whose words and life show others what God is like",why:"Luther said God's name is kept holy when we live by God's Word. Your life is part of that."}},
 gospel:"WITNESS",quiz:[],
 talk:{q:"Where have you heard God's name used carelessly, and where have you heard it used with love?",pick:["at school","online","in songs","at home","at church","in movies"]},
 go:{title:"Listen for God's name this week.",body:"Notice how often you hear it, and how: angry, joking, praying, singing. Save one kind use to your pocket."},
 stampLine:"You found out what “hallowed” means, and how a name is kept holy.",
 parent:{open:"Holy God, help us speak kindly tonight, about you and about each other. Amen.",qs:[
  {ask:"“What does our family name mean to you?”",help:"Listen for",text:"Stories, pride, maybe embarrassment. Names carry reputations. So does God's."},
  {ask:"“When is it hard to talk about God without it feeling weird?”",help:"If they shrug",text:"Share a time you didn't know what to say. Talking about God honestly, even awkwardly, keeps the name holy."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: we notice how we use God's name, and how we talk about each other."}],
  share:"Tell them about someone whose life made you believe God is good."},
 leader:{pray:"“Holy God, your name is holy. Make it holy in us too, in what we say and how we live. Amen.”",
  open:{say:"Think of a nickname you like, and one you don't.",ask:"What makes the difference?",tip:"Names carry feelings. Skip anyone who doesn't want to share."},
  read:{say:"God tells Moses a name at the burning bush.",ask:"Why would a name matter so much?",tip:"Have students find LORD in small capitals in their own Bibles."},
  talk:{say:"Luther said God's name is already holy. We pray that it will be holy among us.",ask:"Where have you heard God's name used with love?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"“Holy God, let our words and our lives tell the truth about you. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: listen for how God's name gets used."}}},

{n:3,slug:"kingdom-and-will",share:"The kingdom that grows from a tiny seed, and the hardest prayer Jesus prayed.",key:"kingdom",place:"Thy Kingdom Come",short:"Kingdom and Will",arch:"The Garden Prayer",icon:"sprout",acc:"#3f7a4a",deep:"#2b5a35",soft:"#e0f0e3",
 question:"What are we asking for when we pray for God's kingdom and God's will?",
 hook:"The night before he died, Jesus knelt in a garden and asked his Father to take the suffering away. Then he told his Father he wanted God's will more than his own. Today you'll look at the two requests in the middle of the prayer, and why they're harder to mean than to say.",
 article:["Jesus talked about the kingdom of God more than almost anything else. He compared it to a tiny mustard seed that grows into a plant birds can nest in, and to yeast working its way through a whole batch of dough.",
  "You won't find the kingdom on a map. It shows up wherever God is in charge: a hungry person fed, an enemy forgiven, a kid who was left out getting a seat at the table.",
  "Luther noticed that God's kingdom comes and God's will gets done whether we pray or not. So why ask? Because we're asking to be part of it. We're asking God to stop whatever would pull us away, and to keep us steady in faith."],
 creed:{name:"The second and third petitions, with Luther's explanations",lines:["Thy kingdom come.","What does this mean? The kingdom of God comes indeed without our prayer, of itself; but we pray in this petition that it may come unto us also.","Thy will be done on earth as it is in heaven.","What does this mean? The good and gracious will of God is done indeed without our prayer; but we pray in this petition that it may be done among us also."]},
 lines:["Thy kingdom come","that it may come unto us also","Thy will be done","on earth as it is in heaven","the good and gracious will of God"],
 readings:[
  {ref:"Mark 4:30–32",sum:"Jesus says the kingdom of God is like a mustard seed, one of the smallest seeds there is. Planted, it grows into one of the biggest garden plants, with branches wide enough for birds to rest in its shade.",gloss:[]},
  {ref:"Luke 22:39–42",sum:"On the Mount of Olives, Jesus kneels to pray. He asks the Father to take this cup of suffering away if he's willing. Then he says he wants the Father's will over his own.",gloss:[]}],
 terms:{
  KINGDOM:{type:"idea",clue:"Wherever God is in charge, whether it's a whole city or one lunch table",why:"When you pray “Thy kingdom come,” you're asking to see it where you live."},
  MUSTARD:{type:"thing",clue:"The tiny seed Jesus compared to the kingdom of God",why:"Small starts count. The kingdom usually begins small."},
  GETHSEMANE:{type:"place",clue:"The garden on the Mount of Olives where Jesus prayed the night before he died",why:"Jesus prayed there in anguish. Prayer is for your worst nights too."},
  WILL:{type:"idea",clue:"What someone wants and chooses. Jesus asked for God's above his own",why:"Praying “Thy will be done” asks God to shape what you want."},
  SPIRIT:{type:"person",clue:"Who Luther says the Father gives us, so that God's kingdom comes to us",why:"The kingdom comes to you as a gift: God's own Spirit, helping you believe."}},
 gospel:"SPIRIT",quiz:[],
 talk:{q:"If God's kingdom showed up at your school or work this week, what would look different?",pick:["nobody eating alone","less gossip","people telling the truth","a welcome for the new kid","fair treatment","peace at home"]},
 go:{title:"Do one thing that looks like the kingdom.",body:"Sit with someone who's alone, share something you'd rather keep, or make peace with someone. Save what happened to your pocket."},
 stampLine:"You prayed for God's kingdom and God's will, and meant the hard part.",
 parent:{open:"God, let your will be done in this house tonight. Amen.",qs:[
  {ask:"“What would our town look like if God were fully in charge?”",help:"Listen for",text:"Specifics: nobody hungry, no bullying, fair treatment. Those are glimpses of the kingdom."},
  {ask:"“Have you ever wanted something badly and later been glad you didn't get it?”",help:"If they can't think of one",text:"Share yours. Praying “Thy will be done” trusts that God sees further than we do."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: each of us does one small kingdom thing and tells the others."}],
  share:"Tell them about a time you prayed for one thing and got something better, or a prayer you're still waiting on."},
 leader:{pray:"“Your kingdom come, your will be done, here in this room. Amen.”",
  open:{say:"Think of the smallest thing you've seen grow into something big.",ask:"What was it?",tip:"Seeds, a rumor, a friendship, a snowball. All count."},
  read:{say:"Jesus compares the kingdom to a seed, and then prays the hardest prayer of his life.",ask:"Why do you think Jesus still asked for the cup to be taken away?",tip:"Jesus was honest with his Father. Students can be too."},
  talk:{say:"Luther said God's kingdom comes without our prayer. We pray that it comes to us.",ask:"What would look different if God's kingdom showed up here?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"“Father, what you want, even more than what we want. Give us courage to mean it. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: one thing that looks like the kingdom."}}},

{n:4,slug:"daily-bread",share:"Why we ask for bread one day at a time.",key:"bread",place:"Daily Bread",short:"Daily Bread",arch:"The Provider",icon:"bread",acc:"#9a6a1c",deep:"#6e4a10",soft:"#f8ecd5",
 question:"What counts as daily bread, and why ask for only one day?",
 hook:"In the desert, God fed Israel with bread that covered the ground every morning. Anyone who hoarded it found worms in it the next day. Today you'll look at what “daily bread” includes. Luther's list is longer than you'd guess.",
 article:["The Israelites called the desert bread manna, which sounds like the Hebrew for “What is it?” It tasted like wafers made with honey. Everyone gathered enough for one day. On the sixth day they gathered enough for the Sabbath too.",
  "Asking for today's bread teaches you to trust God for tomorrow. Luther pointed out that God feeds everyone, even people who never pray. We ask so that we'll notice where our food comes from, and say thank you.",
  "Then Luther made a list of what daily bread means. It keeps going: food and drink, clothes and shoes, a home, money, family, good government, good weather, peace, health, good friends, and faithful neighbors. Anything your body and your life need counts."],
 creed:{name:"The fourth petition and Luther's explanation",lines:["Give us this day our daily bread.","What does this mean? God gives daily bread, even without our prayer, to all wicked men; but we pray in this petition that He would lead us to know it, and to receive our daily bread with thanksgiving.","What is meant by daily bread? Everything that belongs to the support and wants of the body, such as meat, drink, clothing, shoes, house, homestead, field, cattle, money, goods, a pious spouse, pious children, pious servants, pious and faithful magistrates, good government, good weather, peace, health, discipline, honor, good friends, faithful neighbors, and the like."]},
 lines:["Give us this day our daily bread","receive our daily bread with thanksgiving","good friends, faithful neighbors","everything that belongs to the support and wants of the body"],
 readings:[
  {ref:"Exodus 16:14–21",sum:"When the morning dew lifts, flaky bread covers the ground. Moses tells each household to gather only what it needs for the day. Some keep extra overnight, and by morning it has spoiled.",gloss:[]},
  {ref:"Matthew 6:31–34",sum:"Jesus tells his followers not to worry about food and clothes, because the Father knows they need them. Look for God's kingdom first. Tomorrow will bring its own worries, so leave them there.",gloss:[]}],
 terms:{
  MANNA:{type:"thing",clue:"The bread God gave Israel in the desert, named for the question “What is it?”",why:"God provided one day at a time. That's the rhythm of this petition."},
  DAILY:{type:"word",clue:"How often this prayer asks for bread",why:"Asking every day keeps us from pretending we don't need God."},
  HOARD:{type:"idea",clue:"To keep more than you need, just in case. The extra manna spoiled overnight",why:"Trust looks like taking what you need and sharing the rest."},
  NEIGHBORS:{type:"person",clue:"Luther ends his list of daily bread with good friends and faithful ___",why:"People are part of what God provides. So are you, for someone else."},
  THANKSGIVING:{type:"practice",clue:"What Luther says we receive our daily bread with",why:"Saying grace before a meal is a small version of this prayer."}},
 gospel:"THANKSGIVING",quiz:[],
 talk:{q:"What's on your list of daily bread this week?",pick:["food","a friend","sleep","my family","a job","a safe place","health","music"]},
 go:{title:"Say grace before one meal every day this week.",body:"Use your own words or the table prayer in Memorize. Once, look around the table and add a person to your thanks. Save their name to your pocket."},
 stampLine:"You asked for today's bread, and found out how much that includes.",
 parent:{open:"Lord God, thank you for this food and for everyone who helped it get here. Amen.",qs:[
  {ask:"“If we listed everyone who got this meal to our table, how long would the list be?”",help:"Listen for",text:"Farmers, truck drivers, cashiers, whoever cooked. Luther's list of daily bread was long too."},
  {ask:"“Why do you think Jesus said to ask for today's bread, and not the whole year's?”",help:"If they're not sure",text:"Tell the manna story: the extra spoiled overnight. Asking daily teaches us to trust daily."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: we say grace at every meal, or share something we have extra of."}],
  share:"Tell them about a time someone shared with you when you needed it."},
 leader:{pray:"“Lord God, you feed the whole world. Give us what we need today, and make us thankful. Amen.”",
  open:{say:"Name your favorite food, and who taught you to like it.",ask:"Who's the best cook you know?",tip:"Food questions warm up any group. Keep in mind that some students may not always have enough at home."},
  read:{say:"God feeds Israel in the desert, one morning at a time.",ask:"Why do you think the leftovers spoiled?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther's list of daily bread includes clothes, family, weather, and good neighbors.",ask:"What's on your list of daily bread?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"Pray the table prayer from Memorize together, or the Lord's Prayer.",ask:"Before we pray: who will you thank this week?",tip:"This week's go and do: grace at every meal."}}},

{n:5,slug:"forgive-us",help:true,share:"The petition with a promise attached, and the father who ran.",key:"forgive",place:"Forgive Us",short:"Forgive Us",arch:"The Mercy",icon:"mend",acc:"#2f7473",deep:"#1f5454",soft:"#dcefee",
 question:"Why does this prayer tie our forgiveness to forgiving others?",
 hook:"Peter asked Jesus how many times he had to forgive someone. Seven seemed generous. Jesus gave a much bigger number. Today you'll look at the only petition that includes something we promise to do.",
 article:["A trespass is crossing a line you shouldn't, like walking onto someone's land uninvited. Some churches pray “debts” instead, from Matthew's wording, and some newer versions say “sins.” All three name the same thing: what we owe God and each other and can't pay back.",
  "Luther was blunt. We sin every day and deserve none of what we ask for in this prayer. God gives it anyway, by grace. That's the first half.",
  "The second half is ours: “as we forgive those who trespass against us.” Forgiving someone doesn't mean what they did was fine, or that you have to trust them again right away. It means you stop keeping score and hand the score to God."],
 creed:{name:"The fifth petition and Luther's explanation",lines:["And forgive us our trespasses, as we forgive those who trespass against us.","What does this mean? We pray in this petition that our Father in heaven would not look upon our sins, nor deny such petitions on account of them; for we are worthy of none of the things for which we pray, neither have we deserved them; but that He would grant them all to us by grace; for we daily sin much, and indeed deserve nothing but punishment. So will we verily, on our part, also heartily forgive and also readily do good to those who sin against us."]},
 lines:["forgive us our trespasses","as we forgive those who trespass against us","He would grant them all to us by grace","heartily forgive","readily do good to those who sin against us"],
 readings:[
  {ref:"Matthew 18:21–22",sum:"Peter asks if forgiving someone seven times is enough. Jesus answers with a number so large that nobody could keep count.",gloss:[]},
  {ref:"Luke 15:20–24",sum:"A son who wasted his inheritance comes home, ready to beg for a job. His father sees him far down the road, runs to him, hugs him, and throws a party.",gloss:[]},
  {ref:"Colossians 3:13",sum:"Paul tells the church to put up with one another and forgive each other, the same way the Lord forgave them.",gloss:[]}],
 terms:{
  TRESPASS:{type:"word",clue:"To cross a line you shouldn't, like stepping onto someone's land uninvited",why:"The prayer admits we all cross lines, with God and with each other."},
  DEBTS:{type:"word",clue:"Matthew's word for what we owe and can't repay. Some churches pray it instead of trespasses",why:"Different words, same prayer. Forgiveness cancels what can't be paid back."},
  PETER:{type:"person",clue:"The disciple who asked if forgiving seven times was enough",why:"He wanted a limit. Jesus didn't give him one."},
  PRODIGAL:{type:"word",clue:"Wasteful. The name people give the son who spent everything and came home",why:"The story is really about the father, who ran."},
  GRACE:{type:"idea",clue:"Luther says God grants what we pray for by this, and not because we deserve it",why:"You can't earn forgiveness. You can receive it, every day."}},
 gospel:"GRACE",quiz:[],
 talk:{q:"Is there someone you need to forgive, or ask to forgive you? You don't have to name them.",pick:["a friend","family","someone online","a teacher or boss","myself","not ready yet"]},
 go:{title:"Take one step toward forgiveness this week.",body:"Apologize for something, or quietly let go of something you've held against someone. You decide what's safe. Save what you learned to your pocket."},
 stampLine:"You prayed to be forgiven and to forgive, and saw how the two go together.",
 parent:{open:"Forgiving God, help us be honest and gentle with each other tonight. Amen.",qs:[
  {ask:"“Which is harder to say: ‘I'm sorry’ or ‘I forgive you’?”",help:"Listen for",text:"Either answer is honest. Ask why."},
  {ask:"“Does forgiving someone mean pretending it didn't happen?”",help:"If they say yes",text:"It doesn't. Forgiving means you stop keeping score. Trust can take longer, and some hurts need an adult's help."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: we practice “I'm sorry” and “I forgive you” at home, starting with the grown-ups."}],
  share:"Tell them about a time someone forgave you when you didn't deserve it."},
 leader:{pray:"“Forgiving God, you don't keep score with us. Teach us to stop keeping score with each other. Amen.”",
  open:{say:"Think of the longest grudge you've seen, in a movie, a game, or real life.",ask:"What did holding on cost?",tip:"Keep it light. Nobody needs to share their own grudges."},
  read:{say:"Peter wants a limit on forgiveness. Then Jesus tells about a father who ran.",ask:"Why would a father run to a son who wasted everything?",tip:"If a student has been badly hurt, be clear that forgiving never means staying unsafe. Offer to talk afterward, or to connect them with a pastor, leader, or other trusted adult."},
  talk:{say:"Luther said we sin every day and God forgives anyway. Then we get to forgive too.",ask:"Is there someone you need to forgive, or ask to forgive you?",tip:"Nobody names names. Writing is enough."},
  close:{say:"“Father, forgive us, and help us forgive. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: one step toward forgiveness."}}},

{n:6,slug:"deliver-us",help:true,share:"What Jesus did when he was tempted, and a prayer for every kind of trouble.",key:"deliver",place:"Lead Us, Deliver Us",short:"Deliver Us",arch:"The Shield",icon:"shield",acc:"#4a5d78",deep:"#34445a",soft:"#e4e9f0",
 question:"Does God tempt us? What are we asking to be kept from?",
 hook:"After his baptism, Jesus spent forty days in the desert without food, and the devil came with offers. Jesus answered each one with words from Scripture. Today you'll look at the last two petitions: help when you're tempted, and rescue from every kind of evil.",
 article:["“Lead us not into temptation” can sound as if God might trip us up on purpose. The Bible says the opposite: God tempts no one. Luther explained that we're asking God to guard us, so nothing drags us away from faith, and so that when we are tempted, we win in the end.",
  "Temptation covers more than doing something wrong. Luther named despair as one: the voice that says God has given up on you, or that you're too far gone. This petition is a prayer against that voice.",
  "The last petition is the widest. Luther called it the sum of all the others. Trouble in body or soul, trouble with money or reputation, and finally death itself: we ask our Father to rescue us from all of it, and at the end, to bring us home."],
 creed:{name:"The sixth and seventh petitions, with Luther's explanations",lines:["And lead us not into temptation.","What does this mean? God, indeed, tempts no one; but we pray in this petition that God would guard and keep us, so that the devil, the world, and our flesh may not deceive us nor seduce us into misbelief, despair, and other great shame and vice; and though we be assailed by them, that still we may finally overcome and gain the victory.","But deliver us from evil.","What does this mean? We pray in this petition, as the sum of all, that our Father in heaven would deliver us from all manner of evil, of body and soul, property and honor, and finally, when our last hour has come, grant us a blessed end, and graciously take us from this vale of tears to Himself into heaven."]},
 lines:["lead us not into temptation","guard and keep us","that still we may finally overcome and gain the victory","but deliver us from evil","grant us a blessed end"],
 readings:[
  {ref:"Matthew 4:1–4",sum:"The Spirit leads Jesus into the wilderness, where he fasts for forty days. When he's starving, the devil tells him to turn stones into bread. Jesus answers from Scripture: people live by every word God speaks, and not by bread alone.",gloss:[]},
  {ref:"1 Corinthians 10:13",sum:"Paul writes that no temptation you face is unusual. God is faithful, won't let you be tested past what you can bear, and will give you a way out so you can get through it.",gloss:[]},
  {ref:"James 1:13",sum:"When you're tempted, don't say God is tempting you. God can't be tempted by evil, and God tempts no one.",gloss:[]}],
 terms:{
  TEMPTATION:{type:"idea",clue:"A pull toward something that would hurt you or others, or pull you away from God",why:"Everybody feels it, Jesus included. Feeling it isn't failing."},
  WILDERNESS:{type:"place",clue:"Where Jesus fasted forty days and was tempted",why:"Jesus has been in hard places. He knows the way through yours."},
  DESPAIR:{type:"idea",clue:"The feeling that God has given up on you. Luther named it as a temptation",why:"If you hear that voice, it's lying. Tell someone you trust, and pray this petition."},
  DELIVER:{type:"word",clue:"To rescue, to get someone out of danger",why:"The last petition asks God to rescue us from every kind of evil."},
  FAITHFUL:{type:"idea",clue:"What Paul says God is when you're being tested",why:"You won't be tested past what you can bear. God doesn't leave."}},
 gospel:"FAITHFUL",quiz:[],
 talk:{q:"What pulls you away from God, or from being your best self?",pick:["my phone","anger","worry","feeling left out","comparing myself","staying up late","what friends think"]},
 go:{title:"When something pulls at you this week, pray one line.",body:"“Lead us not into temptation, but deliver us from evil.” Say it before you open the app, send the text, or say the thing. Save what happened to your pocket."},
 stampLine:"You asked God to guard you and rescue you, and learned that God tempts no one.",
 parent:{open:"Father, guard us and keep us, tonight and always. Amen.",qs:[
  {ask:"“What's something that's hard to say no to?”",help:"Listen for",text:"Screens, snacks, sarcasm, shortcuts. Share yours first."},
  {ask:"“What helps you when you're tempted, or when you feel like giving up?”",help:"If they mention feeling hopeless",text:"Take it seriously and keep listening. Tell them they can always come to you, and talk with a pastor, counselor, or other trusted adult. If they talk about hurting themselves, call or text 988 together right away."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: we agree on one thing that helps the whole family, like phones out of bedrooms at night."}],
  share:"Tell them about a time God helped you through a hard stretch."},
 leader:{pray:"“Father, when we're pulled away, pull us back. Guard us, and deliver us from evil. Amen.”",
  open:{say:"Think of a snack or show that's hard to stop at one.",ask:"What makes it so hard?",tip:"Keep it light before getting serious."},
  read:{say:"Jesus is hungry and worn out in the desert, and he's tempted. He answers with Scripture.",ask:"Why do you think Jesus answered with Bible words?",tip:"If a student talks about feeling hopeless or hurting themselves, stop. Don't leave them alone with it. Tell a pastor or your church's safety contact today and follow your church's child safety policy. If they may be in danger, call or text 988 with them, or 911 in an emergency."},
  talk:{say:"Luther said God tempts no one. We pray to be guarded, and to win in the end.",ask:"What pulls you away from God, or from being your best self?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"“Deliver us from evil. Keep us safe, and bring us home. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: pray one line when something pulls at you."}}},

{n:7,slug:"amen",share:"What “Amen” really means, and a prayer in my own words.",key:"amen",place:"Amen",short:"Amen",arch:"The Yes",icon:"amen",acc:"#8a6a1c",deep:"#664e12",soft:"#faf3e2",
 question:"What does Amen mean, and how do you pray in your own words?",
 hook:"You've probably said Amen thousands of times. It's a Hebrew word, and it doesn't mean “the end.” Today you'll find out what it does mean. Then you'll write a short prayer of your own, in the shape Jesus taught.",
 article:["Amen means “yes, it's true,” or “so be it.” Christians, Jews, and Muslims all use the word. When you say Amen after someone else's prayer, you're signing your name to it.",
  "Luther said Amen means you can be certain God hears these prayers, because God told us to pray this way and promised to listen. His explanation ends by saying it twice: yes, yes, it shall be so.",
  "Many churches end with a line of praise: “For Thine is the kingdom and the power and the glory forever and ever.” It isn't in the oldest copies of Matthew. But Christians were praying a form of it within about a hundred years of Jesus."],
 creed:{name:"The ending and Luther's explanation",lines:["For Thine is the kingdom and the power and the glory forever and ever. Amen.","What does this mean? That I should be certain that these petitions are acceptable to our Father in heaven, and are heard; for He Himself has commanded us so to pray, and has promised to hear us. Amen, Amen; that is, Yea, yea, it shall be so."]},
 lines:["For Thine is the kingdom","and the power and the glory","He Himself has commanded us so to pray","and has promised to hear us","Yea, yea, it shall be so"],
 readings:[
  {ref:"Romans 8:26",sum:"Paul admits we often don't know what to pray. The Spirit helps us in our weakness and prays for us with groans that words can't hold.",gloss:[]},
  {ref:"2 Corinthians 1:20",sum:"Every promise God has made finds its yes in Jesus. That's why we say Amen through him, to God's glory.",gloss:[]},
  {ref:"Philippians 4:6–7",sum:"Don't worry about anything. Bring every request to God with prayer and thanks. God's peace, bigger than anything we understand, will guard your heart and mind in Christ Jesus.",gloss:[]}],
 terms:{
  AMEN:{type:"word",clue:"A Hebrew word meaning “yes, it's true” or “so be it.”",why:"Say it like you mean it. You're agreeing with the whole prayer."},
  DOXOLOGY:{type:"word",clue:"A short burst of praise, like the prayer's closing line about the kingdom, the power, and the glory",why:"It hands the whole prayer back to God with praise."},
  PETITION:{type:"word",clue:"A request. The Lord's Prayer has seven of them",why:"Each one is something Jesus says you're allowed to ask for."}},
 gospel:"AMEN",quiz:[],
 talk:{q:"What would you pray about if you could only pray one sentence tonight?",pick:["thanks","help","someone I love","the world","forgiveness","peace"]},
 go:{title:"Pray your own prayer every night this week.",body:"Read it slowly, then pray the Lord's Prayer. Change a line whenever your life changes. That's allowed."},
 stampLine:"You said Amen and meant yes, and wrote a prayer in your own words.",
 parent:{open:"Our Father, hear our prayers tonight, the ones we say and the ones we can't find words for. Amen.",qs:[
  {ask:"“What do you think Amen means?”",help:"Listen for",text:"Most people guess “the end.” It means yes, it's true. Try saying it like you mean it."},
  {ask:"“If you could pray only one sentence tonight, what would it be?”",help:"If they're shy",text:"Offer yours first. Short prayers are real prayers."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe each person prays one sentence at dinner. Then everyone prays the Lord's Prayer together."}],
  share:"Pray out loud for them, by name, in your own words."},
 leader:{pray:"“Father, thank you for hearing us. Help us trust that you do. Amen.”",
  open:{say:"Say Amen like you're bored. Now say it like you just won something.",ask:"Which one sounds like yes?",tip:"Silly on purpose. It sticks."},
  read:{say:"Amen means yes. Paul says every promise of God is yes in Jesus.",ask:"Which promise of God do you want to say yes to?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Now everyone writes a short prayer in the shape Jesus taught.",ask:"Who wants to read one line of theirs?",tip:"Nobody has to share. Offer to pray students' prayers at church, without names."},
  close:{say:"Pray the Lord's Prayer together, and end with a loud Amen.",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: pray your own prayer every night."}}}
];

MEMORY.prayer={1:"Luke 11:9",2:"Psalm 8:1",3:"Matthew 6:33",4:"Psalm 145:15–16",5:"Colossians 3:13",6:"1 Corinthians 10:13"};

Object.assign(LOOK,{
 "Luke 11:1–2":{q:"Whose followers had already been taught to pray?",o:["Moses'","John's","Peter's","Paul's"],a:1},
 "Matthew 6:7–9":{q:"According to verse 8, when does God know what you need?",o:["after you ask","when you pray loudly","before you ask","on the Sabbath"],a:2},
 "Luke 11:11–13":{q:"In verse 13, what will the Father give to those who ask?",o:["gold","the Holy Spirit","a long life","a new name"],a:1},
 "Exodus 3:13–15":{q:"What name does God tell Moses to use?",o:["The Great One","I AM","The Ancient One","The Holy Mountain"],a:1},
 "Exodus 20:7":{q:"Which word does your Bible print in capital letters for God's name here?",o:["God","LORD","Father","King"],a:1},
 "Psalm 8:1":{q:"Where is God's name praised in verse 1?",o:["in the temple","in all the earth","in Jerusalem","in the sea"],a:1},
 "Mark 4:30–32":{q:"What do the birds do in the grown plant?",o:["eat its seeds","rest or nest in its shade","sing from the top","fly away"],a:1},
 "Luke 22:39–42":{q:"Where did Jesus go to pray?",o:["the temple","the Mount of Olives","a boat","Nazareth"],a:1},
 "Exodus 16:14–21":{q:"What happened to the manna people kept until morning?",o:["it doubled","it turned hard as stone","it spoiled and bred worms","it disappeared"],a:2},
 "Matthew 6:31–34":{q:"What does Jesus say to look for first?",o:["money","the kingdom of God","a safe place","a good name"],a:1},
 "Matthew 18:21–22":{q:"How many times did Peter suggest forgiving?",o:["three","seven","ten","forty"],a:1},
 "Luke 15:20–24":{q:"What did the father do when he saw his son far away?",o:["waited at the door","sent a servant","ran to him","turned away"],a:2},
 "Colossians 3:13":{q:"Whose forgiveness is the model in this verse?",o:["the king's","the Lord's","the apostles'","your parents'"],a:1},
 "Matthew 4:1–4":{q:"What did the devil tell Jesus to turn into bread?",o:["sand","stones","leaves","water"],a:1},
 "1 Corinthians 10:13":{q:"What does God provide along with the testing?",o:["a reward","a way out","a warning","a teacher"],a:1},
 "James 1:13":{q:"According to James, whom does God tempt?",o:["only sinners","no one","the proud","the disciples"],a:1},
 "Romans 8:26":{q:"Who helps us when we don't know how to pray?",o:["the angels","the Spirit","the priests","the prophets"],a:1},
 "2 Corinthians 1:20":{q:"What do God's promises find in Jesus?",o:["a no","a yes","a question","a delay"],a:1},
 "Philippians 4:6–7":{q:"What does God's peace guard, according to verse 7?",o:["your house","your heart and mind","your money","your name"],a:1}
});

/* Stop 7: a prayer in your own words, in the shape Jesus taught. */
var MYPRAYER=[
 {k:"a",label:"Call God by name",hint:"The prayer starts by saying who you're talking to.",starters:["Dear Father,","God, you are","Jesus, my friend,","Holy God,"]},
 {k:"b",label:"Ask for God's way",hint:"Name, kingdom, will: ask to see God at work.",starters:["Help me see your kingdom in","Let your will be done in","Make your name holy in"]},
 {k:"c",label:"Ask for what you need today",hint:"Daily bread: anything your body and your life need.",starters:["Today I need","Please give","Thank you for"]},
 {k:"d",label:"Forgive, and help me forgive",hint:"Be honest. You don't have to write names.",starters:["Forgive me for","Help me forgive","Help me make things right with"]},
 {k:"e",label:"Keep us safe",hint:"Guard and deliver: you, or someone you love.",starters:["Keep me from","Be with","Help me when"]}
];

/* ================================================================
   WASHED AND FED · content (Baptism, Confession, the Lord's Supper)
   Six stops through the three parts of Luther's Small Catechism that
   teach God's gifts we can see, touch, and taste. Luther's words use
   the same 1921 public domain translation as Study and Memorize.
   Scripture is retold in our own words with a link to the NRSV.
   CONTENT NOTES: every "why" line, prayer, and guide, and especially
   Stop 1 (learners who are not baptized), Stop 3 (confession is never
   the place to carry someone else's harm), and Stop 5 (who is welcome
   at the table, and first communion).
   ================================================================ */
ICON.wave="M3 16c2 0 2-2 4.5-2s2.5 2 4.5 2 2-2 4.5-2 2.5 2 4.5 2M12 3v8M8.5 6.5L12 3l3.5 3.5";
ICON.cup="M7 3h10v4a5 5 0 0 1-10 0zM12 12v6M8 21h8";
ICON.send="M4 12h13M13 6l6 6-6 6";

var WSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

var WASHED=[
{n:1,slug:"water-and-word",share:"What Baptism is, and why it's more than water.",key:"water",place:"The Water and the Word",short:"Water and Word",arch:"The Claim",icon:"drop",acc:"#2a6f97",deep:"#1c4f6d",soft:"#dbeaf3",
 question:"What is Baptism, and what does God do in it?",
 hook:"Water is ordinary. You drink it, wash with it, and splash through it. But when Jesus was baptized, a voice from heaven spoke. Today you'll find out what happens when God's word is joined to plain water.",
 article:["Jesus was baptized in the Jordan River by John. As he came up out of the water, the Spirit came down like a dove, and a voice said, “You are my Son, the Beloved.” After he rose from the dead, Jesus sent his friends to baptize people everywhere.",
  "Luther asked the question kids ask: how can water do anything? His answer: it can't, by itself. What matters is God's word joined to the water. God makes a promise, and the water carries it to you, with your own name on it.",
  "Lutherans baptize babies, kids, teens, and grown-ups. A baby can't say yes yet, and that is the point. Baptism is God's yes to you, before you did anything at all. People in the ELCA are baptized once, because God's promise doesn't wear out.",
  "Not baptized? You are welcome here, and you belong in every stop of this book. Baptism is a gift for any age. If you're curious, talk with a pastor. There's no test to pass first."],
 creed:{name:"Holy Baptism, from Luther's Small Catechism",lines:["What is Baptism? Baptism is not simple water only, but it is the water comprehended in God's command and connected with God's Word.","What does Baptism give or profit? It works forgiveness of sins, delivers from death and the devil, and gives eternal salvation to all who believe this, as the words and promises of God declare."]},
 lines:["Baptism is not simple water only","connected with God's Word","It works forgiveness of sins","delivers from death and the devil"],
 readings:[
  {ref:"Mark 1:9–11",sum:"Jesus comes to the Jordan River and John baptizes him. As Jesus comes up out of the water, the heavens open, the Spirit comes down on him like a dove, and a voice says he is God's beloved Son.",gloss:[]},
  {ref:"Matthew 28:18–20",sum:"After he rises from the dead, Jesus sends his followers to make disciples of every nation. They are to baptize in the name of the Father, the Son, and the Holy Spirit, and teach. He promises to be with them always.",gloss:[]}],
 terms:{
  FONT:{type:"thing",clue:"The bowl or pool in church that holds the water for Baptism",why:"Many churches put the font near the door, so everyone passes it on the way in. It's a reminder of God's promise."},
  WORD:{type:"idea",clue:"What Luther says is joined to the water, so it's more than plain water",why:"God's promise is what makes Baptism a gift. The water carries the word to you."},
  PROMISE:{type:"idea",clue:"What God makes to you in Baptism, and never takes back",why:"People can break promises. This one depends on God, so it holds."},
  NAME:{type:"thing",clue:"Said out loud at Baptism, along with the name of the Father, Son, and Holy Spirit",why:"God doesn't claim people in general. God claims you, by name."},
  BAPTISM:{type:"event",clue:"The sacrament of water and God's word, where God claims you as God's own",why:"It happens once, and it lasts your whole life."}},
 gospel:"BAPTISM",quiz:[],
 talk:{q:"What do you think it means to belong to God?",pick:["God knows my name","I'm part of a family","I'm never alone","God is on my side","I'm still figuring it out","I want to know more"]},
 go:{title:"Find the font in your church this week.",body:"Where is it? Is there water in it? If you're baptized, touch the water and remember. Save one thing you noticed to your pocket."},
 stampLine:"You found out Baptism is God's word joined to water, with your name on it.",
 parent:{open:"God who calls us by name, thank you for this table and everyone at it. Amen.",qs:[
  {ask:"“Do you want to hear about your baptism?”",help:"Share",text:"Who was there, what the day was like, a photo if you have one. If they aren't baptized, say what you hope for them, and that the door is always open."},
  {ask:"“How can water do something so big?”",help:"If they say “it can't”",text:"Luther agreed. It's God's promise in the water that does it. You can say that together."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's own question. Maybe: each morning, make the sign of the cross and say, “I am baptized.”"}],
  share:"Tell them the date of their baptism, or yours, and who was there."},
 leader:{pray:"“God, you called each of us by name. Open our ears to your promise today. Amen.”",
  open:{say:"Name three things you did with water today.",ask:"Which one would you call holy?",tip:"Laugh a little. Then say: today we find out how plain water can carry God's promise."},
  read:{say:"Jesus was baptized. Then he sent his friends to baptize everyone.",ask:"What did the voice from heaven say?",tip:"Nobody has to read aloud. Ask a volunteer, or read each one yourself."},
  talk:{say:"Luther said the water alone can't do it. God's word in the water does. Luther would ask: what does this mean?",ask:"What does it mean to belong to God?",tip:"Some students may not be baptized. Say plainly that they are welcome, and that they can ask a pastor or leader about Baptism anytime."},
  close:{say:"“Thank you for claiming us by name. Help us remember whose we are. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: find the font."}}},

{n:2,slug:"drowned-and-raised",share:"Why Luther said to remember your baptism every single day.",key:"daily",place:"Drowned and Raised",short:"Every day",arch:"The Daily Gift",icon:"wave",acc:"#1f6f6b",deep:"#14504d",soft:"#d7eeec",
 question:"Why did Luther say Baptism is for every day?",
 hook:"You're baptized once. Luther said you use it every morning. When he felt low, he reminded himself: “I am baptized.” Today you'll find out why an old promise can be new every day.",
 article:["Paul wrote that in Baptism we are buried with Christ and raised with him, so we can walk in a new life. Luther took that picture and made it daily.",
  "He said the “old Adam” in us, the part that turns away from God, gets drowned every day when we turn back to God. And every day a new person comes up out of the water. Turning back is called repentance. It isn't a punishment. It's a fresh start.",
  "So Baptism isn't a certificate in a drawer. It's the ground you stand on. When you mess up, you don't have to be baptized again. You return to the promise you already have.",
  "One simple way to remember: make the sign of the cross in the morning. Luther suggested it in the Small Catechism. It's a way of saying, before the day starts, “I belong to God.”"],
 creed:{name:"Holy Baptism, from Luther's Small Catechism",lines:["How can water do such great things? It is not the water indeed that does them, but the word of God which is in and with the water, and faith, which trusts such word of God in the water.","What does such baptizing with water signify? It signifies that the old Adam in us should, by daily contrition and repentance, be drowned and die with all sins and evil lusts, and, again, a new man daily come forth and arise; who shall live before God in righteousness and purity forever."]},
 lines:["the word of God which is in and with the water","faith, which trusts such word of God","be drowned and die","a new man daily come forth and arise"],
 readings:[
  {ref:"Romans 6:3–4",sum:"Paul reminds the church that everyone baptized into Christ was baptized into his death. We were buried with him, so that just as Christ was raised, we can live a new life.",gloss:[]},
  {ref:"Acts 2:38–39",sum:"Peter tells the crowd to turn back to God and be baptized in the name of Jesus, for the forgiveness of sins. The promise is for them, for their children, and for people far away.",gloss:[]}],
 terms:{
  DAILY:{type:"idea",clue:"How often Luther said the old self is drowned and a new self rises",why:"Baptism happens once. Living in it happens every day."},
  REPENT:{type:"practice",clue:"To turn around and come back to God",why:"It's a U-turn, not a punishment. God is already waiting on the other side."},
  CROSS:{type:"thing",clue:"The sign Luther said to make each morning and evening to remember your baptism",why:"It's the same sign traced on you at Baptism. You can make it anywhere."},
  CHILDREN:{type:"person",clue:"Peter says the promise is for you, and for your ___",why:"It's one reason Lutherans baptize babies. The promise doesn't wait until you're old enough."},
  RISE:{type:"idea",clue:"What a new person does each day out of the waters of Baptism, as Luther put it",why:"Every morning can be a fresh start. That's good news on a bad day."}},
 gospel:"RISE",quiz:[],
 talk:{q:"When would it help most to remember “I am baptized”?",pick:["when I mess up","when I feel alone","before a test","when I'm scared","at bedtime","first thing in the morning"]},
 go:{title:"Each morning this week, make the sign of the cross.",body:"Say “I am baptized” while you do it, out loud or in your head. Save the morning it meant the most to your pocket."},
 stampLine:"You found out Baptism is a promise you can come back to every morning.",
 parent:{open:"God of new mornings, thank you for fresh starts. Amen.",qs:[
  {ask:"“What's a do-over you wish you could have?”",help:"Listen for",text:"Anything counts. That wish is what Luther meant by rising again each day."},
  {ask:"“Is saying sorry to God the same as saying sorry to a person?”",help:"If they're not sure",text:"Both matter. With God, the forgiveness is already promised before you ask."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: a morning sign of the cross together, or a blessing at the door. “Remember you are baptized.”"}],
  share:"Tell about a time you got a fresh start you didn't expect."},
 leader:{pray:"“God, every morning you raise us to new life. Help us trust that today. Amen.”",
  open:{say:"Think about a video game with a respawn.",ask:"What would life be like with a daily reset?",tip:"Go with it. Then say: Luther thought Baptism works a bit like that, and it's better."},
  read:{say:"Paul says Baptism is like being buried and raised with Jesus.",ask:"What does Peter say the promise is for?",tip:"If your font is nearby, gather around it for the reading."},
  talk:{say:"Luther said the old self drowns and a new self rises, every day. Luther would ask: what does this mean?",ask:"When would you want to remember you're baptized?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"Make the sign of the cross together. “In the name of the Father, and of the Son, and of the Holy Spirit. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: a morning sign of the cross."}}},

{n:3,slug:"forgiven-out-loud",help:true,share:"Why Lutherans confess, and what it's like to hear “you are forgiven.”",key:"confess",place:"Forgiven Out Loud",short:"Forgiven",arch:"The Keys",icon:"key",acc:"#5a4a8a",deep:"#3f3368",soft:"#e8e4f4",
 question:"Why do we confess our sins, and what happens when we do?",
 hook:"Everyone carries things they wish they hadn't done. Keeping them inside can feel heavy. Today you'll find out why Lutherans say them out loud, and what it's like to hear someone tell you, in God's name, “You are forgiven.”",
 article:["Luther said confession has two parts. First, we tell the truth about our sins. Second, we hear forgiveness, and the second part matters most. The word for that forgiveness is absolution.",
  "Many ELCA services start this way. Everyone confesses together, often out loud, and then the one leading worship announces God's forgiveness to the whole room. Luther also valued private confession, and some congregations offer it. Ask a leader at your church what yours does.",
  "After Easter, Jesus breathed on his friends and gave them the Holy Spirit. He told them to forgive sins in his name. Luther called this the Office of the Keys: the church holds the keys that open the door to forgiveness.",
  "Confession is for your own sins. If someone is hurting you, that is not your sin to confess, and it isn't a secret to keep. Tell a trusted adult."],
 creed:{name:"Confession, from Luther's Small Catechism",lines:["What is Confession? Confession embraces two parts: One is that we confess our sins; the other, that we receive absolution, that is, forgiveness, from the confessor as from God Himself, and in no wise doubt, but firmly believe, that by it our sins are forgiven before God in heaven.","Which sins should we confess? Before God we should plead guilty of all sins, even of those which we do not know, as we do in the Lord's Prayer. But before the confessor we should confess those sins only which we know and feel in our hearts, and which trouble us."]},
 lines:["we confess our sins","we receive absolution, that is, forgiveness","as from God Himself","our sins are forgiven before God in heaven"],
 readings:[
  {ref:"1 John 1:8–9",sum:"John writes that if we say we have no sin, we're fooling ourselves. But if we admit our sins, God, who is faithful and just, will forgive us and wash us clean.",gloss:[]},
  {ref:"John 20:21–23",sum:"The risen Jesus stands among his frightened friends and says, “Peace be with you.” He sends them out, breathes on them, and gives them the Holy Spirit and the work of forgiving sins.",gloss:[]}],
 terms:{
  CONFESS:{type:"practice",clue:"To tell the truth about what you've done wrong",why:"Telling the truth is the first part. It's never the last part."},
  SIN:{type:"idea",clue:"Anything that turns us away from God and our neighbor, in what we do or fail to do",why:"Everyone sins. That's why everyone gets to hear forgiveness."},
  KEYS:{type:"thing",clue:"Luther's word for the power Jesus gave the church to forgive sins in his name",why:"A key opens a locked door. Forgiveness opens the way back."},
  PEACE:{type:"idea",clue:"The first word the risen Jesus spoke to his friends in John 20",why:"They had run away. He came back with peace, not blame."},
  ABSOLUTION:{type:"word",clue:"The forgiveness spoken to you in God's name after you confess",why:"It means set free. You're allowed to believe it."}},
 gospel:"ABSOLUTION",quiz:[],
 talk:{q:"Why might it help to hear “you are forgiven” out loud?",pick:["I'd believe it more","it's hard to forgive myself","I'd feel lighter","someone else knows","I'd know it's from God","I'm not sure yet"]},
 go:{title:"Listen for words of forgiveness at worship this week.",body:"What words does the leader use? Write down the words you'd most like to hear on a hard day. Save them to your pocket."},
 stampLine:"You found out confession ends with good news: you are forgiven.",
 parent:{open:"Forgiving God, help us be honest and kind with each other tonight. Amen.",qs:[
  {ask:"“Is it easier to say sorry or to hear ‘I forgive you’?”",help:"Listen for",text:"Either answer is honest. Both take courage."},
  {ask:"“Why do you think many services start with confession?”",help:"If they say “to feel bad”",text:"It's the opposite. We clear the air so we can hear good news with nothing in the way."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: when someone in the family says sorry, answer with “I forgive you,” not “it's fine.”"}],
  share:"Tell about a time someone forgave you, and how it felt."},
 leader:{pray:"“God, you are faithful and you forgive. Give us honest hearts and light spirits today. Amen.”",
  open:{say:"Think of a backpack full of rocks.",ask:"What does it feel like to set it down?",tip:"Keep it light. No one shares their sins here."},
  read:{say:"John says God forgives when we confess. Jesus gave his friends the work of forgiving.",ask:"What did Jesus say first, when his friends had let him down?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said confession has two parts, and forgiveness is the one that matters most. Luther would ask: what does this mean?",ask:"Why might it help to hear forgiveness out loud?",tip:"Never ask students to name sins. If a student tells you someone is hurting them, that is not a confession to keep. Follow your church's child safety policy and report it."},
  close:{say:"Lead a short confession and forgiveness together. Then say together: “In Jesus' name, we are forgiven.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: listen for the forgiveness on Sunday."}}},

{n:4,slug:"the-lords-table",share:"What happens at the Lord's Supper, and why Jesus said “for you.”",key:"table",place:"The Lord's Table",short:"The Table",arch:"The Meal",icon:"cup",acc:"#8b2f3c",deep:"#6a1f2b",soft:"#f6e0e3",
 question:"What is the Lord's Supper, and what does Jesus give in it?",
 hook:"On the night before he died, Jesus ate a meal with his friends. He took bread and a cup and said words churches still say when they share this meal. Today you'll hear what he said, and why Lutherans believe he meant it.",
 article:["The Lord's Supper has many names. Holy Communion means sharing together. Eucharist is a Greek word for giving thanks. The Sacrament of the Altar is the name Luther used.",
  "Jesus was eating a Passover meal, which remembers how God freed Israel from slavery in Egypt. He took bread, gave thanks, broke it, and said, “This is my body, given for you.” Then he took the cup and called it the new covenant in his blood.",
  "Lutherans believe Jesus is truly present in the bread and wine. We don't try to explain how. We trust his words. It's more than a reminder of Jesus. It's Jesus, giving himself to you.",
  "This is a gift you receive, not a test you pass. Luther said the words “given and shed for you” are the chief thing in the meal."],
 creed:{name:"The Sacrament of the Altar, from Luther's Small Catechism",lines:["What is the Sacrament of the Altar? It is the true body and blood of our Lord Jesus Christ, under the bread and wine, for us Christians to eat and to drink, instituted by Christ Himself.","What is the benefit of this eating and drinking? That is shown us in these words: Given, and shed for you, for the remission of sins; namely, that in the Sacrament forgiveness of sins, life, and salvation are given us through these words. For where there is forgiveness of sins, there is also life and salvation."]},
 lines:["the true body and blood of our Lord Jesus Christ","under the bread and wine","forgiveness of sins, life, and salvation","Given, and shed for you"],
 readings:[
  {ref:"Luke 22:14–20",sum:"Jesus eats the Passover with his friends. He takes bread, gives thanks, breaks it, and says it is his body given for them. After supper he takes the cup and says it is the new covenant in his blood, poured out for them.",gloss:[]},
  {ref:"1 Corinthians 11:23–26",sum:"Paul passes on what he received: the words Jesus spoke over the bread and the cup. Every time we eat and drink, we proclaim the Lord's death until he comes again.",gloss:[]}],
 terms:{
  EUCHARIST:{type:"word",clue:"A name for the Lord's Supper from the Greek word for giving thanks",why:"Jesus gave thanks before he broke the bread. So do we."},
  PASSOVER:{type:"event",clue:"The Jewish meal that remembers God freeing Israel from Egypt, which Jesus was eating that night",why:"The Lord's Supper grew out of a meal about God setting people free."},
  COVENANT:{type:"idea",clue:"What Jesus called the cup: the new ___ in my blood",why:"A covenant is a promise that binds two sides together. God keeps this one."},
  ALTAR:{type:"thing",clue:"The table at the front of church where the bread and wine are set out",why:"Luther called this meal the Sacrament of the Altar."},
  PRESENCE:{type:"idea",clue:"What Lutherans say Jesus truly has in the bread and wine: real ___",why:"We don't have to explain how. We trust his words: this is my body, for you."}},
 gospel:"PRESENCE",quiz:[],
 talk:{q:"Which words from the meal would you most want to hear on a hard day?",pick:["“for you”","“given”","“forgiveness”","“this is my body”","“do this”","“new covenant”"]},
 go:{title:"At worship this week, listen for the words Jesus said at the table.",body:"Who says them? What happens right after? Save the words that stood out to your pocket."},
 stampLine:"You heard the words Jesus spoke at the table, and the two that matter most: for you.",
 parent:{open:"Lord Jesus, be our guest at this table, as you are at yours. Amen.",qs:[
  {ask:"“What's the best meal you remember, and who was there?”",help:"Listen for",text:"It's usually the people, not the food. That's a good way into Communion."},
  {ask:"“Why do you think Jesus gave us a meal instead of a rule?”",help:"If they're not sure",text:"A meal is something you receive and share. It's hard to eat alone and hard to earn."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: eat one meal together with no phones, and say grace first."}],
  share:"Tell about your first communion, or a time communion meant a lot to you."},
 leader:{pray:"“Lord Jesus, you gave yourself for us at the table. Open our hearts to receive you. Amen.”",
  open:{say:"Name a family meal or holiday food that means something.",ask:"Why do some meals matter more than others?",tip:"Share yours first. Food stories come easily."},
  read:{say:"Here are the words Jesus spoke on the night before he died.",ask:"What does Jesus call the cup?",tip:"If you can, show the communion ware or the altar."},
  talk:{say:"Lutherans trust that Jesus is really present in the meal, for you. Luther would ask: what does this mean?",ask:"Which words would you want to hear on a hard day?",tip:"Some students haven't received communion yet. Welcome their questions."},
  close:{say:"“Thank you for giving yourself to us. Make us people who share. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: listen for the words at the table."}}},

{n:5,slug:"given-for-you",share:"Who's welcome at the Lord's Supper, and what to expect when you go.",key:"welcome",place:"Given for You",short:"For you",arch:"The Welcome",icon:"bread",acc:"#8a5a14",deep:"#5c3c0e",soft:"#f5e6cc",
 question:"Who is welcome at the table, and what happens when you go up?",
 hook:"Some people worry they aren't good enough to take communion. Jesus ate with people everyone else avoided. Today you'll find out who is welcome at the table, and exactly what happens when you go.",
 article:["Luther asked: who is worthy to receive this meal? His answer was simple. The one who trusts the words “given and shed for you.” You don't have to be perfect. You come because you need it.",
  "The ELCA welcomes baptized people to the table, and many congregations include young children. Each congregation decides when and how children begin to receive communion. If you aren't baptized yet, you're still welcome at worship. In many churches you can come forward and cross your arms over your chest to ask for a blessing, or stay in your seat.",
  "Here's what happens in many churches. You walk up, or the bread is brought to you. Hold out your hands, one on top of the other. You'll hear, “The body of Christ, given for you.” Say “Amen” and eat it. Then comes the cup. Some churches share one cup, some use small cups, and some let you dip the bread.",
  "Many churches offer gluten-free bread and grape juice. Ask ahead, or tell the person serving you. You can always say no to anything, and you can always ask a question first."],
 creed:{name:"The Sacrament of the Altar, from Luther's Small Catechism",lines:["How can bodily eating and drinking do such great things? It is not the eating and drinking, indeed, that does them, but the words here written, Given and shed for you for the remission of sins; which words, besides the bodily eating and drinking, are the chief thing in the Sacrament.","Who receives this sacrament worthily? He is truly worthy and well prepared who has faith in these words: Given and shed for you for the remission of sins."]},
 lines:["It is not the eating and drinking","the words here written","are the chief thing in the Sacrament","truly worthy and well prepared","who has faith in these words"],
 readings:[
  {ref:"Mark 2:15–17",sum:"Jesus eats at Levi's house with tax collectors and people known as sinners. When religious leaders complain, Jesus says sick people are the ones who need a doctor. He came for sinners.",gloss:[]},
  {ref:"John 6:35",sum:"Jesus says he is the bread of life. Anyone who comes to him will never be hungry, and anyone who believes in him will never be thirsty.",gloss:[]}],
 terms:{
  WORTHY:{type:"idea",clue:"What Luther said a person is when they trust the words “given for you.”",why:"You don't earn a seat at this table. Trusting Jesus' words is enough."},
  WELCOME:{type:"idea",clue:"What the ELCA says baptized people are at the Lord's table",why:"Jesus ate with people others left out. His table is still like that."},
  BLESSING:{type:"thing",clue:"What many churches give at the table to people who aren't baptized yet, often by crossing their arms",why:"No one is sent away empty-handed."},
  AMEN:{type:"word",clue:"What you say after you hear “the body of Christ, given for you.”",why:"It means yes, it's true. It's your whole answer."},
  GRACE:{type:"idea",clue:"God's love given freely, as a gift and not a reward",why:"The whole meal is grace. So is the whole faith."}},
 gospel:"GRACE",quiz:[],
 talk:{q:"What would help you feel ready for communion?",pick:["knowing what to do","a friend next to me","asking questions","practicing first","knowing I'm welcome","I already feel ready"]},
 go:{title:"Ask a pastor or leader one question about communion.",body:"Anything: what the words mean, what happens with the leftover bread, when you can start. Save the answer to your pocket."},
 stampLine:"You found out the table is for people who need it, and you know what to do when you get there.",
 parent:{open:"Jesus, bread of life, feed us tonight. Amen.",qs:[
  {ask:"“Does anything about going up for communion make you nervous?”",help:"Listen for",text:"Where to stand, what to say, the cup. Practice at the kitchen table with bread and juice if it helps."},
  {ask:"“Who do you think Jesus would eat with today?”",help:"If they're not sure",text:"Mark 2 is a good hint: the people others left out."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: invite someone to a meal who might eat alone."}],
  share:"Tell what you remember about the first time you received communion."},
 leader:{pray:"“Jesus, you welcome everyone to your table. Make us a welcoming people. Amen.”",
  open:{say:"Think of a time you were new and didn't know what to do.",ask:"What helped you?",tip:"Everyone has a story like this. It makes the practical part feel normal."},
  read:{say:"Jesus ate with people nobody wanted to eat with.",ask:"Who does Jesus say needs a doctor?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said the one who trusts “for you” is worthy. Luther would ask: what does this mean?",ask:"What would help you feel ready?",tip:"Walk through what happens at your church's table. If you can, practice with unconsecrated bread and juice, and show where gluten-free bread and juice are served, if your church offers them."},
  close:{say:"“Thank you for your table. Help us make room at ours. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: ask one question about communion."}}},

{n:6,slug:"fed-and-sent",share:"How worship washes, feeds, and sends us out.",key:"sent",place:"Fed and Sent",short:"Sent",arch:"The Sending",icon:"send",acc:"#3e6b3f",deep:"#274a28",soft:"#dceedc",
 question:"How does worship wash, feed, and send us back into the world?",
 hook:"Two friends of Jesus walked home sad on the first Easter. A stranger joined them, explained the Scriptures, and broke bread. Then they knew it was Jesus, and they ran back to tell the others. Today you'll see how many worship services follow their path.",
 article:["Many ELCA services follow four parts. Gathering: we come together, often remembering Baptism with confession and forgiveness. Word: we hear Scripture and the sermon. Meal: on many days, we share the Lord's Supper. Sending: we're blessed and sent out.",
  "The two friends on the road to Emmaus lived the same four parts. Jesus met them, opened the Scriptures, broke the bread, and sent them running back to Jerusalem with good news.",
  "Lutherans call God's word, Baptism, and the Lord's Supper the means of grace. They are the ways God promised to meet us. You don't have to go looking for God somewhere else. God comes to you right here.",
  "Worship ends with words like “Go in peace. Serve the Lord.” You answer, “Thanks be to God.” Then worship keeps going: at school, at home, and wherever you're sent."],
 creed:{name:"The Morning Blessing, from Luther's Small Catechism",lines:["I thank Thee, my Heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast kept me this night from all harm and danger; and I pray Thee to keep me this day also from sin and all evil, that all my doings and life may please Thee.","For into Thy hands I commend myself, my body and soul, and all things. Let Thy holy angel be with me, that the Wicked Foe may have no power over me. Amen."]},
 lines:["I thank Thee, my Heavenly Father","keep me this day also from sin and all evil","into Thy hands I commend myself","Let Thy holy angel be with me"],
 readings:[
  {ref:"Luke 24:28–35",sum:"At the end of a long walk, two disciples invite the stranger to stay. At supper he takes bread, blesses it, breaks it, and gives it to them. They recognize Jesus, and he vanishes. They hurry back to Jerusalem to tell the others.",gloss:[]},
  {ref:"Isaiah 55:1",sum:"God calls out to everyone who is thirsty to come to the water. Even people with no money are invited to come, buy, and eat, free of charge.",gloss:[]}],
 terms:{
  EMMAUS:{type:"place",clue:"The village two disciples were walking to when the risen Jesus joined them",why:"They knew him when he broke the bread. We still meet him the same way."},
  GATHERING:{type:"idea",clue:"The first of the four parts of ELCA worship, when we come together",why:"Nobody worships alone. Even arriving together is part of it."},
  LITURGY:{type:"word",clue:"The pattern of words and actions in worship. It means “the work of the people.”",why:"Everyone has a part: singing, praying, saying Amen."},
  SENDING:{type:"idea",clue:"The last part of worship, when we're blessed and sent out to serve",why:"Worship doesn't end at the door. It goes with you."},
  SENT:{type:"idea",clue:"What every baptized, fed, and forgiven person is at the end of worship",why:"God feeds you so you can feed others."}},
 gospel:"SENT",quiz:[],
 talk:{q:"Where do you think God is sending you this week?",pick:["home","school","my team","my friends","someone who's lonely","I'll watch and see"]},
 go:{title:"At the end of worship this week, answer the sending out loud.",body:"When you hear “Go in peace. Serve the Lord,” say “Thanks be to God.” Then do one kind thing that day. Save it to your pocket."},
 stampLine:"You found the four parts of worship, and where they send you.",
 parent:{open:"God who feeds us, send us out with full hearts. Amen.",qs:[
  {ask:"“What part of worship do you like best, and what part is hardest?”",help:"Listen for",text:"Honest answers help. Boredom, noise, or not knowing what's next are real for many kids."},
  {ask:"“When did you recognize someone only after they were gone?”",help:"If they're stuck",text:"That's the Emmaus story. Sometimes we see God looking back."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: after church, each person names one way to serve before next Sunday."}],
  share:"Tell about a time you felt sent to help someone."},
 leader:{pray:"“Risen Jesus, you walk with us, open the Scriptures, and feed us. Send us out today. Amen.”",
  open:{say:"Think about your morning routine.",ask:"What would be missing if you skipped one part?",tip:"Then point out that worship has a routine too, on purpose."},
  read:{say:"Two friends of Jesus met him on the road and didn't recognize him until he broke the bread.",ask:"When did they finally know it was Jesus?",tip:"Ask a volunteer to read each one, or read them yourself. Bring a bulletin to find the four parts."},
  talk:{say:"Gathering, Word, Meal, Sending. Luther would ask: what does this mean?",ask:"Where is God sending you this week?",tip:"Hand out bulletins and let students label the four parts."},
  close:{say:"“Go in peace. Serve the Lord.” Have everyone answer: “Thanks be to God!”",ask:"Before we go: what line will you keep?",tip:"Congratulate the group on finishing the book. Each learner can print a certificate."}}}
];

MEMORY.washed={1:"Matthew 28:19",2:"Romans 6:4",3:"1 John 1:9",4:"1 Corinthians 11:26",5:"John 6:35",6:"Luke 24:35"};

Object.assign(LOOK,{
 "Mark 1:9–11":{q:"What came down on Jesus like a dove?",o:["an angel","the Spirit","a cloud","a light"],a:1},
 "Matthew 28:18–20":{q:"In verse 20, how long does Jesus say he will be with you?",o:["for forty days","until the harvest","always, to the end of the age","until you are grown"],a:2},
 "Romans 6:3–4":{q:"In verse 4, just as Christ was raised, we too might walk in…",o:["the light","newness of life","his footsteps","peace"],a:1},
 "Acts 2:38–39":{q:"In verse 39, who is the promise for?",o:["only the apostles","the priests","you, your children, and all who are far away","the people of Jerusalem"],a:2},
 "1 John 1:8–9":{q:"If we confess our sins, God will…",o:["remember them","forgive us","test us","send us away"],a:1},
 "John 20:21–23":{q:"In verse 22, what did Jesus do before he said “Receive the Holy Spirit”?",o:["washed their feet","broke bread","breathed on them","lifted his hands"],a:2},
 "Luke 22:14–20":{q:"In verse 20, what does Jesus call the cup?",o:["the cup of blessing","the new covenant in my blood","the cup of joy","the cup of the kingdom"],a:1},
 "1 Corinthians 11:23–26":{q:"In verse 26, what do we proclaim when we eat and drink?",o:["the Lord's death until he comes","the law of Moses","the new year","the kingdom of Israel"],a:0},
 "Mark 2:15–17":{q:"Who does Jesus say needs a physician?",o:["the priests","those who are sick","the rich","the children"],a:1},
 "John 6:35":{q:"Jesus says, “I am the bread of…”",o:["heaven","life","the world","peace"],a:1},
 "Luke 24:28–35":{q:"In verse 35, how was Jesus made known to them?",o:["by his voice","by his wounds","in the breaking of the bread","by an angel"],a:2},
 "Isaiah 55:1":{q:"Who is invited to come and eat in this verse?",o:["only the rich","the king's guests","you that have no money","the priests"],a:2}
});

/* ================================================================
   TEN WORDS · content (the Ten Commandments)
   Six stops through the first chief part of Luther's Small Catechism.
   The commandments and Luther's explanations use the same 1921 public
   domain translation as Study and Memorize. Scripture is retold in our
   own words with a link to the NRSV.
   CONTENT NOTES: every "why" line, prayer, and guide, and especially
   Stop 3 (honoring parents never means staying unsafe), Stop 4 (bodies,
   respect, and safety), and Stop 6 (Law and Gospel).
   ================================================================ */
ICON.tablets="M4 20V7a3 3 0 0 1 6 0v13zM14 20V7a3 3 0 0 1 6 0v13zM6 11h2M6 14h2M16 11h2M16 14h2";
ICON.house="M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5";
ICON.open="M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2";

var TSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

var TEN=[
{n:1,slug:"no-other-gods",share:"Why the Ten Commandments start with freedom, and what the first one asks.",key:"first",place:"No Other Gods",short:"No other gods",arch:"The First Word",icon:"tablets",acc:"#4a5a6a",deep:"#33404c",soft:"#e3e8ec",
 question:"Why do the commandments start with freedom, and what does the first one ask?",
 hook:"Most rule lists start with the rules. The Ten Commandments start with a rescue. Before God says one word about what to do, God says, “I brought you out of slavery.” Today you'll find out why that order matters.",
 article:["In Hebrew, the Bible calls them the ten words. God gave them to Moses on Mount Sinai, after freeing Israel from slavery in Egypt. So they aren't rules for earning God's love. They're a gift for people God already loves and already set free.",
  "Luther put the commandments first in the Small Catechism. He said every one of them grows out of the first: have no other gods. That's why each of his explanations starts, “We should fear and love God.”",
  "A god, Luther said, is whatever you hang your heart on. Whatever you trust most when things go wrong. That could be money, being liked, grades, a team, or a screen. Those things aren't bad. They just make bad gods, because they can't hold you up.",
  "Fear here means awe and deep respect, not being scared of God. Luther put it plainly: fear, love, and trust God above all things."],
 creed:{name:"The First Commandment, from Luther's Small Catechism",lines:["You shall have no other gods.","What does this mean? We should fear, love, and trust in God above all things."]},
 lines:["You shall have no other gods","We should fear, love, and trust in God","above all things"],
 readings:[
  {ref:"Exodus 20:1–3",sum:"God speaks to the people at Mount Sinai. First God says who God is: the one who brought them out of Egypt, out of slavery. Then God says they shall have no other gods.",gloss:[]},
  {ref:"Matthew 6:24",sum:"Jesus says no one can serve two masters. You'll end up loving one and pushing the other away. You can't serve both God and money.",gloss:[]}],
 terms:{
  SINAI:{type:"place",clue:"The mountain where God gave Moses the commandments",why:"Israel got there after God freed them. Freedom came first."},
  IDOL:{type:"thing",clue:"Anything we trust or love more than God",why:"Luther said an idol is whatever you hang your heart on. It doesn't have to be a statue."},
  TRUST:{type:"idea",clue:"Luther's third word in the first commandment: fear, love, and ___ in God",why:"Trust is what faith looks like on a hard day."},
  EXODUS:{type:"event",clue:"The story of God freeing Israel from slavery in Egypt, and the book that tells it",why:"The commandments come right after the rescue, not before it."},
  FREEDOM:{type:"idea",clue:"What God gave Israel before giving a single commandment",why:"The commandments are for free people, to help them stay free and love each other."}},
 gospel:"FREEDOM",quiz:[],
 choose:{"scene": "Tryout results go up tomorrow. All month you've told yourself: if I make the team, I'm okay. If not, I'm nothing. It's 11:40 p.m. and you can't sleep.", "opts": [{"t": "Pray, then try to sleep", "r": "Praying won't change the roster. It changes who is holding you while you wait. Luther said a god is whatever you hang your heart on. A roster can't carry that weight."}, {"t": "Scroll until you pass out", "r": "Most of us do this. It gets you to morning without facing the fear, and the fear is waiting at the gym. Noticing where you reach first is the whole lesson of this stop."}, {"t": "Text a friend: I'm scared about tomorrow", "r": "Saying it out loud shrinks it. A friend can't make the team for you either, but you're not alone in the dark. Luther would call that friend one of God's gifts with skin on."}], "then": "You shall have no other gods. Luther's explanation: we should fear, love, and trust in God above all things. The roster matters. It just can't be the thing that tells you what you're worth."},
 talk:{q:"What's something people today trust more than God?",pick:["money","being popular","phones","grades","sports","looking good","being in control"]},
 go:{title:"Notice what you reach for first this week.",body:"When you're stressed or bored, what do you grab or think about first? No judging. Just notice, and save it to your pocket."},
 stampLine:"You found out the commandments start with a rescue, and the first one asks for your trust.",
 parent:{open:"God who sets us free, thank you for this table and everyone at it. Amen.",qs:[
  {ask:"“If an alien watched our family for a week, what would they think we care about most?”",help:"Listen for",text:"Be ready to laugh at yourselves. It's an honest way into the first commandment."},
  {ask:"“Why do you think God said ‘I set you free’ before giving any rules?”",help:"If they're not sure",text:"Rules from someone who loves you feel different from rules from a stranger."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's own question. Maybe: one meal with no phones, to make room for what matters most."}],
  share:"Tell about something you trusted that let you down, and how God held you up."},
 leader:{pray:"“God who set your people free, help us trust you above everything today. Amen.”",
  open:{say:"Name something you'd be really upset to lose.",ask:"What makes it so important?",tip:"Everyone answers something. Keep it light. You're just getting hearts on the table."},
  read:{say:"Before God gave any commandments, God said who God is.",ask:"What does God remind the people of first?",tip:"Nobody has to read aloud. Ask a volunteer, or read each one yourself."},
  talk:{say:"Luther said a god is whatever you hang your heart on. Luther would ask: what does this mean?",ask:"What do people today trust more than God?",tip:"Don't shame screens or sports. The point is what we trust most, not what we enjoy."},
  close:{say:"“God, you set us free. Be first in our hearts this week. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: notice what you reach for first."}}},

{n:2,slug:"name-and-rest",share:"Using God's name well, and the gift of a day to rest.",key:"rest",place:"God's Name and God's Day",short:"Name and rest",arch:"The Second and Third",icon:"sun",acc:"#3d4f8f",deep:"#2b3a6e",soft:"#e5e9f7",
 question:"How do we use God's name well, and why does God give us rest?",
 hook:"People say God's name all day long, often without thinking. And most weeks feel too busy to stop. Today you'll look at two commandments about something God gives us: a name to call on, and a day to rest.",
 article:["The second commandment is about God's name. Luther said it's about more than swearing. It's using God's name to lie, to trick people, or to curse them. The better use is simple: call on God in trouble, pray, praise, and give thanks.",
  "The third commandment is about the Sabbath, the seventh day. God rested after creating, and God gave that rest to everyone, even servants and animals. Jesus said the Sabbath was made for people, not people for the Sabbath.",
  "Luther said keeping the day holy means more than taking a day off. It means hearing God's word gladly. For many Lutherans that happens in Sunday worship, but any day can be a day to rest and listen.",
  "Rest is a gift, not a reward you earn by being busy enough. You don't have to prove anything to stop for a while."],
 creed:{name:"The Second and Third Commandments, from Luther's Small Catechism",lines:["You shall not misuse God's name.","What does this mean? We should fear and love God that we may not curse, swear, use witchcraft, lie, or deceive by His name, but call upon it in every trouble, pray, praise, and give thanks.","Remember the Sabbath day.","What does this mean? We should fear and love God that we may not despise preaching and His Word, but hold it sacred, and gladly hear and learn it."]},
 lines:["call upon it in every trouble","pray, praise, and give thanks","hold it sacred","gladly hear and learn it"],
 readings:[
  {ref:"Exodus 20:8–11",sum:"God tells the people to remember the Sabbath and keep it holy. Work six days. On the seventh, everyone rests, including children, servants, animals, and foreigners living among them, because God rested on the seventh day of creation.",gloss:["Sabbath"]},
  {ref:"Mark 2:27",sum:"When religious leaders complain that Jesus' friends picked grain on the Sabbath, Jesus says the Sabbath was made for people, not people for the Sabbath.",gloss:["Sabbath"]}],
 terms:{
  SWEAR:{type:"word",clue:"To make a promise using God's name, or to curse. Luther said not to do it falsely.",why:"God's name isn't a tool for getting our way."},
  PRAISE:{type:"practice",clue:"One of the good ways Luther said to use God's name, along with pray and give thanks",why:"The best way to keep a name holy is to use it with love."},
  SABBATH:{type:"idea",clue:"The seventh day, set apart for rest",why:"God built rest into creation. It's a gift, not a chore."},
  WORSHIP:{type:"practice",clue:"Gathering to hear God's word, pray, and sing together",why:"Luther said keeping the day holy means gladly hearing God's word."},
  REST:{type:"idea",clue:"What God did on the seventh day, and gives to everyone",why:"You don't have to earn a break. God gives it."}},
 gospel:"REST",quiz:[],
 choose:{"scene": "Sunday. A game at 9, homework all afternoon, and a group chat that never stops. Your grandma asks if you're coming to church with her.", "opts": [{"t": "Go, and leave the phone in the car", "r": "Ninety minutes with no pings. You might be bored. You might also notice you breathed. The Sabbath was never a rule about buildings. It's the gift of a stretch of time that isn't about producing anything."}, {"t": "Skip it. There's no time", "r": "There really isn't, if everything in your week counts the same. Luther said this commandment is about not despising God's word, and gladly hearing it. The question is whether anything in your week gets to be holy."}, {"t": "Go, but keep checking your phone", "r": "You were there, sort of. Half-rest is what most adults live on. Try it once with the phone off and compare how you feel at noon."}], "then": "Remember the Sabbath day. Luther's explanation: we should fear and love God so that we do not despise preaching and God's word, but hold it sacred and gladly hear and learn it. Rest is the gift. The word is why."},
 talk:{q:"What helps you really rest?",pick:["sleep","being outside","music","time with friends","no phone","worship","a slow morning"]},
 go:{title:"Take one real hour of rest this week.",body:"No homework, no scrolling. Rest, pray, go outside, or be with people you love. Save how it felt to your pocket."},
 stampLine:"You found out God's name is for calling on, and rest is a gift God built into the world.",
 parent:{open:"God of rest, slow us down for a few minutes together. Amen.",qs:[
  {ask:"“When do you hear God's name used carelessly?”",help:"Listen for",text:"Everywhere: games, shows, school. Ask what a better use of that name would be."},
  {ask:"“What would a day of real rest look like for our family?”",help:"If they say “no school forever”",text:"Laugh, then ask what they'd want to do with the free time."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: one evening with no screens, or a family walk after church."}],
  share:"Tell about a Sunday or a day of rest you remember from growing up."},
 leader:{pray:"“Holy God, we call on your name. Teach us to use it with love, and to rest in you. Amen.”",
  open:{say:"Think of how many times you hear “Oh my God” in a day.",ask:"Does it mean anything when people say it?",tip:"No lecture. You're noticing, not scolding."},
  read:{say:"God gave rest to everyone, even the animals.",ask:"Who does God include in the day of rest?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said to use God's name to pray, praise, and give thanks, and to gladly hear God's word. Luther would ask: what does this mean?",ask:"What helps you really rest?",tip:"Many students are overscheduled. Rest can be good news for them."},
  close:{say:"“Thank you for your name and your rest. Help us use both well. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: one real hour of rest."}}},

{n:3,slug:"home-and-life",share:"What honoring parents really means, and why every life matters.",key:"home",place:"Home and Life",short:"Home and life",arch:"The Fourth and Fifth",icon:"house",acc:"#8b3a62",deep:"#6a2a4a",soft:"#f7e4ee",
 question:"What does it mean to honor parents and protect life?",
 hook:"The first three commandments are about God. The next seven are about the people around you, starting at home. Today you'll look at honoring the people who care for you, and protecting every life, including the life of someone who annoys you.",
 article:["The fourth commandment says to honor your father and mother. Luther said it also covers others who care for us and lead us. Today that means grandparents, guardians, teachers, and coaches. Honor means respect, help, and love, even when you disagree.",
  "Honoring parents never means doing something wrong because someone told you to. God never wants you to be unsafe. If someone at home, or anywhere, is hurting you, it is not your fault, and God does not want you to keep that secret. Tell a trusted adult.",
  "The fifth commandment says not to murder. Jesus went further. He said anger and insults hurt people too. Luther said the commandment also asks us to help our neighbor in every need of body and life.",
  "So it's a no to hurting and a yes to helping. That includes standing up for someone being bullied, and taking care of your own body too."],
 creed:{name:"The Fourth and Fifth Commandments, from Luther's Small Catechism",lines:["Honor your father and mother.","What does this mean? We should fear and love God that we may not despise nor anger our parents and masters, but give them honor, serve, obey, and hold them in love and esteem.","You shall not murder.","What does this mean? We should fear and love God that we may not hurt nor harm our neighbor in his body, but help and befriend him in every bodily need."]},
 lines:["give them honor","hold them in love and esteem","not hurt nor harm our neighbor","help and befriend him in every bodily need"],
 readings:[
  {ref:"Ephesians 6:1–4",sum:"Paul tells children to obey their parents in the Lord and to honor them. Then he turns to parents: don't make your children angry, but raise them with the Lord's care and teaching.",gloss:[]},
  {ref:"Matthew 5:21–24",sum:"Jesus says murder is not the whole story. Anger and insults do harm too. If someone has something against you, go and make peace with them first, then come back to worship.",gloss:[]}],
 terms:{
  HONOR:{type:"idea",clue:"What the fourth commandment asks us to give our parents and caregivers",why:"Honor is respect and love. It never means doing wrong or staying unsafe."},
  GUARDIAN:{type:"person",clue:"Someone who cares for a child in place of, or along with, a parent",why:"Luther said the fourth commandment covers everyone who cares for us."},
  ANGER:{type:"idea",clue:"What Jesus said can break the fifth commandment even without violence",why:"Anger is a feeling. What we do with it is where the harm starts."},
  NEIGHBOR:{type:"person",clue:"Anyone God puts near you, whether you like them or not",why:"Luther said we should help our neighbor in every need."},
  RECONCILE:{type:"practice",clue:"To make peace with someone after a hurt",why:"Jesus said to go make peace before you bring your gift to God."}},
 gospel:"RECONCILE",quiz:[],
 choose:{"scene": "Your dad made a rule you think is unfair, and he's wrong about one of the facts. Dinner is tense. Your little brother is watching how you handle it.", "opts": [{"t": "Say it calmly, with the facts, then do what he asks for now", "r": "Honoring parents never meant pretending they're always right. It means not tearing them down. You can disagree out loud and still keep the house standing. Your brother just learned how."}, {"t": "Blow up and slam the door", "r": "Everyone has done it. The facts you had are gone now. All anyone remembers is the door. Tomorrow is a chance to try the calm version, and Luther's explanation is about not despising or angering parents, not about never disagreeing."}, {"t": "Go quiet, comply, and quietly hate it", "r": "Peace at dinner, war inside. Honor isn't silence. This commandment protects you too: if home isn't safe, it does not ask you to stay quiet. Tell a pastor, leader, or other trusted adult."}], "then": "Honor your father and your mother. Luther's explanation: we should fear and love God so that we do not despise or anger our parents and others in authority, but honor, serve, obey, love, and respect them."},
 talk:{q:"What's one way to help someone who's hurting?",pick:["check on them","sit with them","stand up for them","tell an adult","pray for them","invite them in"]},
 go:{title:"Thank someone who takes care of you, out loud.",body:"A parent, grandparent, guardian, coach, or teacher. Say one specific thing. Save what they said to your pocket."},
 stampLine:"You found out honor and help go together, at home and everywhere.",
 parent:{open:"God, thank you for this family, and help us treat each other well. Amen.",qs:[
  {ask:"“What's one thing I do that makes it easier to respect me?”",help:"Listen for",text:"Take it as a gift, not a grade. Paul told parents to do their part too."},
  {ask:"“Have you ever seen someone stand up for another kid?”",help:"If they're not sure",text:"That's the fifth commandment in action: stop the hurt, and help."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: when we're angry, we take a break and then come back to make peace."}],
  share:"Tell about someone who cared for you when you were young, and what they did."},
 leader:{pray:"“God, you give us people to care for us, and neighbors to care for. Help us honor and help. Amen.”",
  open:{say:"Name someone, not a parent, who has looked out for you.",ask:"What did they do?",tip:"Some students have hard home situations. Widening to caregivers helps everyone answer."},
  read:{say:"Paul talks to children and to parents. Jesus talks about anger.",ask:"What does Jesus say to do before bringing a gift?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said honor, and help your neighbor in every need. Luther would ask: what does this mean?",ask:"What's one way to help someone who's hurting?",tip:"Say it plainly: honoring parents never means keeping a secret about being hurt. If a student tells you they are being harmed, or talks about hurting themselves, do not promise to keep it secret. Tell a pastor or your church's safety contact right away, follow your church's child safety policy, and follow your state's mandated reporting law."},
  close:{say:"“Thank you for everyone who cares for us. Make us people who help. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: thank a caregiver out loud."}},help:true},

{n:4,slug:"bodies-and-belongings",share:"Respecting bodies, keeping promises, and not taking what isn't yours.",key:"respect",place:"Bodies and Belongings",short:"Respect",arch:"The Sixth and Seventh",icon:"heart",acc:"#2f7473",deep:"#1f5352",soft:"#dcefee",
 question:"How do these commandments protect people and what belongs to them?",
 hook:"Some things are so valuable they need protecting: your body, the promises people make, and the things people work for. Today you'll look at two commandments that put a fence around them.",
 article:["The sixth commandment says not to commit adultery, which means breaking the promise of marriage. Luther said it asks all of us, married or not, to lead a chaste life. Chaste is an old word for using self-control and treating sexuality as a good gift that belongs with trust, care, and faithful promises.",
  "Your body is a good gift from God. So is everyone else's. That means treating people as people, not objects, in person and online. It means keeping promises and not using people. And no one has the right to touch you in a way that feels unsafe, or to pressure you for pictures online. If that happens, it is never your fault, even if they said to keep it secret. Tell a trusted adult.",
  "The seventh commandment says not to steal. Luther said that includes cheating and tricking people. Today that could mean copying someone's work and calling it yours. Then he turned it around: help your neighbor keep and grow what they have.",
  "Paul told people who used to steal to work honestly so they would have something to share. The opposite of stealing is giving."],
 creed:{name:"The Sixth and Seventh Commandments, from Luther's Small Catechism",lines:["You shall not commit adultery.","What does this mean? We should fear and love God that we may lead a chaste and decent life in words and deeds, and each love and honor his spouse.","You shall not steal.","What does this mean? We should fear and love God that we may not take our neighbor's money or property, nor get them by false ware or dealing, but help him to improve and protect his property and business."]},
 lines:["a chaste and decent life in words and deeds","love and honor","help him to improve and protect"],
 readings:[
  {ref:"1 Corinthians 6:19–20",sum:"Paul reminds the church that your body is a temple where the Holy Spirit lives. You belong to God, who paid a great price for you. So honor God with your body.",gloss:[]},
  {ref:"Ephesians 4:28",sum:"Paul says anyone who used to steal should stop, and work honestly with their own hands, so they have something to share with people in need.",gloss:[]}],
 terms:{
  PROMISE:{type:"idea",clue:"What the sixth commandment protects, especially the promise of marriage",why:"People trust each other because promises get kept."},
  RESPECT:{type:"idea",clue:"How we should treat every body, our own and other people's",why:"Every person carries God's image. No one is an object."},
  TEMPLE:{type:"place",clue:"What Paul says your body is, a home for the Holy Spirit",why:"Your body isn't something to be ashamed of. God lives there."},
  CREDIT:{type:"idea",clue:"Taking this for someone else's work is a kind of stealing",why:"Luther said tricks and cheating count as stealing too."},
  SHARE:{type:"practice",clue:"What Paul says honest work lets you do for people in need",why:"The opposite of stealing is giving."}},
 gospel:"SHARE",quiz:[],
 choose:{"scene": "You find a wireless earbud on the locker room floor. Nobody's around. It matches the one you lost last month.", "opts": [{"t": "Turn it in at the office", "r": "Somebody is retracing their steps right now. You just ended their bad day. Luther's explanation of this commandment isn't only about not taking. It's about helping neighbors protect what's theirs."}, {"t": "Keep it. Finders keepers", "r": "Nobody will know. You will. It's a small thing, which is exactly how Luther says this commandment usually gets broken: not by robbery, but by small takings that feel earned."}, {"t": "Post in the group chat: anyone lose this?", "r": "Fast, public, done. You turned a temptation into a favor. That's the commandment's positive side, which Luther thought was the bigger half."}], "then": "You shall not steal. Luther's explanation: we should fear and love God so that we do not take our neighbor's money or property, or get it by dishonest dealing, but help them improve and protect their property and income."},
 talk:{q:"What's a way people take from each other without taking things?",pick:["taking credit","copying work","wasting someone's time","breaking trust","sharing private photos","spreading secrets"]},
 go:{title:"Give something away this week.",body:"Your time, a snack, a skill, or something you own that someone else needs more. Save what you gave to your pocket."},
 stampLine:"You found out these commandments put a fence around people, promises, and what people work for.",
 parent:{note:"A heads-up: this stop covers the Sixth Commandment (keeping the promise of marriage, and self-control) and the Seventh (not stealing). The lesson keeps it plain and gentle. If questions come up, it is fine to say, “Let's talk about that.”",open:"God, thank you for our bodies, our home, and everything you give us. Amen.",qs:[
  {ask:"“Where do you see people treated like objects, on screens or at school?”",help:"Listen for",text:"Listen more than you talk. This question tells you what they're seeing."},
  {ask:"“Is copying someone's homework stealing?”",help:"If they say “no”",text:"Luther said cheating and tricks are stealing too. Ask who loses when it happens."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: give something away together, or name one family rule about respecting each other's things."}],
  share:"Tell about a promise someone kept to you, and what it meant."},
 leader:{pray:"“God, you made our bodies good and give us everything we have. Teach us respect and generosity. Amen.”",
  open:{say:"Name something you worked hard for.",ask:"How would you feel if someone just took it?",tip:"Start with belongings. It makes the whole stop feel safer to talk about."},
  read:{say:"Paul says your body is a home for the Holy Spirit, and honest work lets you share.",ask:"What does Paul say honest work gives you?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said to honor others in words and actions, and to help protect what they have. Luther would ask: what does this mean?",ask:"How do people take from each other without taking things?",tip:"Keep this age-appropriate and follow your congregation's guidelines. Never ask students about their own experiences. Some students have divorced, single, or foster parents. Never suggest their family is less loved by God. If a student tells you someone touched them or pressured them in an unsafe way, do not promise to keep it secret. Tell a pastor or your church's safety contact right away, follow your church's child safety policy, and follow your state's mandated reporting law."},
  close:{say:"“Thank you for every good gift. Make us people who protect and share. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: give something away."}},help:true},

{n:5,slug:"true-words",share:"Why Luther said to think the best of what others do.",key:"words",place:"True Words",short:"True words",arch:"The Eighth",icon:"speech",acc:"#a5452a",deep:"#7a3120",soft:"#f7e1d9",
 question:"How can our words protect our neighbor instead of hurting them?",
 hook:"A rumor can spread through a whole school before lunch. A screenshot can last forever. Today you'll look at the commandment about words, and Luther's surprising advice on what to say about other people.",
 article:["The eighth commandment says not to give false testimony against your neighbor. In a court, that means lying about someone. Luther said it covers every way we damage someone's name: lies, gossip, rumors, and mean jokes.",
  "Then Luther added something harder. Defend your neighbor, speak well of them, and “put the best construction on everything.” That means when you don't know the whole story, you assume the best, not the worst.",
  "This applies online too. Sharing a screenshot to embarrass someone, posting a rumor, or piling on in the comments are all ways of breaking this commandment.",
  "Words can build people up. James says the tongue is small but can start a forest fire. Paul says to only say what helps and builds others up."],
 creed:{name:"The Eighth Commandment, from Luther's Small Catechism",lines:["You shall not give false testimony.","What does this mean? We should fear and love God that we may not deceitfully belie, betray, slander, or defame our neighbor, but defend him, speak well of him, and put the best construction on everything."]},
 lines:["You shall not give false testimony","defend him","speak well of him","put the best construction on everything"],
 readings:[
  {ref:"James 3:5–10",sum:"James says the tongue is small, like a spark that can set a whole forest on fire. With the same mouth we bless God and curse people made in God's image. It shouldn't be that way.",gloss:[]},
  {ref:"Ephesians 4:29",sum:"Paul tells the church not to let any harmful talk come out of their mouths, only words that build others up and give grace to the people who hear them.",gloss:[]}],
 terms:{
  GOSSIP:{type:"practice",clue:"Talking about someone behind their back in a way that hurts them",why:"Even true stories can be gossip if they're told to harm someone."},
  RUMOR:{type:"thing",clue:"A story passed around without anyone knowing if it's true",why:"Luther said to defend your neighbor, not help a story spread."},
  TONGUE:{type:"thing",clue:"What James compares to a small fire that burns a whole forest",why:"A few words can do a lot of damage, or a lot of good."},
  DEFEND:{type:"practice",clue:"What Luther says to do for your neighbor when others speak against them",why:"Sometimes the most faithful words are “That's not fair to them.”"},
  KINDNESS:{type:"idea",clue:"The spirit behind putting the best construction on everything",why:"Assuming the best about people is a way of loving them."}},
 gospel:"KINDNESS",quiz:[],
 choose:{"scene": "A rumor about a girl in your grade is going around. You know half of it isn't true. Someone turns to you: “Is it real?”", "opts": [{"t": "Say: half of that isn't true, and I'm not spreading the rest", "r": "You just stopped a fire with one sentence. Luther said this commandment asks us to defend our neighbor, speak well of them, and explain their actions in the kindest way."}, {"t": "Say nothing. Not your business", "r": "Silence feels neutral. The rumor keeps moving, and your silence travels with it. Luther's “kindest way” is active. It's something you say out loud."}, {"t": "Add the one true part you know", "r": "It was true. It was also none of their business. Luther's explanation names this: not betraying, slandering, or hurting a neighbor's reputation, even with facts."}], "then": "You shall not bear false witness against your neighbor. Luther's explanation: we should fear and love God so that we do not tell lies about our neighbors, betray or slander them, or hurt their reputation, but defend them, speak well of them, and explain everything in the kindest way."},
 talk:{q:"What could you say when a rumor starts?",pick:["“Is that true?”","“That's not fair to them.”","“Let's not.”","nothing, and walk away","“I'll ask them myself.”","change the subject"]},
 go:{title:"Say one good thing about someone who isn't in the room.",body:"At school, at home, or online. Save what you said to your pocket."},
 stampLine:"You found out words can burn or build, and that God forgives us when ours burn.",
 parent:{open:"God, guard our mouths and fill them with kind words tonight. Amen.",qs:[
  {ask:"“Have you ever had a rumor spread about you, or seen it happen?”",help:"Listen for",text:"Hurt, embarrassment, anger. Let them tell it without fixing it."},
  {ask:"“What does ‘put the best construction on everything’ look like in a group chat?”",help:"If they're stuck",text:"Not assuming someone meant it the worst way. Asking before reacting."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: at dinner, each person says one good thing about someone not at the table."}],
  share:"Tell about a time someone defended you, or you wish someone had."},
 leader:{pray:"“God, you spoke and made the world good. Let our words build others up today. Amen.”",
  open:{say:"Play a quick round of telephone.",ask:"How did the message change?",tip:"It's silly, and it makes the point about rumors in thirty seconds."},
  read:{say:"James and Paul both talk about what comes out of our mouths.",ask:"What does James compare the tongue to?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said to defend your neighbor and assume the best. Luther would ask: what does this mean?",ask:"What could you say when a rumor starts?",tip:"Don't discuss real rumors about real students. Keep examples made up."},
  close:{say:"“Guard our words, and use them to build up our neighbors. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: say something good about someone who isn't there."}}},

{n:6,slug:"free-to-love",share:"Wanting what others have, and why the commandments end in freedom.",key:"free",place:"Free to Love",short:"Free to love",arch:"The Ninth and Tenth",icon:"open",acc:"#3f7a4a",deep:"#2b5a34",soft:"#e0f0e3",
 question:"Why do the commandments end with wanting, and what do they show us about God?",
 hook:"The last two commandments aren't about anything you do. They're about what you want. Nobody can keep them perfectly. Today you'll find out why that's exactly where the good news begins.",
 article:["The ninth and tenth commandments say not to covet, which means wanting what belongs to someone else so badly that you'd scheme to get it. Luther said instead we should help our neighbor keep what's theirs.",
  "Comparing is everywhere. Scroll for five minutes and you'll see someone with a better house, phone, body, or life. The opposite of coveting is being content, and grateful for what you have.",
  "Here's the hard part. If even our wants can break the commandments, nobody keeps them all. Luther taught that this is one job of the Law: it shows us we need a Savior. Lutherans often compare it to a mirror. It shows the dirt but can't wash it off.",
  "The Gospel is what washes. Jesus kept the commandments for us and forgives us when we don't. Now we're free to keep them. We don't keep them to earn God's love. We keep them because we already have it. Paul says the whole law comes down to one thing: love your neighbor as yourself."],
 creed:{name:"The Ninth and Tenth Commandments, from Luther's Small Catechism",lines:["You shall not covet your neighbor's house.","What does this mean? We should fear and love God that we may not craftily seek to get our neighbor's inheritance or house, and obtain it by a show of right, but help and be of service to him in keeping it.","You shall not covet anything that is your neighbor's.","What does this mean? We should fear and love God that we may not estrange, force, or entice away our neighbor's wife, servants, or cattle, but urge them to stay and do their duty."]},
 lines:["You shall not covet","help and be of service to him","in keeping it"],
 readings:[
  {ref:"Romans 3:23–24",sum:"Paul says everyone has sinned and fallen short of God's glory. And everyone is made right with God as a free gift, by God's grace, through Christ Jesus.",gloss:[]},
  {ref:"Galatians 5:13–14",sum:"Paul tells the church they were called to be free. Don't use freedom as an excuse to serve yourself. Serve each other in love, because the whole law is summed up in one command: love your neighbor as yourself.",gloss:[]}],
 terms:{
  COVET:{type:"word",clue:"To want what belongs to someone else so much that you'd scheme to get it",why:"The last two commandments reach all the way into our hearts."},
  CONTENT:{type:"idea",clue:"Being at peace with what you have, the opposite of coveting",why:"It's easier when you notice what you've already been given."},
  MIRROR:{type:"thing",clue:"A Lutheran picture of the Law: it shows the dirt but can't wash it off",why:"The Law shows us we need help. The Gospel is the help."},
  GOSPEL:{type:"idea",clue:"The good news that God forgives and loves us freely in Jesus",why:"The Law shows what's wrong. The Gospel makes it right."},
  LOVE:{type:"idea",clue:"What Paul says the whole law is summed up in: ___ your neighbor as yourself",why:"Every commandment is a way to love God and your neighbor."}},
 gospel:"LOVE",quiz:[],
 choose:{"scene": "Your friend's family just got the thing you've wanted for two years. They're thrilled. You feel something sour, and you're not proud of it.", "opts": [{"t": "Say congratulations and mean it, even if it takes work", "r": "The sourness is coveting, and it's normal. Deciding to be glad anyway is what the commandment asks. Luther said we should help our neighbors keep what's theirs, and that includes their joy."}, {"t": "Make a joke that cuts a little", "r": "Small, deniable, and everyone felt it. Coveting rarely stays inside. It leaks out as jokes. Noticing that is the first step out."}, {"t": "Go home and tell God the truth: I wanted that", "r": "Honest prayer counts. The commandments end with the heart because that's where everything else starts. God can handle “I'm jealous.”"}], "then": "You shall not covet. Luther's explanation: we should fear and love God so that we do not scheme to get our neighbor's inheritance or house, but help them keep it. The last commandment is about the heart, which is where the first one started: what you hang it on."},
 talk:{q:"Which commandment feels most like a gift to you now?",pick:["no other gods","God's name","rest","honor","protect life","respect","don't steal","true words","be content"]},
 go:{title:"Make a list of ten things you're thankful for.",body:"One for each commandment, if you like. Save your favorite to your pocket."},
 stampLine:"You found out the Law shows what we need, and Jesus gives it, so we're free to love.",
 parent:{open:"Giver of every good thing, thank you for enough. Amen.",qs:[
  {ask:"“What's something you see online that makes you want more?”",help:"Listen for",text:"Be honest about your own answer too. Adults covet as well."},
  {ask:"“If nobody can keep all the commandments, why try?”",help:"If they ask this",text:"Great question. We don't keep them to earn God's love. We keep them because they're good for our neighbors, and because we're already loved."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: each night, name one thing you're glad you have."}],
  share:"Tell about a time you learned you already had enough."},
 leader:{pray:"“God, you give us everything we need, and you forgive us when we want more. Set us free to love. Amen.”",
  open:{say:"Hold up a mirror if you have one.",ask:"What can a mirror do, and what can't it do?",tip:"It shows the smudge but can't clean it. Lutherans use that picture for the Law."},
  read:{say:"Paul says everyone falls short, and everyone is made right as a gift.",ask:"What is the whole law summed up in?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"The Law shows us our need. Jesus meets it. Now we're free to love. Luther would ask: what does this mean?",ask:"Which commandment feels most like a gift now?",tip:"If students feel crushed by the commandments, go straight to Romans 3:24. The gift comes first and last."},
  close:{say:"“Thank you for your commandments, and for Jesus, who keeps them for us. Send us out free to love. Amen.”",ask:"Before we pray: what line will you keep?",tip:"Congratulate the group on finishing the book. Each learner can print a certificate."}}}
];

MEMORY.ten={1:"Exodus 20:2–3",2:"Mark 2:27",3:"Matthew 5:24",4:"1 Corinthians 6:19",5:"Ephesians 4:29",6:"Galatians 5:14"};

Object.assign(LOOK,{
 "Exodus 20:1–3":{q:"In verse 2, where does God say the people were brought out of?",o:["Babylon","the desert","the land of Egypt, the house of slavery","Jerusalem"],a:2},
 "Matthew 6:24":{q:"You cannot serve God and…",o:["the world","wealth","yourself","the emperor"],a:1},
 "Exodus 20:8–11":{q:"In verse 11, what did the LORD do on the seventh day?",o:["created light","rested","spoke to Moses","made the sea"],a:1},
 "Mark 2:27":{q:"Jesus says the sabbath was made for…",o:["the priests","the temple","humankind","the angels"],a:2},
 "Ephesians 6:1–4":{q:"In verse 4, what should parents not do to their children?",o:["let them play","provoke them to anger","teach them","forgive them"],a:1},
 "Matthew 5:21–24":{q:"In verse 24, what should you do before offering your gift?",o:["pray for an hour","wash your hands","be reconciled to your brother or sister","pay a tax"],a:2},
 "1 Corinthians 6:19–20":{q:"Paul says your body is a temple of the…",o:["law","Holy Spirit","church","prophets"],a:1},
 "Ephesians 4:28":{q:"Honest work gives you something to…",o:["save for later","give the temple","share with the needy","pay your debts"],a:2},
 "James 3:5–10":{q:"What does James compare the tongue to?",o:["a sword","a fire","a bird","a coin"],a:1},
 "Ephesians 4:29":{q:"What kind of talk should come out of your mouth?",o:["only prayers","nothing at all","only what builds others up","the truth, however it hurts"],a:2},
 "Romans 3:23–24":{q:"In verse 24, how are we justified?",o:["by our hard work","by his grace as a gift","by keeping the law","by the temple"],a:1},
 "Galatians 5:13–14":{q:"In verse 14, the whole law is summed up in which command?",o:["Keep the sabbath","Honor your parents","You shall love your neighbor as yourself","Have no other gods"],a:2}
});

/* ================================================================
   HE IS RISEN · content (Holy Week and Easter)
   Six stops from Palm Sunday to the fifty days of Easter. Luther's words
   use the same 1921 public domain translation as the rest of the site.
   The creed lines use the same English Language Liturgical Consultation
   texts as The Creed Path. Scripture is retold in our own words.
   CONTENT NOTES: every "why" line, prayer, and guide, and especially
   Stop 3 (why Jesus died, and never blaming Jewish people), Stop 4
   (death and grief), and Stop 6 (hope for people who have died).
   ================================================================ */
GLOSS.council="A group of leaders in Jerusalem. Some of them worked with Pilate against Jesus. They did not speak for all Jewish people, and Joseph was one who said no.";
ICON.palm="M12 21V9M12 9C9 6 5 6 3 8M12 9c3-3 7-3 9-1M12 9C11 5 8 3 5 3M12 9c1-4 4-6 7-6";
ICON.basin="M3 11h18a9 6 0 0 1-18 0zM8 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4";
ICON.cross="M12 3v18M7 8h10";
ICON.moon="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z";
ICON.sunrise="M3 18h18M6 18a6 6 0 0 1 12 0M12 5v3M4.5 10.5l2 1.2M19.5 10.5l-2 1.2";

var RSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

var RISEN=[
{n:1,slug:"hosanna",share:"Why a king rode into town on a donkey, and what the crowd shouted.",key:"palms",place:"Hosanna",short:"Hosanna",arch:"Palm Sunday",icon:"palm",acc:"#5a7a2e",deep:"#3f5620",soft:"#e8f0da",
 question:"What kind of king rode into Jerusalem on Palm Sunday?",
 hook:"A crowd waves branches and throws their coats on the road. They're shouting for a king. But this king comes riding on a donkey. Today you'll find out why Holy Week starts with a parade, and why the parade isn't the end of the story.",
 article:["Holy Week is the last week of Lent, the week before Easter. It begins on Palm Sunday, when Jesus rode into Jerusalem for the Passover festival. Passover remembers how God freed Israel from slavery in Egypt. Jewish families still celebrate it today.",
  "The crowd waved branches and shouted “Hosanna!” It's a Hebrew word that means “save us, please.” They hoped Jesus would be a king who would throw out the Roman army.",
  "Jesus came on a donkey, not a war horse. The prophet Zechariah had said Israel's king would come humble, riding a donkey. Jesus was showing what kind of king he is: one who comes in peace, to serve.",
  "Many ELCA churches start Palm Sunday with a parade of palms and end it by reading the story of Jesus' death. The same week holds cheering and grief. Holy Week walks through both."],
 creed:{name:"The Apostles' Creed, second part",lines:[APOSTLES[1]]},
 lines:["I believe in Jesus Christ, God's only Son, our Lord","suffered under Pontius Pilate","On the third day he rose again"],
 readings:[
  {ref:"Mark 11:7–10",sum:"Jesus' friends bring a colt, a young donkey, and put their cloaks on it. Jesus rides it into Jerusalem. People spread cloaks and branches on the road and shout, “Hosanna! Blessed is the one who comes in the name of the Lord!”",gloss:[]},
  {ref:"Zechariah 9:9",sum:"The prophet tells Jerusalem to shout for joy. Your king is coming to you, humble and riding on a donkey.",gloss:[]}],
 terms:{
  HOSANNA:{type:"word",clue:"What the crowd shouted on Palm Sunday. It means “save us, please.”",why:"It was a cry for help and a cheer at the same time. We still sing it in worship."},
  PALM:{type:"thing",clue:"The kind of branch many churches wave on the Sunday before Easter",why:"Waving branches was how people welcomed a king."},
  DONKEY:{type:"thing",clue:"What Jesus rode into Jerusalem, as Zechariah said the king would",why:"A war horse says “I'm here to fight.” A donkey says “I come in peace.”"},
  JERUSALEM:{type:"place",clue:"The city Jesus entered on Palm Sunday, for the Passover festival",why:"It's where the last week of Jesus' life happened."},
  HUMBLE:{type:"idea",clue:"How Zechariah said the king would come: not proud, but ___",why:"Jesus shows God's power by serving, not by showing off."}},
 gospel:"HUMBLE",quiz:[],
 talk:{q:"If Jesus came to your town today, what would people want him to fix?",pick:["hunger","loneliness","fighting","sickness","unfairness","school stress","I'm not sure"]},
 go:{title:"On Palm Sunday, or any Sunday, listen for “Hosanna.”",body:"It's sung in many communion services, in the “Holy, holy, holy” during the prayer before the meal. Save where you heard it to your pocket."},
 stampLine:"You met the king who came on a donkey, and heard the crowd cry, “Save us!”",
 parent:{open:"Jesus, humble king, come into our home tonight. Amen.",qs:[
  {ask:"“Have you ever cheered for someone, then been let down by them?”",help:"Listen for",text:"Teams, friends, famous people. Even Jesus' closest friends ran away by Friday."},
  {ask:"“Why do you think Jesus picked a donkey?”",help:"If they're not sure",text:"It's how Zechariah said the king would come, and it shows peace, not war."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's own question. Maybe: do one thing this week to serve instead of showing off."}],
  share:"Tell about a Palm Sunday or Easter you remember from growing up."},
 leader:{pray:"“Jesus, humble king, we welcome you. Save us, please. Amen.”",
  open:{say:"Think of a parade you've seen.",ask:"Who usually rides at the front, and how?",tip:"Big trucks, horses, floats. Then set up the surprise: a donkey."},
  read:{say:"Jesus rides into Jerusalem, just as the prophet said.",ask:"What did the crowd shout?",tip:"Ask a volunteer to read each one, or read them yourself. If you have palms, hand them out."},
  talk:{say:"Hosanna means “save us.” Luther would ask: what does this mean?",ask:"What would people want Jesus to fix today?",tip:"Write first, then share. Anyone can pass."},
  close:{say:"“Hosanna! Blessed is the one who comes in the name of the Lord. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: listen for Hosanna."}}},

{n:2,slug:"love-one-another",share:"The night Jesus washed feet, shared a meal, and gave a new commandment.",key:"thursday",place:"Love One Another",short:"Maundy Thursday",arch:"Maundy Thursday",icon:"basin",acc:"#7a4a8a",deep:"#583468",soft:"#efe4f3",
 question:"What did Jesus do and say on the night before he died?",
 hook:"On his last night with his friends, Jesus did a job usually left to servants. He knelt down and washed their dusty feet. Then he gave them a meal and a new commandment. Today you'll find out why the church still remembers that night.",
 article:["The Thursday of Holy Week is called Maundy Thursday. Maundy comes from the Latin word mandatum, which means commandment. That night Jesus said, “I give you a new commandment, that you love one another.” He told them to love each other the way he loved them.",
  "During supper, Jesus washed his friends' feet. Peter didn't want him to. It felt wrong for the teacher to act like a servant. Jesus said this was the whole point: now you do the same for each other.",
  "That same night, Jesus took bread and a cup and gave us the Lord's Supper. Many ELCA churches share communion on Maundy Thursday, and some wash feet or hands too.",
  "At the end of the service, many churches strip the altar bare while Psalm 22 is read or sung. There's no blessing and no closing song. Maundy Thursday, Good Friday, and the Easter Vigil are called the Three Days, and they work like one long service. The story isn't finished yet."],
 creed:{name:"The Sacrament of the Altar, from Luther's Small Catechism",lines:["What is the Sacrament of the Altar? It is the true body and blood of our Lord Jesus Christ, under the bread and wine, for us Christians to eat and to drink, instituted by Christ Himself."]},
 lines:["the true body and blood of our Lord Jesus Christ","for us Christians to eat and to drink","instituted by Christ Himself"],
 readings:[
  {ref:"John 13:12–15",sum:"After washing his disciples' feet, Jesus sits back down and asks if they understand. You call me Teacher and Lord, he says, and you're right. If I washed your feet, you should wash each other's feet. I've given you an example.",gloss:[]},
  {ref:"John 13:34–35",sum:"Jesus gives his friends a new commandment: love one another, the same way he has loved them. That love is how everyone will know they are his disciples.",gloss:[]}],
 terms:{
  MAUNDY:{type:"word",clue:"The name for the Thursday of Holy Week, from the Latin word for commandment",why:"It's named for Jesus' new commandment: love one another."},
  SERVANT:{type:"person",clue:"The role Jesus took when he knelt to wash his friends' feet",why:"The greatest one served the others. That's the example he left."},
  FEET:{type:"thing",clue:"What Jesus washed at supper, a job usually done by servants",why:"Dusty feet are about as ordinary as it gets. Love shows up in ordinary things."},
  EXAMPLE:{type:"idea",clue:"What Jesus said he gave his friends by washing their feet",why:"He showed them how to serve. Then he told them to do the same."},
  COMMANDMENT:{type:"idea",clue:"What Jesus gave that night: a new ___, to love one another",why:"It's new because the measure is Jesus' own love for us."}},
 gospel:"COMMANDMENT",quiz:[],
 talk:{q:"What's an ordinary way to serve someone this week?",pick:["do a chore unasked","help a sibling","sit with someone alone","clean up after others","listen","share food"]},
 go:{title:"Do one unseen job for someone this week.",body:"Something nobody will thank you for. Save what you did, or how it felt, to your pocket."},
 stampLine:"You knelt with Jesus at the basin and heard his new commandment.",
 parent:{open:"Jesus, you served your friends. Help us serve each other at this table. Amen.",qs:[
  {ask:"“What's a job in our house that nobody likes to do?”",help:"Listen for",text:"Dishes, trash, the litter box. That's the kind of job Jesus picked."},
  {ask:"“Why do you think Peter didn't want his feet washed?”",help:"If they're not sure",text:"It's hard to let someone serve you. Grace is like that too."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: trade one chore, and do it for each other as a gift."}],
  share:"Tell about a time someone served you in a way you didn't expect."},
 leader:{pray:"“Jesus, you knelt and served your friends. Teach us to love one another. Amen.”",
  open:{say:"Name the least favorite job in your home.",ask:"Who usually ends up doing it?",tip:"Keep it light. It sets up the surprise of a teacher washing feet."},
  read:{say:"Jesus washes his friends' feet, then gives them a new commandment.",ask:"How will people know we follow Jesus?",tip:"Ask a volunteer to read each one, or read them yourself. If your church washes hands on Maundy Thursday, describe it."},
  talk:{say:"Love one another as I have loved you. Luther would ask: what does this mean?",ask:"What's an ordinary way to serve someone this week?",tip:"Some students may not want anyone touching their feet or hands. Never pressure. Watching or talking about it is enough. Follow your congregation's child safety policy. Adults should never wash a student's feet one on one."},
  close:{say:"“Thank you for serving us and feeding us. Send us to serve. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: one unseen job."}}},

{n:3,slug:"the-cross",share:"Why Christians call the day Jesus died “Good Friday.”",key:"friday",place:"The Cross",short:"Good Friday",arch:"Good Friday",icon:"cross",acc:"#5b1f2a",deep:"#40151d",soft:"#f1dcdf",
 question:"Why did Jesus die, and why do we call that Friday good?",
 hook:"It's the hardest day of the church year. Jesus was arrested, beaten, and nailed to a cross. He died. Christians call it Good Friday. Today you'll find out why the worst day became the best news.",
 article:["On Friday, the Roman governor Pontius Pilate sentenced Jesus to death on a cross. Crosses were how Rome executed people it wanted to shame. Most of Jesus' friends ran away. A few women stayed until the end.",
  "For centuries, many Christians blamed Jewish people for Jesus' death. That is wrong, and it has led to terrible harm. The ELCA rejects it. Jesus was Jewish, and so were his friends. The creed names the Roman governor. And Christians confess that Jesus died for the sins of all of us.",
  "Why did he die? The Bible uses many pictures. In The Freedom of a Christian, Luther pictured it like a wedding, a happy exchange: Jesus takes our sin and death, and gives us his goodness and life. Christians hear Jesus in Isaiah's words about a suffering servant: by his bruises we are healed.",
  "Luther also said God is found in the places we least expect: in weakness, suffering, and a cross. So when you're hurting, you aren't far from God. Jesus died for us, and he stays with us in the hard places. That's why Christians call this day good."],
 creed:{name:"The Second Article, from Luther's Small Catechism",lines:["I believe in Jesus Christ, God's only Son, our Lord.","What does this mean? I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord, who has redeemed me, a lost and condemned creature, purchased and won me from all sins, from death, and from the power of the devil, not with gold or silver, but with His holy, precious blood and with His innocent suffering and death, in order that I may be His own, and live under Him in His kingdom, and serve Him in everlasting righteousness, innocence, and blessedness, even as He is risen from the dead, lives and reigns to all eternity. This is most certainly true."]},
 lines:["is my Lord, who has redeemed me","not with gold or silver","with His innocent suffering and death","in order that I may be His own"],
 readings:[
  {ref:"Mark 15:33–39",sum:"Darkness covers the land at noon. Jesus cries out, “My God, my God, why have you forsaken me?” and dies. The curtain in the temple tears in two. A Roman soldier who watched says, “Truly this man was God's Son!”",gloss:[]},
  {ref:"Isaiah 53:4–5",sum:"The prophet describes a servant who carries our pain and our sorrows. He was wounded for what we did wrong. His punishment brought us peace, and by his bruises we are healed.",gloss:[]}],
 terms:{
  CROSS:{type:"thing",clue:"The wooden beam where Jesus died, now the main sign of Christian faith",why:"A sign of shame became a sign of love. Lutherans wear it, sing it, and trace it at Baptism."},
  PILATE:{type:"person",clue:"The Roman governor who sentenced Jesus to death, named in the creed",why:"Naming him says this really happened, at a real time and place."},
  EXCHANGE:{type:"idea",clue:"Luther's picture of the cross: Jesus takes our sin and gives us his goodness, a happy ___",why:"He takes what is ours and gives us what is his. That's grace."},
  FORSAKEN:{type:"word",clue:"The word Jesus cried out from the cross: “Why have you ___ me?”",why:"Jesus prayed a psalm of someone who felt abandoned. He knows what that feels like."},
  REDEEMED:{type:"word",clue:"Luther's word for what Jesus did for us: bought back and set free",why:"Not with money, Luther said, but with his own life."}},
 gospel:"REDEEMED",quiz:[],
 talk:{q:"Why do you think Christians call it Good Friday?",pick:["because of what it gives us","because God stayed close","because of Easter","because of forgiveness","because love won","I'm still wondering"]},
 go:{title:"Look for crosses this week.",body:"On buildings, on necklaces, in your church. Each one is a reminder that God is close when things are hard. Save where you saw one to your pocket."},
 stampLine:"You stood at the cross and heard why the worst day is called good.",
 parent:{open:"Jesus, you died for us. Stay close to us tonight. Amen.",qs:[
  {ask:"“What's the hardest part of the Good Friday story for you?”",help:"Listen for",text:"The pain, the friends running away, the cry to God. Don't rush to fix it."},
  {ask:"“Why do you think Jesus' friends ran away?”",help:"If they're not sure",text:"Fear. Most people would. Jesus forgave them anyway."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: when something is hard, remember God is right there in it."}],
  share:"Tell about a hard time when you found out God was close."},
 leader:{pray:"“Jesus, you gave your life for us. Help us stand near your cross today. Amen.”",
  open:{say:"Hold up a cross, or point to one in the room.",ask:"Where have you seen this shape before?",tip:"Necklaces, steeples, road signs. It's everywhere, and it started as a way to execute people."},
  read:{say:"Mark tells how Jesus died. Isaiah tells what it means for us.",ask:"What did the Roman soldier say?",tip:"Read slowly. Keep descriptions simple and avoid graphic detail, especially for younger students. If students ask about the torn curtain, don't say it means God was done with the Jewish people."},
  talk:{say:"Luther called the cross a happy exchange. Luther would ask: what does this mean?",ask:"Why do we call it Good Friday?",tip:"Say it plainly: Jewish people are not to blame for Jesus' death. The ELCA rejects that teaching, and it caused real harm. Students may learn that Luther wrote cruel things about Jewish people. The ELCA has rejected those writings. If it comes up, say so plainly. If a student has lost someone recently, this stop can stir that up. Offer to talk afterward."},
  close:{say:"Sit in a moment of silence. Then: “Jesus, by your cross you set us free. Thank you. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: look for crosses."}}},

{n:4,slug:"waiting-in-the-dark",share:"The quiet day between the cross and Easter, and what it says about grief.",key:"saturday",place:"Waiting in the Dark",short:"Holy Saturday",arch:"Holy Saturday",icon:"moon",acc:"#44505c",deep:"#2f3841",soft:"#e2e6ea",
 question:"What happened on the Saturday between the cross and Easter?",
 hook:"Jesus' body was laid in a tomb, and a stone was rolled across the door. His friends went home and waited. They didn't know Easter was coming. Today you'll sit in that quiet day, and find out why the church doesn't skip it.",
 article:["After Jesus died, a man named Joseph of Arimathea asked Pilate for his body. He wrapped it in cloth and laid it in a tomb cut out of rock. The women who had followed Jesus watched where he was laid. Then they rested on the Sabbath.",
  "The creed says Jesus “descended to the dead.” Christians explain this in different ways. Many say it means Jesus really died, the way people die. It also means there is no place, not even death, where God can't reach.",
  "Holy Saturday is a day for grief. If you have lost someone, you know what the disciples felt: sad, confused, and waiting. It's okay to feel that. God doesn't rush us through it.",
  "Late on Saturday night, many churches hold the Easter Vigil. It starts in the dark. A new fire is lit, and a tall candle is carried in. People tell the great stories of God's rescue, and some are baptized. Then the lights come on, and it's Easter."],
 creed:{name:"The Apostles' Creed, and Luther's Evening Blessing",lines:["He was crucified, died, and was buried; he descended to the dead.","I thank Thee, my Heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast graciously kept me this day, and I pray Thee to forgive me all my sins, where I have done wrong, and graciously keep me this night. For into Thy hands I commend myself, my body and soul, and all things. Let Thy holy angel be with me, that the Wicked Foe may have no power over me. Amen."]},
 lines:["he descended to the dead","graciously keep me this night","into Thy hands I commend myself"],
 readings:[
  {ref:"Luke 23:50–56",sum:"Joseph of Arimathea, a good man who had not agreed with the council's plan, asks Pilate for Jesus' body. He wraps it and lays it in a new tomb. The women see where Jesus is laid, prepare spices, and rest on the Sabbath.",gloss:["Sabbath","council"]},
  {ref:"Psalm 130:5–6",sum:"The psalm writer says, I wait for the Lord with my whole self, and I hope in God's word. I wait for the Lord more than night guards wait for the morning.",gloss:[]}],
 terms:{
  TOMB:{type:"place",clue:"The room cut into rock where Jesus' body was laid",why:"It was sealed with a stone. On Sunday it wasn't."},
  JOSEPH:{type:"person",clue:"The man from Arimathea who asked Pilate for Jesus' body",why:"When the others hid, he showed up and did what love needed."},
  GRIEF:{type:"idea",clue:"The deep sadness that comes after a loss",why:"Jesus' friends grieved too. God is close to people who are sad."},
  VIGIL:{type:"event",clue:"The service on Easter eve that begins in darkness with a new fire",why:"A vigil means staying awake and watching. The light comes."},
  MORNING:{type:"idea",clue:"What the psalm writer waits for, more than night guards do",why:"Waiting in the dark is real. So is the morning."}},
 gospel:"MORNING",quiz:[],
 talk:{q:"What helps you when you're waiting for something hard to be over?",pick:["friends","music","prayer","being outside","talking to someone","sleep","I'm not sure"]},
 go:{title:"Spend five quiet minutes this week with no screen.",body:"Just sit, breathe, and wait. You can pray, or just be. Save one thought from the quiet to your pocket."},
 stampLine:"You waited with Jesus' friends in the dark, and watched for the morning.",
 parent:{open:"God, you are with us in the dark and in the light. Amen.",qs:[
  {ask:"“Who do you miss who has died, or a pet you still think about?”",help:"Listen for",text:"Let them talk. You don't need to explain anything. Share yours if they want. If your child ever talks about wanting to die, take it seriously. Call or text 988, and tell a pastor, leader, or other trusted adult."},
  {ask:"“What do you think Jesus' friends felt on Saturday?”",help:"If they're not sure",text:"Sad, scared, confused. They didn't know Easter was coming."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: light a candle at dinner for someone you miss, and say their name."}],
  share:"Tell about someone you miss, and something you remember about them."},
 leader:{pray:"“God, you are with us in the dark. Hold everyone here who is grieving. Amen.”",
  open:{say:"Think about the longest wait of your life.",ask:"What made it feel so long?",tip:"Waiting rooms, a phone call, test results. Keep it general."},
  read:{say:"Jesus is laid in a tomb, and his friends wait.",ask:"What did the women do on the Sabbath?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"The creed says Jesus descended to the dead. There's nowhere God can't reach. Luther would ask: what does this mean?",ask:"What helps you when you're waiting for something hard to be over?",tip:"Some students are grieving. Let them pass. If a student seems stuck in deep sadness or talks about wanting to die, stay with them, tell their parents and a pastor, leader, or other trusted adult right away, and call or text 988 together. If they are in danger right now, call 911. Follow your congregation's child safety policy."},
  close:{say:"Pray Luther's evening blessing together, slowly.",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: five quiet minutes."}},help:true},

{n:5,slug:"christ-is-risen",share:"The empty tomb, the first witnesses, and why Easter is the biggest day of the year.",key:"easter",place:"Christ Is Risen",short:"Easter",arch:"Easter Day",icon:"sunrise",acc:"#8a6a1c",deep:"#664e12",soft:"#faf3e2",
 question:"What happened on Easter morning, and why does it change everything?",
 hook:"Early Sunday morning, three women walked to the tomb with spices, wondering who would move the heavy stone. When they got there, it was already rolled away. Today you'll hear the news they heard, and the words Christians have shouted every Easter since.",
 article:["The women found the stone rolled back and a young man in white sitting inside. He told them not to be afraid. Jesus had been raised. He wasn't there. Go and tell the others.",
  "Christians believe Jesus really rose from the dead, body and all. It's more than a nice idea about spring. Paul wrote that if Christ has not been raised, our faith is empty. But Christ has been raised, the first of many.",
  "That means death doesn't get the last word. Sin doesn't get the last word. God does, and God's word is life.",
  "In many churches, the word Alleluia is not said or sung during Lent. On Easter it comes back loud. And people greet each other: “Christ is risen!” The answer is: “He is risen indeed! Alleluia!” Some churches say “Christ is risen indeed!”"],
 creed:{name:"The Apostles' Creed, and Luther's explanation",lines:["On the third day he rose again.","…in order that I may be His own, and live under Him in His kingdom, and serve Him in everlasting righteousness, innocence, and blessedness, even as He is risen from the dead, lives and reigns to all eternity. This is most certainly true."]},
 lines:["On the third day he rose again","that I may be His own","even as He is risen from the dead","lives and reigns to all eternity"],
 readings:[
  {ref:"Mark 16:1–8",sum:"Early on the first day of the week, three women bring spices to the tomb. The stone is already rolled back. A young man in white tells them Jesus has been raised and is not there. They run out, shaking and amazed, and at first they say nothing to anyone, because they are afraid.",gloss:[]},
  {ref:"1 Corinthians 15:20",sum:"Paul says Christ really has been raised from the dead, the first of the harvest. More will follow.",gloss:[]}],
 terms:{
  EASTER:{type:"season",clue:"The day, and the fifty-day season, that celebrates Jesus rising from the dead",why:"It's the biggest festival of the church year. One day isn't enough."},
  STONE:{type:"thing",clue:"What the women worried about moving, and found already rolled away",why:"The thing they feared was already taken care of."},
  RESURRECTION:{type:"event",clue:"Jesus rising from the dead, body and all",why:"The whole Christian faith stands on it."},
  ALLELUIA:{type:"word",clue:"A Hebrew word meaning “praise the Lord,” put away in Lent and shouted at Easter",why:"Saving it makes it sound even better when it comes back."},
  RISEN:{type:"word",clue:"The Easter greeting: “Christ is ___!” “He is ___ indeed!”",why:"Say it like you mean it. Death doesn't win."}},
 gospel:"RISEN",quiz:[],
 talk:{q:"What would you want to tell someone about Easter in one sentence?",pick:["death doesn't win","God keeps promises","Jesus is alive","there's always hope","love is stronger","I'm still thinking"]},
 go:{title:"Say the Easter greeting to someone this week.",body:"“Christ is risen!” See if they know the answer. Save how they answered to your pocket."},
 stampLine:"You found the stone rolled away and heard the news: Christ is risen!",
 parent:{open:"Risen Jesus, fill our home with Easter joy. Alleluia! Amen.",qs:[
  {ask:"“What's your favorite Easter tradition, at church or at home?”",help:"Listen for",text:"Egg hunts, sunrise services, lilies, food. Ask which ones point to Jesus."},
  {ask:"“Is it hard to believe someone rose from the dead?”",help:"If they say “yes”",text:"The first disciples thought so too. Doubts are welcome. Keep talking about it."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: greet each other with “Christ is risen!” all week."}],
  share:"Tell about an Easter morning you remember."},
 leader:{pray:"“Christ is risen! He is risen indeed! Alleluia! Thank you, Jesus. Amen.”",
  open:{say:"Practice the Easter greeting: “Christ is risen!” “He is risen indeed! Alleluia!”",ask:"How loud can we say it?",tip:"Do it twice. The second time is always louder."},
  read:{say:"Three women go to the tomb and find it empty.",ask:"What did the young man tell them?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Christ has been raised, the first of many. Luther would ask: what does this mean?",ask:"What would you tell someone about Easter in one sentence?",tip:"Some students will doubt. That's honest. The first witnesses were shaking and afraid too."},
  close:{say:"End with the greeting one more time, as loud as you like.",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: say the Easter greeting to someone."}}},

{n:6,slug:"alive-in-us",share:"The fifty days of Easter, Thomas's doubts, and hope for people who have died.",key:"fifty",place:"Alive in Us",short:"Fifty days",arch:"The Great Fifty Days",icon:"sprout",acc:"#2a6f97",deep:"#1c4f6d",soft:"#dbeaf3",
 question:"What does Easter mean for us, for people who doubt, and for people who have died?",
 hook:"Easter isn't over when the candy's gone. The church celebrates for fifty days. Jesus showed up to his friends again and again, including one who didn't believe any of it. Today you'll find out what Easter means for you, and for everyone you love.",
 article:["Easter is a season of fifty days, from Easter Sunday to the Day of Pentecost. During those weeks the risen Jesus appeared to his friends, ate with them, and taught them. On the fortieth day of Easter, the church remembers his Ascension.",
  "Thomas missed the first time Jesus appeared. He said he wouldn't believe until he saw the wounds for himself. A week later Jesus came again, and this time he spoke right to Thomas. He showed Thomas his wounds and said, “Do not doubt but believe.” Thomas said, “My Lord and my God!” Jesus didn't turn him away. He showed up.",
  "Easter is also hope for people who have died. Paul wrote that we grieve, but not like people who have no hope. The creed says we believe in the resurrection of the body. Christians trust that God will raise the dead, the way God raised Jesus.",
  "Because Jesus is alive, Easter keeps happening in us. Luther said Baptism means we die and rise with Jesus every day. God forgives us and raises us up, and then we get to forgive others and help them up too."],
 creed:{name:"The Apostles' Creed and the Nicene Creed",lines:["…the resurrection of the body, and the life everlasting. Amen.","We look for the resurrection of the dead, and the life of the world to come. Amen."]},
 lines:["the resurrection of the body","and the life everlasting","the life of the world to come"],
 readings:[
  {ref:"John 20:24–29",sum:"Thomas wasn't there when the risen Jesus came, and he refuses to believe it. A week later Jesus comes back and invites Thomas to see his wounds. Thomas says, “My Lord and my God!” Jesus blesses everyone who believes without seeing.",gloss:[]},
  {ref:"1 Thessalonians 4:13–14",sum:"Paul tells the church he doesn't want them to grieve like people without hope. Since Jesus died and rose again, God will bring with him the people who have died.",gloss:[]}],
 terms:{
  THOMAS:{type:"person",clue:"The disciple who wouldn't believe until he saw Jesus' wounds",why:"Jesus came back for the doubter. There's room for questions in faith."},
  ASCENSION:{type:"event",clue:"Jesus returning to the Father, forty days after Easter",why:"Jesus isn't gone. He's with God, and with us, everywhere at once."},
  DOUBT:{type:"idea",clue:"Not being sure. Thomas had it, and Jesus met him there.",why:"Faith and doubt often live side by side. Jesus keeps showing up."},
  HOPE:{type:"idea",clue:"What Paul says Christians still have when someone dies",why:"We still grieve. But grief isn't the end of the story."},
  ALIVE:{type:"idea",clue:"What Jesus is, and what Easter makes us too",why:"Easter keeps happening every time we forgive and start over."}},
 gospel:"ALIVE",quiz:[],
 talk:{q:"What's one question about Easter you'd ask Jesus, like Thomas did?",pick:["how did it happen","what's heaven like","will I see people again","why me","what do I do now","I don't have one yet"]},
 go:{title:"Do one resurrection thing this week.",body:"Forgive someone, start something over, or help someone up. Save what you did to your pocket."},
 stampLine:"You found out Jesus shows up for doubters, and Easter brings hope to people who grieve.",
 parent:{open:"Risen Jesus, thank you for hope that lasts. Amen.",qs:[
  {ask:"“Do you ever have questions or doubts about faith?”",help:"Listen for",text:"Thank them for being honest. Thomas shows that good questions have a place in faith."},
  {ask:"“What do you think happens when people die?”",help:"If it's tender",text:"You don't need every answer. Christians trust God will raise the dead, like Jesus. Say what you hope."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: say the name of someone who has died, and thank God for them."}],
  share:"Tell about someone who has died, and what you hope for them."},
 leader:{pray:"“Risen Jesus, you come back for doubters and bring hope to the grieving. Come to us today. Amen.”",
  open:{say:"Name something you didn't believe until you saw it.",ask:"What finally convinced you?",tip:"Magic tricks, a friend's story, a sports comeback. It sets up Thomas."},
  read:{say:"Thomas doubts, and Paul writes about hope for people who have died.",ask:"What did Thomas say when he saw Jesus?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Because Jesus lives, death isn't the end. Luther would ask: what does this mean?",ask:"What question would you ask Jesus?",tip:"Death questions come up here. Answer simply and honestly, and it's okay to say “I don't know, but I trust God.” If a student is grieving hard, tell their parents and a pastor, leader, or other trusted adult. Students may ask about a pet, a relative who didn't believe, or someone who died by suicide. Say plainly: God's love is bigger than we know, and we can trust that person to God. Share 988 if anyone seems at risk."},
  close:{say:"“Christ is risen!” “He is risen indeed! Alleluia!”",ask:"Before we go: what line will you keep?",tip:"Congratulate the group on finishing the book. Each learner can print a certificate."}}}
];

MEMORY.risen={1:"Mark 11:9",2:"John 13:34",3:"Isaiah 53:5",4:"Psalm 130:5",5:"Mark 16:6",6:"John 20:29"};

Object.assign(LOOK,{
 "Mark 11:7–10":{q:"In verse 9, what did the people shout?",o:["Crucify him!","Hosanna!","Hallelujah!","Long live Caesar!"],a:1},
 "Zechariah 9:9":{q:"The king comes humble and riding on a…",o:["horse","chariot","donkey","camel"],a:2},
 "John 13:12–15":{q:"In verse 15, what does Jesus say he has given them?",o:["a new robe","an example","a warning","a secret"],a:1},
 "John 13:34–35":{q:"How will everyone know you are Jesus' disciples?",o:["if you pray often","if you have love for one another","if you give money","if you win arguments"],a:1},
 "Mark 15:33–39":{q:"In verse 38, what was torn in two?",o:["Jesus' robe","the curtain of the temple","the sky","the tomb"],a:1},
 "Isaiah 53:4–5":{q:"In verse 5, by his bruises we are…",o:["forgiven","saved","healed","free"],a:2},
 "Luke 23:50–56":{q:"In verse 56, what did the women do on the sabbath?",o:["went to the tomb","rested according to the commandment","prayed in the temple","left the city"],a:1},
 "Psalm 130:5–6":{q:"My soul waits for the Lord more than those who watch for the…",o:["harvest","rain","morning","king"],a:2},
 "Mark 16:1–8":{q:"In verse 6, what does the young man say about Jesus?",o:["He has been raised; he is not here","He is sleeping","He went to Jerusalem","He was taken away"],a:0},
 "1 Corinthians 15:20":{q:"Christ has been raised, the first ___ of those who have died.",o:["born","fruits","light","stone"],a:1},
 "John 20:24–29":{q:"In verse 28, what does Thomas say?",o:["Peace be with you","I still doubt","My Lord and my God!","Show me more"],a:2},
 "1 Thessalonians 4:13–14":{q:"Paul says you do not grieve as others do who have no…",o:["family","hope","faith","time"],a:1}
});

/* ================================================================
   THE BIG STORY · content (the Bible as one story)
   Six stops from creation to new creation, with Christ at the center,
   and how Lutherans read the Bible. Luther's words use the same 1921
   public domain translation as the rest of the site. Scripture is
   retold in our own words with a link to the NRSV.
   CONTENT NOTES: every "why" line, prayer, and guide, and especially
   Stop 1 (Genesis and science), Stop 3 (Israel and the Jewish people
   today), and Stop 5 (how Lutherans read the Bible).
   ================================================================ */
ICON.globe="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18";
ICON.stars="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5zM18 14l.8 1.7 1.7.8-1.7.8L18 19l-.8-1.7-1.7-.8 1.7-.8zM6 15l.6 1.3 1.3.6-1.3.6L6 19l-.6-1.3-1.3-.6 1.3-.6z";
ICON.path="M4 20c4 0 4-6 8-6s4-6 8-6M18 5l2 3-3 1";
ICON.harp="M6 20V4c6 2 10 8 12 16zM9 8v10M12 11v8M15 15v4";
ICON.manger="M4 10h16l-2 8H6zM8 10l-2-5M16 10l2-5M9 14h6";
ICON.newcity="M4 20V10l4-3 4 3v10M12 20V6l4-3 4 3v14M3 20h18";

var BSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

var STORY=[
{n:1,slug:"in-the-beginning",share:"How the Bible's story starts: a good world, a broken trust, and a God who comes looking.",key:"beginning",place:"In the Beginning",short:"Beginning",arch:"Creation and the Fall",icon:"globe",acc:"#3e6b3f",deep:"#274a28",soft:"#dceedc",
 question:"How does the Bible's big story begin, and what went wrong?",
 hook:"The Bible isn't one book. It's a library of 66 books, written over more than a thousand years. But it tells one big story. Today you'll start at the beginning: a good world, a broken trust, and a question God asks that's still being asked.",
 article:["The Bible has two main parts. The Old Testament was written mostly in Hebrew, long before Jesus. The New Testament was written in Greek, after Jesus. Together they tell one story: God making the world, and God working to set it right.",
  "Genesis starts with God making everything and calling it very good. People are made in God's image, to care for the world and for each other. Many Lutherans read these chapters as true about who made the world and why, without reading them as a science book.",
  "Then trust breaks. In the garden, the first people listen to the snake instead of God. They hide. Christians call this the Fall, and sin has been part of every human life since.",
  "But the story doesn't end there. God comes walking in the garden and calls out, “Where are you?” Even after they turn away, God makes clothes for them. From the first pages, God keeps coming to find people."],
 creed:{name:"The First Article, from Luther's Small Catechism",lines:[APOSTLES[0],"What does this mean? I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them; in addition thereto, clothing and shoes, meat and drink, house and homestead, wife and children, fields, cattle, and all my goods; that He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me; for all which I owe it to Him to thank, praise, serve, and obey Him. This is most certainly true."]},
 lines:["God has made me and all creatures","out of pure, fatherly, divine goodness and mercy","without any merit or worthiness in me"],
 readings:[
  {ref:"Genesis 3:8–9",sum:"After eating the fruit, the man and woman hear God walking in the garden at the time of the evening breeze. They hide among the trees. God calls to the man, “Where are you?”",gloss:[]},
  {ref:"Genesis 3:21",sum:"Before sending them out of the garden, God makes clothes out of skins for the man and the woman and dresses them.",gloss:[]}],
 terms:{
  BIBLE:{type:"thing",clue:"A library of 66 books that tells one big story",why:"Bible comes from a Greek word for books. It's a whole shelf in one cover."},
  TESTAMENT:{type:"word",clue:"One of the Bible's two main parts, Old and New",why:"It means covenant or promise. Both parts are about God keeping promises."},
  GENESIS:{type:"thing",clue:"The first book of the Bible. Its name means beginning.",why:"It starts with a good world and a God who won't give up on people."},
  FALL:{type:"event",clue:"The name Christians give to the first people turning away from God",why:"It explains why the world is good and broken at the same time."},
  WHERE:{type:"word",clue:"The first word of God's question in the garden: “___ are you?”",why:"God comes looking for people who hide. God still does."}},
 gospel:"WHERE",quiz:[],
 talk:{q:"Why do you think God came looking instead of waiting for them?",pick:["God missed them","God loves them","they were scared","God wanted to fix it","to give them a chance","I'm not sure"]},
 go:{title:"Find the table of contents in your Bible.",body:"Count how many books are in the Old Testament and the New Testament. If your Bible has a section called the Apocrypha, count it separately. Save the numbers to your pocket."},
 stampLine:"You started the big story: a good world, a broken trust, and a God who comes looking.",
 parent:{open:"Creator God, thank you for making us and for finding us. Amen.",qs:[
  {ask:"“Have you ever hidden after doing something wrong?”",help:"Listen for",text:"Everyone has. Share a small one of your own. Laughter helps."},
  {ask:"“What do you think God's question ‘Where are you?’ means?”",help:"If they're not sure",text:"God knew where they were. It was an invitation to come out and talk."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: in our family, when someone hides, we go looking kindly."}],
  share:"Tell about a time someone came looking for you when you needed it."},
 leader:{pray:"“Creator God, you made everything good, and you come looking for us. Open our Bibles and our hearts. Amen.”",
  open:{say:"Hold up a Bible.",ask:"Is this one book or many?",tip:"Let them guess, then open the table of contents together."},
  read:{say:"After the first people turn away, God comes walking in the garden.",ask:"What question does God ask?",tip:"Nobody has to read aloud. Ask a volunteer, or read each one yourself."},
  talk:{say:"From the first pages, God keeps coming to find people. Luther would ask: what does this mean?",ask:"Why did God come looking?",tip:"If science questions come up, welcome them. Genesis tells who and why. Science explores how. Many Lutherans hold both."},
  close:{say:"“Thank you for finding us when we hide. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: count the books."}}},

{n:2,slug:"a-promise",share:"God's promise to Abraham and Sarah, and why it's for the whole world.",key:"promise",place:"A Promise to Abraham",short:"Promise",arch:"The Promise",icon:"stars",acc:"#2e4c74",deep:"#1c3252",soft:"#dce4f0",
 question:"What did God promise Abraham and Sarah, and who was it for?",
 hook:"An old couple with no children gets a call from God. Pack up, God says. I'll give you a new land, a family bigger than you can count, and through you I'll bless the whole world. Today you'll find out what happened when they trusted that promise.",
 article:["God called Abram and Sarai, later named Abraham and Sarah, to leave their home. God promised them land, a huge family, and something bigger: through them, all the families of the earth would be blessed.",
  "They were old, and they had no children. One night God told Abraham to look up and count the stars. That's how big your family will be. Abraham believed God, and God counted his trust as righteousness.",
  "Paul pointed back to this moment. In Romans 4, Paul says Abraham was made right with God by trusting God's promise, not by anything he did to earn it. Lutherans call this justification by faith. It's the heart of the Reformation.",
  "The promise got passed down through Isaac, Jacob, and Jacob's twelve sons, who became the tribes of Israel. Christians see the promise to bless every family coming true in Jesus."],
 creed:{name:"The Third Article, from Luther's Small Catechism",lines:["I believe in the Holy Spirit.","What does this mean? I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith."]},
 lines:["I cannot by my own reason or strength believe","the Holy Ghost has called me by the Gospel","kept me in the true faith"],
 readings:[
  {ref:"Genesis 12:1–3",sum:"God tells Abram to leave his country and his family and go to a land God will show him. God promises to make him a great nation and bless him, so that all the families of the earth will be blessed through him.",gloss:[]},
  {ref:"Genesis 15:5–6",sum:"God takes Abram outside and tells him to count the stars, if he can. So shall your family be. Abram believes the Lord, and the Lord counts it to him as righteousness.",gloss:[]}],
 terms:{
  ABRAHAM:{type:"person",clue:"The man God called to leave home, and promised a family as many as the stars",why:"Jews, Christians, and Muslims all look back to him."},
  SARAH:{type:"person",clue:"Abraham's wife, who laughed when God said she'd have a baby in old age",why:"She laughed, and God kept the promise anyway. Their son Isaac's name means “he laughs.”"},
  STARS:{type:"thing",clue:"What God told Abram to count, to show how big his family would be",why:"Too many to count. God's promises are like that."},
  BLESSING:{type:"idea",clue:"What God promised would come to all the families of the earth through Abraham",why:"The promise was never only for one family. It was for everyone."},
  FAITH:{type:"idea",clue:"Trusting God's promise. Abraham's was counted as righteousness.",why:"Luther said even faith is a gift. The Holy Spirit calls us to it."}},
 gospel:"FAITH",quiz:[],
 talk:{q:"What makes it hard to trust a promise?",pick:["it takes a long time","it seems impossible","people broke promises before","I can't see it yet","I'm not sure it's for me","nothing, I trust easily"]},
 go:{title:"Go outside one night this week and look at the stars.",body:"Bring a grown-up along, and try to count them. Remember the promise. Save how many you counted, or how it felt, to your pocket."},
 stampLine:"You heard God's promise to Abraham and Sarah: a blessing for every family on earth.",
 parent:{open:"Faithful God, thank you for keeping your promises. Amen.",qs:[
  {ask:"“What's a promise you've waited a long time for?”",help:"Listen for",text:"A trip, a pet, a visit. Talk about what waiting feels like."},
  {ask:"“Why do you think Sarah laughed?”",help:"If they're not sure",text:"It sounded impossible. God didn't get angry. God kept the promise."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: name one of God's promises and put it on the fridge."}],
  share:"Tell about a time God kept a promise to you, or a time you're still waiting."},
 leader:{pray:"“God of Abraham and Sarah, you keep your promises. Help us trust you. Amen.”",
  open:{say:"Name the biggest number you can think of.",ask:"Could you count that high?",tip:"It sets up the stars."},
  read:{say:"God calls Abram, then shows him the stars.",ask:"Who does God say will be blessed through Abram?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Abraham trusted God's promise, and God counted it as righteousness. Luther would ask: what does this mean?",ask:"What makes it hard to trust a promise?",tip:"This is justification by faith in its oldest form. Say it simply: God makes us right, and we trust it."},
  close:{say:"“Thank you for a promise big enough for the whole world. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: look at the stars."}}},

{n:3,slug:"rescued-and-led",share:"Slavery in Egypt, a road through the sea, and a God who chose people out of love.",key:"rescued",place:"Rescued and Led",short:"Rescued",arch:"The Exodus",icon:"path",acc:"#8a4f14",deep:"#5c3410",soft:"#f5dfc0",
 question:"How did God rescue Israel, and why did God choose them?",
 hook:"Abraham's family ended up as slaves in Egypt, forced to build for Pharaoh. They cried out, and God heard. Today you'll follow them through the sea and into the wilderness, and find out why God chose them in the first place.",
 article:["Years after Abraham, his family moved to Egypt during a famine. Later a new Pharaoh made them slaves. God called Moses to lead them out. After ten plagues, Pharaoh let them go, then chased them to the sea.",
  "God opened a path through the water, and the people walked through on dry ground. Jewish families still remember this every year at Passover. Christians see Baptism in it too: passing through water into freedom.",
  "In the wilderness, God fed them with manna and gave them the commandments at Mount Sinai. The commandments were a gift for free people, to help them live well with God and each other.",
  "Moses told them God didn't choose them because they were big or strong. God chose them out of love, and because God keeps promises. Paul wrote that the Jewish people are still God's people, and God does not take back that promise. Through Jesus, Christians who are not Jewish are grafted into that same family tree."],
 creed:{name:"The First Commandment, from Luther's Small Catechism",lines:["You shall have no other gods.","What does this mean? We should fear, love, and trust in God above all things."]},
 lines:["You shall have no other gods","fear, love, and trust in God above all things"],
 readings:[
  {ref:"Exodus 14:21–22",sum:"Moses stretches out his hand over the sea. All night the Lord drives the water back with a strong east wind. The Israelites walk into the sea on dry ground, with the water like a wall on both sides.",gloss:[]},
  {ref:"Deuteronomy 7:7–8",sum:"Moses tells the people God didn't choose them because they were many. They were the fewest of all peoples. God chose them because God loved them and kept the promise made to their ancestors.",gloss:[]}],
 terms:{
  MOSES:{type:"person",clue:"The leader God called to bring Israel out of slavery in Egypt",why:"He argued with God at first. God used him anyway."},
  PHARAOH:{type:"person",clue:"The title of Egypt's king, who kept Israel in slavery",why:"Power that crushes people is never the last word in the Bible."},
  PASSOVER:{type:"event",clue:"The spring festival when Jewish families share a meal called the Seder and remember God freeing them from Egypt",why:"Matthew, Mark, and Luke say Jesus shared a Passover meal the night before he died."},
  MANNA:{type:"thing",clue:"The bread-like food God gave Israel every morning in the wilderness",why:"Just enough for each day. Think of it when you pray for daily bread."},
  CHOSEN:{type:"idea",clue:"What Israel is, because God loved them, and not because they were big or strong",why:"Being chosen is about God's love, not about being better."}},
 gospel:"CHOSEN",quiz:[],
 talk:{q:"What's something people need to be rescued from today?",pick:["loneliness","unfair treatment","fear","hunger","addiction","bullying","their own mistakes"]},
 go:{title:"Notice one way you're free this week.",body:"Something you get to do that not everyone can. Thank God for it, and save it to your pocket."},
 stampLine:"You walked through the sea with Israel, and found out God chose them out of love.",
 parent:{open:"God who rescues, thank you for the freedom we have. Amen.",qs:[
  {ask:"“Why do you think the people complained in the wilderness, even after being rescued?”",help:"Listen for",text:"Fear, hunger, missing home. Very human. God fed them anyway."},
  {ask:"“What does it mean that God chose them out of love, not because they were strong?”",help:"If they're not sure",text:"God's love doesn't depend on being the best. That's true for us too."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: help someone who feels stuck or trapped."}],
  share:"Tell about a time you felt rescued, by God or by someone else."},
 leader:{pray:"“God who made a path through the sea, lead us today. Amen.”",
  open:{say:"Think of a time you felt stuck with no way out.",ask:"What finally helped?",tip:"Keep it light. Stuck in traffic counts."},
  read:{say:"God opens the sea, and Moses explains why God chose Israel.",ask:"Why does Moses say God chose them?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"God chose them out of love and made a way through the water. Luther would ask: what does this mean?",ask:"What do people need rescue from today?",tip:"Speak of the Jewish people with respect. Israel is still God's people, and Christians did not replace them. Paul says so in Romans 11:1–2 and 11:29. If Passover comes up, describe it with respect, and don't act out a Seder in class."},
  close:{say:"“Thank you for rescuing your people, and for rescuing us. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: notice one way you're free."}}},

{n:4,slug:"kings-and-prophets",share:"Shepherd kings, bold prophets, exile, and a promise that didn't die.",key:"kings",place:"Kings, Prophets, and Exile",short:"Kings and prophets",arch:"The Kingdom",icon:"harp",acc:"#7a5c14",deep:"#5c4610",soft:"#faf3e2",
 question:"What happened to God's people under their kings, and what did the prophets say?",
 hook:"A shepherd boy becomes king. His family rules for centuries. Some kings are good, many are not. Prophets stand up and tell the truth. Then Jerusalem falls, and many people are carried away. Today you'll find out how God's promise survived all of it.",
 article:["Israel asked for a king. After Saul came David, the shepherd who played the harp and is remembered for writing psalms. God promised David that his family's throne would last forever. David was a great king and also did terrible wrong. When the prophet Nathan told him the truth, David confessed. God forgave him and still kept the promise.",
  "Many kings after David led the people away from God and treated the poor unfairly. God sent prophets like Elijah, Amos, and Isaiah. They spoke up for widows, orphans, and strangers, and called the people back to God.",
  "The kingdom split in two, and Assyria conquered the north. Later the Babylonian army destroyed Jerusalem and the temple. Many people were taken far away. This is called the exile. It felt like the end.",
  "But the prophets also brought hope. “Comfort, O comfort my people,” God said through Isaiah. The people came home, rebuilt, and waited for the promised king from David's family. Christians believe that king is Jesus."],
 creed:{name:"The Second Petition, from Luther's Small Catechism",lines:["Thy kingdom come.","What does this mean? The kingdom of God comes indeed without our prayer, of itself; but we pray in this petition that it may come unto us also.","How is this done? When our heavenly Father gives us His Holy Spirit, so that by His grace we believe His holy Word and lead a godly life here in time and yonder in eternity."]},
 lines:["Thy kingdom come","that it may come unto us also","by His grace we believe His holy Word"],
 readings:[
  {ref:"2 Samuel 7:12–13",sum:"Through the prophet Nathan, God promises David that one of his children will build a house for God's name, and God will make that kingdom last forever.",gloss:[]},
  {ref:"Isaiah 40:1–2",sum:"God tells the prophet to comfort God's people. Speak tenderly to Jerusalem. Tell her the hard time is over and her sins are forgiven.",gloss:[]}],
 terms:{
  DAVID:{type:"person",clue:"The shepherd who became Israel's greatest king and is linked with many psalms",why:"God promised his family a kingdom forever. Jesus is called Son of David."},
  PROPHET:{type:"person",clue:"Someone God sends to speak God's word, often to people in power",why:"Prophets told hard truths and brought real hope."},
  EXILE:{type:"event",clue:"When many of God's people were carried away to Babylon",why:"Even far from home, God didn't leave them."},
  PSALMS:{type:"thing",clue:"The Bible's book of 150 songs and prayers, many of them credited to David",why:"Every feeling is in there, from joy to anger. You can pray them too."},
  COMFORT:{type:"word",clue:"What God told Isaiah to bring God's people: “___, O ___ my people.”",why:"After the worst happened, God's first word was comfort."}},
 gospel:"COMFORT",quiz:[],
 talk:{q:"If a prophet spoke up today, what would they talk about?",pick:["how we treat the poor","caring for creation","honesty","refugees and strangers","loneliness","how we treat each other online"]},
 go:{title:"Read one psalm this week.",body:"Psalm 23, 46, or 139 are good places to start. Save one line to your pocket."},
 stampLine:"You met kings and prophets, went into exile, and heard God say, “Comfort, O comfort my people.”",
 parent:{open:"God of comfort, speak tenderly to us tonight. Amen.",qs:[
  {ask:"“David did great things and terrible things. Can God still use people like that?”",help:"Listen for",text:"Yes. That's grace. It doesn't make the wrong okay, but God doesn't give up on people."},
  {ask:"“Who speaks up for people who get left out?”",help:"If they're stuck",text:"Teachers, friends, leaders. Prophets did it in the Bible. We can too."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: read Psalm 23 together at bedtime."}],
  share:"Tell about a time you felt far from home or far from God, and what brought comfort."},
 leader:{pray:"“God of David and the prophets, speak your word to us, and comfort us. Amen.”",
  open:{say:"Name a leader, real or from a story, who did great things and also made big mistakes.",ask:"How do we remember people like that?",tip:"Keep examples general or fictional. Avoid current politics."},
  read:{say:"God makes a promise to David, and later speaks comfort to people in exile.",ask:"What does God tell the prophet to do?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Kings failed, but God's promise didn't. Luther would ask: what does this mean?",ask:"What would a prophet talk about today?",tip:"Let students name concerns without turning it into a debate. The prophets' focus on the poor and the stranger is a safe guide."},
  close:{say:"“Thy kingdom come. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: read one psalm."}}},

{n:5,slug:"god-with-us",share:"How Jesus sits at the center of the whole Bible, and how Lutherans read it.",key:"center",place:"God With Us",short:"God with us",arch:"The Center",icon:"manger",acc:"#8b3a62",deep:"#6a2a4a",soft:"#f7e4ee",
 question:"Why do Lutherans say Jesus is the center of the whole Bible?",
 hook:"After centuries of waiting, the promised king is born to a poor family in Bethlehem. John calls him the Word of God, living among us. After Easter, Jesus showed his friends how the whole Bible pointed to him. Today you'll learn to read the Bible the way Luther did.",
 article:["The four Gospels, Matthew, Mark, Luke, and John, tell the story of Jesus: his birth, teaching, healing, death, and resurrection. John says the Word of God became human and lived among us.",
  "After Easter, Jesus walked with two friends. Starting with Moses and all the prophets, he explained what the Scriptures said about him. Luther took that seriously. He said the Old Testament is like the manger that holds Christ, and the same is true of the whole Bible. You read it to find him.",
  "Lutherans also read the Bible as Law and Gospel. Law shows what God wants and where we fall short. Gospel tells what God has done for us in Jesus. When you read a passage, you can ask: what does this show me about my need, and what does it show me about God's love? You'll find both Law and Gospel in both testaments.",
  "That's also why Lutherans read the Bible together, with the church, and with questions. You don't have to understand every part. Start with Jesus, and read outward from there."],
 creed:{name:"The Nicene Creed",lines:["For us and for our salvation he came down from heaven, was incarnate of the Holy Spirit and the virgin Mary and became truly human."]},
 lines:["For us and for our salvation","he came down from heaven","and became truly human"],
 readings:[
  {ref:"John 1:14",sum:"John says the Word became flesh and lived among us. We have seen his glory, full of grace and truth.",gloss:[]},
  {ref:"Luke 24:27",sum:"Walking with two disciples after Easter, Jesus starts with Moses and all the prophets and explains to them everything in the Scriptures about himself.",gloss:[]}],
 terms:{
  GOSPELS:{type:"thing",clue:"The four books that tell Jesus' story: Matthew, Mark, Luke, and John",why:"Four writers telling the same story from four sides."},
  WORD:{type:"title",clue:"What John calls Jesus: the ___ that became flesh",why:"God speaks most clearly in a person: Jesus."},
  MANGER:{type:"thing",clue:"Luther's picture of the Scriptures: the ___ that holds Christ",why:"You don't worship the manger. You look for who's lying in it."},
  CENTER:{type:"idea",clue:"Where Lutherans put Jesus when they read the whole Bible",why:"Start with Jesus, and the rest of the story makes more sense."},
  GRACE:{type:"idea",clue:"What John says Jesus was full of, along with truth",why:"Grace is God's love given freely. It's the Bible's best news."}},
 gospel:"GRACE",quiz:[],
 talk:{q:"What helps you understand a hard Bible passage?",pick:["reading it with someone","asking a pastor","looking for Jesus","reading it slowly","a study Bible","praying first"]},
 go:{title:"Read one chapter of a Gospel this week.",body:"Mark 1 is a good start. Look for one thing Jesus says or does that shows God's love. Save it to your pocket."},
 stampLine:"You found the center of the whole story, and learned to read the Bible with Jesus at the middle.",
 parent:{open:"Jesus, Word of God, speak to us as we read. Amen.",qs:[
  {ask:"“What's a part of the Bible that confuses you?”",help:"Listen for",text:"Honest confusion is a good start. You don't have to know the answer. Look it up together or ask someone at church."},
  {ask:"“What does it mean that the Bible holds Jesus like a manger?”",help:"If they're not sure",text:"The Bible matters because it brings us to Jesus."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: read a short Gospel story together each night."}],
  share:"Tell about a Bible verse that has meant a lot to you, and why."},
 leader:{pray:"“Jesus, Word made flesh, open the Scriptures to us the way you did for your friends. Amen.”",
  open:{say:"Show a picture of a manger scene.",ask:"What's the most important thing in the picture?",tip:"It's not the straw. That sets up Luther's image."},
  read:{say:"John calls Jesus the Word. Luke shows Jesus explaining the Scriptures.",ask:"Where did Jesus start explaining?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said the Bible is the manger that holds Christ. Luther would ask: what does this mean?",ask:"What helps you understand a hard passage?",tip:"Model saying “I don't know, let's look.” It shows students that questions belong in Bible reading. Doubts are welcome here too."},
  close:{say:"“Thank you for coming to live among us. Help us find you in your word. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: read one Gospel chapter."}}},

{n:6,slug:"all-things-new",share:"The church sent to the ends of the earth, and how the Bible's story ends.",key:"new",place:"All Things New",short:"All things new",arch:"New Creation",icon:"newcity",acc:"#2a6f97",deep:"#1c4f6d",soft:"#dbeaf3",
 question:"How does the big story end, and where do we fit in it?",
 hook:"The Bible ends where it began, with God making things. But this time it's a new heaven and a new earth, with no more tears. In between is the part we're living in right now. Today you'll find out how the story ends, and your place in it.",
 article:["After Jesus rose, he sent his friends to be his witnesses everywhere, to the ends of the earth. The Holy Spirit came at Pentecost, and the church began. The book of Acts and the letters of Paul and others tell how it spread.",
  "The church's story is still being written. Every baptized person is part of it. That includes you, your congregation, and Christians all over the world.",
  "The last book, Revelation, uses dream-like pictures to show how it ends. God lives with people. God wipes away every tear. Death is gone. And God says, “See, I am making all things new.”",
  "So the big story goes from a good creation, through a broken world, to a new creation, with Jesus at the center. You're living in the middle chapters, and you already know how it ends."],
 creed:{name:"The Apostles' Creed, and Luther's explanation",lines:[APOSTLES[2],"…in which Christian Church He forgives daily and richly all sins to me and all believers, and at the last day will raise up me and all the dead, and will give to me and to all believers in Christ everlasting life. This is most certainly true."]},
 lines:["He forgives daily and richly all sins","will raise up me and all the dead","everlasting life"],
 readings:[
  {ref:"Acts 1:8",sum:"Before he returns to the Father, Jesus tells his friends they'll receive power when the Holy Spirit comes. They'll be his witnesses in Jerusalem, in the nearby lands, and to the ends of the earth.",gloss:[]},
  {ref:"Revelation 21:3–5",sum:"A loud voice says God's home is now with people. God will wipe every tear from their eyes. Death, crying, and pain will be gone. The one on the throne says, “See, I am making all things new.”",gloss:[]}],
 terms:{
  ACTS:{type:"thing",clue:"The book that tells how the church spread after Pentecost",why:"Its full name is the Acts of the Apostles. The Spirit is the main character."},
  WITNESS:{type:"person",clue:"What Jesus said his friends would be, to the ends of the earth",why:"A witness tells what they've seen. You can tell what God has done for you."},
  REVELATION:{type:"thing",clue:"The last book of the Bible, full of dream-like pictures of how the story ends",why:"It's written to give hope, not to scare people."},
  TEARS:{type:"thing",clue:"What God will wipe from every eye in the new creation",why:"God cares about every sad thing. None of it lasts forever."},
  NEW:{type:"idea",clue:"What God says at the end: “See, I am making all things ___.”",why:"God doesn't throw the world away. God makes it new."}},
 gospel:"NEW",quiz:[],
 talk:{q:"What do you hope God makes new?",pick:["my family","my friendships","the earth","people who are sick","my country","my own heart"]},
 go:{title:"Tell one person one thing God has done in your life.",body:"That's what a witness does. It can be small. Save who you told to your pocket."},
 stampLine:"You read the whole big story, from creation to new creation, and found your place in the middle.",
 parent:{open:"God who makes all things new, make us new tonight. Amen.",qs:[
  {ask:"“If our family's story were a chapter in the Bible, what would it be called?”",help:"Listen for",text:"Fun answers are fine. It says: we're part of this story too."},
  {ask:"“What do you think it will be like when God makes all things new?”",help:"If they're not sure",text:"The Bible says no more tears. Ask what they'd want to be gone."},
  {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: each person names one thing they hope God will make new."}],
  share:"Tell about someone who was a witness to you, who told you about God."},
 leader:{pray:"“God of the whole story, from beginning to end, thank you for writing us in. Amen.”",
  open:{say:"Think of a book or show with a great ending.",ask:"Does knowing the ending change how you watch the middle?",tip:"It sets up living in the middle chapters."},
  read:{say:"Jesus sends his friends out, and Revelation shows how it ends.",ask:"What does God say at the end?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"We're living in the middle chapters, and we know the ending. Luther would ask: what does this mean?",ask:"What do you hope God makes new?",tip:"Revelation can scare some students. Keep the focus on its promise: no more tears."},
  close:{say:"“See, I am making all things new. Thank you, God. Amen.”",ask:"Before we go: what line will you keep?",tip:"Congratulate the group on finishing the book. Each learner can print a certificate."}}}
];

MEMORY.story={1:"Genesis 1:31",2:"Genesis 15:6",3:"Deuteronomy 7:8",4:"Isaiah 40:1",5:"John 1:14",6:"Revelation 21:5"};

Object.assign(LOOK,{
 "Genesis 3:8–9":{q:"In verse 9, what does God call to the man?",o:["Come out now!","Where are you?","What have you done?","Who told you?"],a:1},
 "Genesis 3:21":{q:"What did God make for the man and his wife?",o:["a house","garments of skins","a boat","a garden wall"],a:1},
 "Genesis 12:1–3":{q:"In verse 3, who will be blessed in Abram?",o:["his servants","all the families of the earth","the kings of Egypt","only his sons"],a:1},
 "Genesis 15:5–6":{q:"What did God tell Abram to count?",o:["the sand","the sheep","the stars","the days"],a:2},
 "Exodus 14:21–22":{q:"How did the Israelites go into the sea?",o:["in boats","on dry ground","by swimming","on a bridge"],a:1},
 "Deuteronomy 7:7–8":{q:"In verse 8, why did the Lord choose them?",o:["because they were many","because they were strong","because the Lord loved you","because they obeyed first"],a:2},
 "2 Samuel 7:12–13":{q:"How long will God establish the throne of the kingdom?",o:["forty years","until the exile","forever","for one generation"],a:2},
 "Isaiah 40:1–2":{q:"What does God tell the prophet to do for God's people?",o:["scold them","comfort them","count them","leave them"],a:1},
 "John 1:14":{q:"The Word became flesh and lived…",o:["in the temple","among us","in heaven","in Egypt"],a:1},
 "Luke 24:27":{q:"Where did Jesus begin explaining the scriptures about himself?",o:["with David","with Moses and all the prophets","with Isaiah","with Abraham"],a:1},
 "Acts 1:8":{q:"Where will Jesus' followers be his witnesses?",o:["only in Jerusalem","in Rome","to the ends of the earth","in Galilee"],a:2},
 "Revelation 21:3–5":{q:"In verse 5, what does the one on the throne say he is making?",o:["a new temple","all things new","a new law","a new city wall"],a:1}
});

/* ================================================================
   CALLED AND SENT · content
   Six stops through Luther's theology of everyday faith: vocation,
   neighbor love, stewardship, creation care, neighbors of other
   faiths, and death and Christian hope.
   Luther's catechism words use the same 1921 public domain
   translation as Study and Memorize.
   Scripture is retold in our own words with a link to the NRSV.
   CONTENT NOTES: the interfaith stop (Stop 5), the death and hope
   stop (Stop 6), and any class member who has recently lost someone.
   ================================================================ */

ICON.hammer="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z";
ICON.hands="M18 11V8a2 2 0 0 0-4 0v3M14 10V6a2 2 0 0 0-4 0v4M10 10V4a2 2 0 0 0-4 0v10a8 8 0 0 0 16 0v-3a2 2 0 0 0-4 0v3";
ICON.seedling="M12 22V11M12 11c-3-2.5-7-7-3-10 2-2 6-1 3 10zM12 11c3-2.5 7-7 3-10-2-2-6-1-3 10z";
ICON.globe2="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 0c-3 0-5 4.5-5 10s2 10 5 10 5-4.5 5-10-2-10-5-10zM2 12h20";
ICON.dawn="M12 2v3M4.22 6.22l2.12 2.12M1 13h3M4.22 19.78l2.12-2.12M12 21v-3M17.66 17.66l2.12 2.12M21 13h-3M17.66 6.22l2.12-2.12M12 8a5 5 0 1 0 0 10A5 5 0 0 0 12 8zM3 21h18";

var SSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

var SENT=[

{n:1,slug:"holy-calling",share:"Why Luther said every honest job is holy work.",key:"vocation",place:"Holy Calling",short:"Calling",arch:"The Work",icon:"hammer",acc:"#a05c1a",deep:"#6e3c10",soft:"#f5e3cc",
 question:"What does your everyday work have to do with God?",
 hook:"You might think holy work belongs to pastors and missionaries. Luther disagreed. He said the cook in the kitchen and the student at the desk are doing work as holy as anything in a church building, as long as they're doing it for God and neighbor.",
 article:["Christians use the word vocation to talk about everyday work. It means calling. Luther taught that God calls people to be ministers, and also farmers, parents, teachers, nurses, and neighbors. Every honest job is a calling.",
  "Luther taught that every baptized person is a priest. People call this the priesthood of all believers. Every baptized person is a priest, not because they lead worship, but because they stand between God and their neighbor. You carry God's care to the people around you every single day.",
  "God works through ordinary things. The baker who makes your bread is God's hands feeding you. The nurse who sits with the sick is God's hands caring for them. You don't have to be doing something religious to be doing God's work.",
  "What if you don't know your calling yet? That's normal. Luther said the place to start is right where you are, with what's in front of you. The work you do today for the people you can see is your calling right now."],
 creed:{name:"The First Article, from Luther's Small Catechism",lines:["He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me; for all which I owe it to Him to thank, praise, serve, and obey Him. This is most certainly true.","I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them."]},
 lines:["He provides me richly and daily","all this out of pure, fatherly, divine goodness and mercy","without any merit or worthiness in me","I owe it to Him to thank, praise, serve, and obey Him"],
 readings:[
  {ref:"Colossians 3:23–24",sum:"Paul tells workers to do everything with their whole heart, as though they're working for God and not for people. He says the inheritance they'll receive comes from God, and that Christ is the one they're truly serving.",gloss:[]},
  {ref:"1 Peter 2:9",sum:"Peter writes that believers are a chosen people, a royal priesthood, and a holy nation. God called them out of darkness into light so they could tell others how wonderful God is.",gloss:[]}],
 terms:{
  VOCATION:{type:"idea",clue:"A word that means calling, used to describe any honest work done for God and neighbor",why:"Your job, your role at home, your friendship with someone who needs you: all of this is vocation."},
  CALLING:{type:"idea",clue:"What God gives you in church and in every place you live and work",why:"You don't have to wait until you know your life's purpose. Your calling today is the people and tasks right in front of you."},
  PRIESTHOOD:{type:"idea",clue:"Luther said every baptized person has this, meaning you carry God's care to the people around you",why:"It isn't a rank. It's a job every Christian has."},
  NEIGHBOR:{type:"person",clue:"The person right in front of you who needs what you have to give",why:"Luther said vocation isn't about grand plans. It's about the neighbor you can actually see."},
  HOLY:{type:"idea",clue:"Set apart for God, including ordinary work done faithfully for others",why:"Luther taught that work in a kitchen can be as holy as work in a church."}},
 gospel:"CALLING",quiz:[],
 choose:{"scene": "You bus tables on weekends. A church friend says real ministry is being a pastor or going on a mission trip. You're wiping ketchup off a booth.", "opts": [{"t": "Wipe the booth well, and believe it counts", "r": "Luther said the milkmaid and the prince both serve God when they do their work well for their neighbor. The booth is clean. Someone's dinner is better. That's a calling."}, {"t": "Figure you'll serve God later, when there's time", "r": "Later is a long way off. Luther's point was that God doesn't need your good works. Your neighbor does, today, through whatever is in your hands. A rag counts."}, {"t": "Ask your friend what's holy about their job", "r": "Good question. Most people have never been asked. Luther would answer: everything honest, done for the neighbor's good."}], "then": "Luther said God milks the cows through the hands of the milkmaid. Every baptized person has a calling, and most callings look ordinary."},
 talk:{q:"Which of your everyday roles feels most like a calling right now?",pick:["student","sibling","friend","son or daughter","teammate","I'm still figuring it out"]},
 go:{title:"Name someone you served this week without being asked.",body:"At the end of each day, think about who you helped, even in a small way. Write down one person and what you did. Save it to your pocket."},
 stampLine:"You found out that every honest job, done for God and neighbor, is a holy calling.",
 parent:{open:"God who works in and through us, thank you for the work we do together. Amen.",qs:[
  {ask:"\"What do you think I'd say is the most holy thing I do every day?\"",help:"Tell them your real answer",text:"Luther would say anything done for your family, your neighbor, or your community counts, even if it feels ordinary."},
  {ask:"\"Who do you serve in your everyday life, without thinking about it?\"",help:"If they say no one",text:"Walk through a normal day together: holding the door, sharing notes, encouraging a friend. All of it counts."},
  {ask:"\"What does this mean for us this week?\"",help:"Why this question",text:"Maybe: each person names one role they have and prays for the people they serve through it."}],
  share:"Tell about a time you saw ordinary work as something sacred."},
 leader:{pray:"\"God, you call us into church and into the world. Help us see your work in ours. Amen.\"",
  open:{say:"Think about the last five things you did this week, in order.",ask:"Which one on that list do you think God was most interested in?",tip:"Accept every answer. Then say: Luther thought God was interested in all of them."},
  read:{say:"Paul says to work as though working for God. Peter says every believer is a priest.",ask:"If you're already a priest, what does that mean for Monday morning?",tip:"Ask a volunteer to read each one, or read them yourself. Let the question sit."},
  talk:{say:"Luther said your calling is what you do at church and everywhere else. Luther would ask: what does this mean?",ask:"Which of your everyday roles feels most like a calling?",tip:"Write first, then share. Some students carry significant responsibilities at home. Affirm that."},
  close:{say:"\"Thank you for calling us to ordinary holy work. Help us see you in it this week. Amen.\"",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: name someone you served without being asked."}}},

{n:2,slug:"the-neighbor",share:"What it looks like to love your neighbor in a world that needs a lot of love.",key:"neighbor",place:"The Neighbor",short:"Neighbor",arch:"The Love",icon:"hands",acc:"#7a4a2a",deep:"#522e18",soft:"#f2dcd8",
 question:"Who is your neighbor, and what does loving them actually mean?",
 hook:"A lawyer asked Jesus a trick question: who counts as my neighbor? Jesus answered with a story about a man beaten on the road and the stranger who stopped to help when everyone else walked past. The answer was bigger than the lawyer expected.",
 article:["The Good Samaritan story doesn't ask you to like your neighbor. It asks you to help them. The Samaritan didn't stop because the man was from his community. He stopped because the man was in front of him, and he was the one who could help.",
  "For Lutherans, service to the neighbor isn't how we earn God's love. It's how God's love moves through us. We've been loved, fed, and forgiven, and so we love and feed and forgive. The flow goes outward.",
  "That flow can carry you a long way. Fannie Lou Hamer was a sharecropper in Mississippi who went to a voting rights meeting at a church and spent years working so Black citizens could vote at a time when doing so cost her nearly everything. She said she was sick and tired of being sick and tired. Her faith helped her act. She did.",
  "You don't have to change the world. You start with the neighbor you can see: the classmate who eats alone, the grandparent who needs a call, the community that needs what you have. That's the calling."],
 creed:{name:"The Fifth and Eighth Commandments, from Luther's Small Catechism",lines:["You shall not murder. What does this mean? We should fear and love God that we may not hurt nor harm our neighbor in his body, but help and befriend him in every bodily need.","You shall not give false testimony against your neighbor. What does this mean? We should fear and love God that we may not deceitfully belie, betray, slander, or defame our neighbor, but defend him, speak well of him, and put the best construction on everything."]},
 lines:["not hurt nor harm our neighbor in his body","help and befriend him in every bodily need","defend him, speak well of him","put the best construction on everything"],
 readings:[
  {ref:"Luke 10:30–37",sum:"Jesus tells about a man beaten and robbed on the road to Jericho. A priest and a Levite each walked past. A Samaritan stopped, cleaned the man's wounds, carried him to an inn, and paid for his care. Jesus asks which one was the real neighbor.",gloss:[]},
  {ref:"Matthew 25:37–40",sum:"Jesus tells his followers that when the king welcomes them, they ask when they ever saw him hungry, thirsty, a stranger, or sick. The king says: whenever you did it for the least of these, you did it for me.",gloss:[]}],
 terms:{
  SAMARITAN:{type:"person",clue:"In Jesus' story, the outsider who stopped to help while the religious insiders walked past",why:"The point is that the neighbor isn't always who we expect."},
  SERVICE:{type:"practice",clue:"Helping the neighbor not to earn anything, but because God's love moves outward through you",why:"Service from grace looks different from service to earn. You don't have to keep score."},
  MERCY:{type:"idea",clue:"What the Samaritan showed: care that costs something and doesn't ask what you deserve",why:"The question isn't whether they deserve help. The question is whether you can give it."},
  JUSTICE:{type:"idea",clue:"Working to change the conditions that leave neighbors beaten on the road in the first place",why:"Mercy helps the person in front of you. Justice asks why so many people keep getting hurt in the same place."},
  LEAST:{type:"person",clue:"The word Jesus used for the hungry, the sick, the stranger, the ones the world passes by",why:"Jesus didn't say the least matter a little. He said what you do for them, you do for him."}},
 gospel:"MERCY",quiz:[],
 choose:{"scene": "The new kid has sat alone at lunch three days in a row. Your table is full and loud. Your friends haven't noticed.", "opts": [{"t": "Get up and go sit with them", "r": "Ten minutes of awkward for you. For them, the first day that didn't end alone. When someone asked Jesus “who is my neighbor?” he told a story about the one who crossed the road."}, {"t": "Wave them over to your table", "r": "Less risk for you, the same result for them, if your friends make room. If they don't, you've learned something about your table."}, {"t": "Figure someone else will", "r": "Everyone at every table is thinking that. The priest and the Levite in Jesus' story were decent people with good reasons too."}], "then": "Love your neighbor as yourself. Luther put it this way: a Christian is a perfectly free lord of all, subject to none, and a perfectly dutiful servant of all, subject to all."},
 talk:{q:"What's one thing that makes it hard to help a neighbor?",pick:["I don't know how to start","I'm afraid of doing it wrong","I'm too busy","I don't think I can make a difference","I don't know who needs help","Someone else will do it"]},
 go:{title:"Find one neighbor to help this week, without being asked.",body:"It can be small: a door held, a meal shared, a note written. Make it a choice, not a chore. Save it to your pocket."},
 stampLine:"You found out your neighbor is whoever shows up on your road, and you're the one who can help.",
 parent:{open:"God of mercy, thank you for the ways others have helped us. Help us pass it on. Amen.",qs:[
  {ask:"\"Who in our neighborhood or school do you think people tend to walk past?\"",help:"Listen, don't fix",text:"Don't rush to solve it. Just listen. Then ask: what would it take to stop?"},
  {ask:"\"Is there a difference between helping one person and working to change something that's unfair?\"",help:"If they're not sure",text:"You can give someone food. You can also ask why they're hungry. Both are neighbor love."},
  {ask:"\"What does this mean for us this week?\"",help:"Why this question",text:"Maybe: one family act of service together this week, then talk about it at the next meal."}],
  share:"Tell about someone whose service changed something for your family or community."},
 leader:{pray:"\"God, your love moves outward. Make us people who let it move through us. Amen.\"",
  open:{say:"Think of a time someone helped you when they didn't have to.",ask:"What did that feel like?",tip:"Share yours first. It sets up why service matters before we talk about what it costs."},
  read:{say:"A Samaritan, the one no one would expect, stopped to help. Jesus asked which one was the real neighbor.",ask:"Why do you think the priest and the Levite kept walking?",tip:"Let them guess. There's no single answer, and all the guesses are probably true."},
  talk:{say:"Luther said God's love moves through us to the neighbor. Luther would ask: what does this mean?",ask:"What makes it hard to help?",tip:"Acknowledge the real barriers. This isn't a guilt session. Service is a response to being loved, not a way to earn love."},
  close:{say:"\"Thank you for everyone who has been a neighbor to us. Help us be that for someone this week. Amen.\"",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: help one neighbor, unprompted."}}},

{n:3,slug:"in-trust",share:"Why Lutherans say we don't own what we have, we hold it for God.",key:"stewardship",place:"In Trust",short:"In Trust",arch:"The Gifts",icon:"seedling",acc:"#6b6a1f",deep:"#464510",soft:"#f0eecc",
 question:"What does faith have to do with what you do with what you have?",
 hook:"You probably earned some of what you have, or someone gave it to you. Luther said all of it came through God's hands first. That changes what you do with it.",
 article:["Luther's Small Catechism says God gives us clothing, food, home, and everything we need, and gives it richly, every day. Stewardship covers time and talent, as well as money. Everything you have, and everything you're able to do, comes from somewhere beyond you.",
  "Stewardship is the word for how we hold and use what God has entrusted to us. It doesn't mean giving everything away. It means holding things more loosely, knowing that what you have was given to you in trust, not for keeps.",
  "The tithe, giving ten percent, is an old tradition for money. But the deeper idea is about the posture of your hands: open, not clenched. A cheerful giver, as Paul wrote, is someone who gives freely, not because they're required to, but because they want to. That kind of giving comes from knowing you'll have enough.",
  "Time matters as much as money here. Giving someone your full attention is a gift. Showing up is a gift. Luther would ask the same question he asked about everything: what does this mean, for how I live today?"],
 creed:{name:"The Seventh Commandment and the First Article, from Luther's Small Catechism",lines:["You shall not steal. What does this mean? We should fear and love God that we may not take our neighbor's money or property, nor get them by false ware or dealing, but help him to improve and protect his property and business.","He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me."]},
 lines:["help him to improve and protect his property and business","He provides me richly and daily","all that I need to support this body and life","pure, fatherly, divine goodness and mercy, without any merit or worthiness in me"],
 readings:[
  {ref:"Luke 12:22–31",sum:"Jesus tells his followers not to worry about food or clothing. God feeds the ravens and dresses the lilies, and they're worth more than birds and flowers. He says to seek God's kingdom first and trust that what they need will come.",gloss:[]},
  {ref:"2 Corinthians 9:7",sum:"Paul writes that each person should give what they have decided in their heart to give, not unwillingly or because they feel pushed. God loves a cheerful giver.",gloss:[]}],
 terms:{
  STEWARDSHIP:{type:"practice",clue:"How we hold and use what God has given us, as people who have received a gift in trust",why:"You can't hold a gift in trust the same way you hold something you own outright. It changes how you use it."},
  TITHE:{type:"practice",clue:"Giving a portion of what you receive, an old tradition the church has carried for centuries",why:"It's a practice, not a law. The point is to start, and let it teach you."},
  TREASURE:{type:"idea",clue:"Jesus said where your treasure is, your heart will be there too",why:"What you give your money and time to shows what you actually believe, more than what you say."},
  TRUST:{type:"idea",clue:"The posture of someone who holds things loosely, knowing more can come",why:"Clenched hands can't receive anything new. Open hands can give and receive."},
  CHEERFUL:{type:"idea",clue:"The word Paul used for the kind of giving God loves",why:"It means free, not forced. Giving because you want to, not because you have to."}},
 gospel:"TRUST",quiz:[],
 choose:{"scene": "Birthday money: sixty dollars. You've been saving for something. The youth group is collecting for the food bank this week.", "opts": [{"t": "Give ten, save fifty", "r": "Giving a part on purpose is how most Christians do it. Lutherans say we don't own what we have. We hold it in trust. Ten dollars from a teenager feeds a family for a day."}, {"t": "Save all of it. You earned it", "r": "You did. Luther would say God gave you the hands and the aunt. Stewardship isn't guilt. It's remembering where it came from. Next time, decide the gift before the money arrives."}, {"t": "Give all of it", "r": "Generous, and you'll feel it for weeks. Honest question: is that joy or pressure? Lutherans don't measure faith by sacrifice. Give gladly, or give less and gladly."}], "then": "The earth is the Lord's and all that is in it. Luther's explanation of the First Article: God gives me clothing and shoes, food and drink, house and home, and all I need. It is all gift, held in trust."},
 talk:{q:"Which is harder for you to give freely: time, money, or attention?",pick:["time","money","attention","all three","none of them, honestly","it depends on the day"]},
 go:{title:"Give something away this week that costs you something.",body:"It doesn't have to be money. It can be an hour, a skill, or your full attention without your phone. Notice how it feels. Save it to your pocket."},
 stampLine:"You found out that everything you have came through God's hands, and that changes what you do with it.",
 parent:{open:"God who gives us more than we earn, help us hold what we have with open hands. Amen.",qs:[
  {ask:"\"What's something in our home that we could share more freely?\"",help:"Start small",text:"Maybe the car, the table, extra food, or free time. Small things are real things."},
  {ask:"\"Did anyone in your life model generosity for you?\"",help:"Share yours first",text:"Name someone specific. Tell what they did. That story will stay with them longer than any principle."},
  {ask:"\"What does this mean for us this week?\"",help:"Why this question",text:"Maybe: give something away together. A bag of food, a family hour of service, a thank-you note that costs your time."}],
  share:"Tell about a time you gave something away and felt richer for it."},
 leader:{pray:"\"God, you provide richly and daily. Teach us to hold what we have with open hands. Amen.\"",
  open:{say:"Think of the last thing you gave away that cost you something.",ask:"What made you decide to do it?",tip:"Share yours first. This is not a guilt warm-up. It's a curiosity question."},
  read:{say:"Jesus says not to worry about what you'll eat or wear. Paul says give cheerfully.",ask:"What's the difference between giving because you have to and giving because you want to?",tip:"Ask a volunteer to read each one, or read them yourself. Let them sit with the difference."},
  talk:{say:"Luther said God gives us everything we have, every day. Luther would ask: what does this mean?",ask:"Which is harder to give: time, money, or attention?",tip:"Write first, then share. No wrong answer. This is about honesty, not performance."},
  close:{say:"\"Thank you for giving us more than we earned. Help us pass it on. Amen.\"",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: give something away that costs you something."}}},

{n:4,slug:"the-earth",share:"Why Lutherans believe the world belongs to God and what that means for us.",key:"creation",place:"The Earth",short:"The Earth",arch:"The Care",icon:"seedling",acc:"#3a6a3a",deep:"#224022",soft:"#daeeda",
 question:"What does faith say about how we treat the earth?",
 hook:"The opening line of the Bible is that God made everything, and looked at it and called it good. Not useful. Not ours. Good, on its own terms. That's where the Bible starts.",
 article:["Luther's Small Catechism says God has made me and all creatures. Not me and then the other stuff separately. All creatures. The fish and the trees and the soil are part of what God made and still keeps. The First Article plants the whole created world in God's hands.",
  "The word the Bible uses for the human role in creation is tend and keep. God set the first humans in the garden to care for it, not to own it. Psalm 24 says the earth is the Lord's. That means we're the ones taking care of what belongs to someone else.",
  "Many Indigenous peoples across North America have long taught that creation is sacred and worth protecting. Their practice of living on the land, where humans are part of the web of life rather than above it, is wisdom many Christians, including Lutherans, have learned from. The earth isn't a resource to use up. It's a household to keep.",
  "Christians care for creation because of what they believe about God. If God made the world and called it good, and if God works through the world to feed and sustain us, then treating the world carelessly is treating God's gifts carelessly. The question Luther would ask is the same one he always asked: what does this mean, for how I live today?"],
 creed:{name:"The First Article, from Luther's Small Catechism",lines:["I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them; in addition thereto, clothing and shoes, meat and drink, house and homestead, wife and children, fields, cattle, and all my goods.","He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me."]},
 lines:["God has made me and all creatures","He still preserves them","fields, cattle, and all my goods","He provides me richly and daily"],
 readings:[
  {ref:"Genesis 1:1, 1:31",sum:"In the beginning God created the heavens and the earth. After making light, water, dry land, plants, sea creatures, birds, and every land animal, God looked at everything that had been made and called it very good.",gloss:[]},
  {ref:"Psalm 24:1–2",sum:"The earth is the Lord's, along with everything in it. The world and all who live here belong to God, who founded it on the seas and set it on the rivers.",gloss:[]}],
 terms:{
  CREATION:{type:"idea",clue:"Everything God made, including the earth, the creatures, and you",why:"You aren't separate from creation. You're part of it."},
  STEWARD:{type:"person",clue:"Someone who takes care of what belongs to someone else",why:"If the earth belongs to God, we're the caretakers, not the owners."},
  TEND:{type:"practice",clue:"The word God used for what the first humans were to do in the garden",why:"Tending is different from owning. You care for what you tend. You can't do whatever you want with it."},
  CREATURE:{type:"thing",clue:"Anything that was made, including you",why:"Luther's catechism says God made me and all creatures. The word all matters."},
  GOOD:{type:"idea",clue:"What God called the world after making it, not useful or mine but simply this",why:"God's first word about creation is good. That's the starting point."}},
 gospel:"CREATION",quiz:[],
 choose:{"scene": "Lunch is over. There's a recycling bin and a trash can. Your tray has a can, a plastic clamshell, and half a sandwich. Everyone ahead of you dumps it all in the trash.", "opts": [{"t": "Sort it, even though it takes twenty seconds and looks fussy", "r": "Small, visible, and somebody will copy you by Friday. Genesis says the first human job was to tend and keep the garden."}, {"t": "Dump it. One tray doesn't matter", "r": "True, mathematically. Also true of every tray. Luther's First Article says God made all creatures and still takes care of them. We're the hands."}, {"t": "Sort it, and save the sandwich for later", "r": "Waste less, sort what's left. That's the whole practice of caring for creation: small, repeated, unglamorous."}], "then": "God saw everything that he had made, and indeed, it was very good. Lutherans believe the world belongs to God, and we hold it for the people who come after us."},
 talk:{q:"What part of the natural world makes you feel closest to God?",pick:["trees or forests","water, ocean, or rain","animals","mountains or open sky","quiet and dark","I hadn't thought of it that way"]},
 go:{title:"Spend ten minutes outside this week with no phone.",body:"Watch what's living there: a plant, a bird, the wind. Notice one thing that was there before you arrived and will be there after you leave. Save what you noticed to your pocket."},
 stampLine:"You found out the earth belongs to God, and your job is to care for what isn't yours.",
 parent:{open:"God of sky and soil, thank you for everything you made and called good. Help us care for it. Amen.",qs:[
  {ask:"\"What's a place in nature you want them to know and love?\"",help:"Be specific",text:"A specific place: a park, a lake, a hill, a tree in the yard. Taking them there can help them love it too."},
  {ask:"\"Is there something we could do differently as a family to treat the earth more like it belongs to God?\"",help:"Keep it small",text:"One change is better than a long list. Commit to one specific thing together."},
  {ask:"\"What does this mean for us this week?\"",help:"Why this question",text:"Maybe: a walk outside together. Say what you notice. Name it as belonging to God."}],
  share:"Tell about a place in nature that has meant something to your family."},
 leader:{pray:"\"God who made it all, open our eyes to the world you made and called good. Amen.\"",
  open:{say:"Think of the best time you've ever spent outside.",ask:"What made it feel like more than just being outside?",tip:"Let the stories come. Then connect: that feeling has a theological name. It's called creation."},
  read:{say:"God made everything and called it very good. Psalm 24 says the earth is the Lord's.",ask:"If the earth is God's, what does that make us?",tip:"Ask a volunteer to read each one, or read them yourself. Let the question sit."},
  talk:{say:"Luther said God has made me and all creatures. Luther would ask: what does this mean?",ask:"What part of creation makes you feel closest to God?",tip:"Write first. Some students will have never thought about this theologically. The answer doesn't have to be religious-sounding."},
  close:{say:"\"Thank you for the world you made and called good. Help us tend what is yours. Amen.\"",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: ten minutes outside, no phone."}}},

{n:5,slug:"the-wider-table",share:"How Lutherans try to be honest neighbors to people of other faiths.",key:"interfaith",place:"The Wider Table",short:"Wide Table",arch:"The Neighbor",icon:"globe2",acc:"#5a3a7a",deep:"#3c2252",soft:"#e8dff4",
 question:"What does it mean to be a good neighbor to someone who believes differently than you?",
 hook:"You almost certainly know people who pray differently than you do, or who don't pray at all. Jesus said your neighbor is whoever shows up on your road. That includes them. The question is what it looks like to be a good neighbor when faith is part of what makes you different.",
 article:["Lutherans believe that Jesus is the way to God, and we say so. But confessing what we believe and treating others with dignity aren't opposites. Luther's catechism says to put the best construction on everything your neighbor does. That includes how you talk about your neighbor's faith.",
  "Paul stood in Athens and noticed an altar to an unknown God. Instead of denouncing what the Athenians believed, he started with what they were already reaching for: there is a God, and you are looking for that God. He found the opening in what they had and walked through it.",
  "Interfaith life, at its best, looks like honest conversation between people who know what they believe, are curious about what others believe, and refuse to treat each other as problems to solve. You don't have to pretend everyone believes the same thing. You do have to listen.",
  "The Eighth Commandment says to speak well of your neighbor and not defame them. This applies to your Muslim classmate, your Jewish friend, your Buddhist neighbor, and the person down the street who calls themselves spiritual but not religious. A good first question is: how do we live together well?"],
 creed:{name:"The Eighth and First Commandments, from Luther's Small Catechism",lines:["You shall not give false testimony against your neighbor. What does this mean? We should fear and love God that we may not deceitfully belie, betray, slander, or defame our neighbor, but defend him, speak well of him, and put the best construction on everything.","The First Commandment: We should fear, love, and trust in God above all things."]},
 lines:["not deceitfully belie, betray, slander, or defame our neighbor","defend him, speak well of him","put the best construction on everything","fear, love, and trust in God above all things"],
 readings:[
  {ref:"Acts 17:22–28",sum:"Paul stands before the people of Athens and tells them he found an altar to an unknown God. He says this God is the one he's proclaiming. This God made the world, gives life and breath to everyone, and isn't far from anyone, since in God we live and move and have our being.",gloss:[]},
  {ref:"Matthew 5:43–45",sum:"Jesus says to love your enemies, too, and to pray for them. God sends rain on the just and the unjust alike.",gloss:[]}],
 terms:{
  DIGNITY:{type:"idea",clue:"The worth every person has simply because they are made by God",why:"You can disagree with someone and still treat them as someone God made and loves."},
  INTERFAITH:{type:"practice",clue:"Honest conversation and shared life between people of different religious traditions",why:"It doesn't mean everyone believes the same thing. It means you try to understand before you try to persuade."},
  CONSTRUCTION:{type:"idea",clue:"Luther's word for the charitable reading you give your neighbor's words and actions",why:"Put the best one on everything. That's a discipline, not a feeling."},
  WITNESS:{type:"practice",clue:"Sharing what you believe, not by argument but by how you live and what you say when someone asks",why:"You don't have to argue people into faith. You can live it where you are."},
  UNKNOWN:{type:"idea",clue:"The word on the altar Paul found in Athens, the God they were already reaching for",why:"Paul didn't start with what they got wrong. He started with what they were already reaching for."}},
 gospel:"DIGNITY",quiz:[],
 choose:{"scene": "Your lab partner is Muslim. It's Ramadan, so she's fasting while you eat. A classmate makes a crack about it.", "opts": [{"t": "Say: she's fasting for God. Show some respect", "r": "You just defended your neighbor's reputation. That's the Eighth Commandment showing up at lunch. You didn't have to share her faith to honor her."}, {"t": "Laugh along, a little", "r": "The easiest thing in the room. She heard it. Lutherans try to be honest neighbors to people of other faiths: honest about our own faith, and honest in respect for theirs."}, {"t": "Ask her later what Ramadan means to her", "r": "Curiosity is a form of respect. You'll learn something, and she'll know one person at the table saw her as a person."}], "then": "Luther's explanation of the Eighth Commandment covers everyone, not only Christians: defend them, speak well of them, and explain everything in the kindest way."},
 talk:{q:"What's the hardest part of talking with someone who believes differently than you?",pick:["I don't know what to say","I'm afraid of saying something wrong","I don't want to argue","I'm not sure what I believe","I've never really tried","It hasn't been that hard, honestly"]},
 go:{title:"Ask a question this week, not to argue, just to understand.",body:"Talk with someone whose background or faith is different from yours. Ask one thing you've always wondered about. Listen to the full answer before you say anything. Save the question and what you learned to your pocket."},
 stampLine:"You found out that being a good Lutheran neighbor includes the neighbors who believe differently.",
 parent:{open:"God of all people, help us see each other with the eyes you use. Amen.",qs:[
  {ask:"\"Do we know anyone who practices a different faith? What do you know about what they believe?\"",help:"If they don't know",text:"That's an honest answer, and it's also an opening. You could find out together."},
  {ask:"\"Is there a difference between sharing what you believe and trying to argue someone out of what they believe?\"",help:"Listen for",text:"Both can look the same from the outside. The difference is whether you're listening or just waiting to talk."},
  {ask:"\"What does this mean for us this week?\"",help:"Why this question",text:"Maybe: look up one thing about a faith tradition you don't know much about and share it at the next meal."}],
  share:"Tell about a time someone of a different faith taught you something about your own."},
 leader:{pray:"\"God, you are not far from anyone. Help us be near the people you've put near us. Amen.\"",
  open:{say:"Think of someone you know well who is very different from you.",ask:"What do you actually know about what they believe about the big things?",tip:"Keep it curious, not critical. The point is to notice how little we often actually know about the people around us."},
  read:{say:"Paul found common ground before he shared his own faith. Jesus said to love people who don't love you first.",ask:"What's the difference between Paul's approach and just telling people they're wrong?",tip:"Ask a volunteer to read each one, or read them yourself."},
  talk:{say:"Luther said to put the best construction on what your neighbor does. Luther would ask: what does this mean?",ask:"What's the hardest part of talking with someone who believes differently?",tip:"Write first. Don't let this become a theology debate. It's about how we live together."},
  close:{say:"\"Thank you for every neighbor you have given us. Help us be the kind of neighbor who listens first. Amen.\"",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: ask one question to understand, not to win."}}},

{n:6,slug:"the-promise-holds",share:"What Lutherans believe about death, and why the last word belongs to God.",key:"hope",place:"The Promise Holds",short:"Hope",arch:"The Promise",icon:"dawn",acc:"#2a4a7a",deep:"#1a2e52",soft:"#d8e2f4",
 question:"What does faith say about death, and what do Lutherans hope for?",
 hook:"Everyone dies. That is one of the few things equally true for everyone who has ever lived. Christians don't pretend that isn't hard. But they also say there's something on the other side of it. Today you'll find out what Lutherans believe and why.",
 article:["The Third Article of the Apostles' Creed ends with a promise: the resurrection of the body and the life everlasting. Christians confess this as a real promise. It means a real resurrection, the way Jesus rose on Easter. Death is an ending, and resurrection is a new beginning.",
  "Luther's Small Catechism says the Holy Spirit calls, gathers, enlightens, and keeps the church. And at the last day, the Spirit will raise the dead and give believers everlasting life. Luther ended every article of the Creed with the words: this is most certainly true. He meant for you to believe it.",
  "Death is real and grief is real. Christians don't skip the sadness. Jesus stood at the tomb of his friend Lazarus and wept, even though he knew what he was about to do. The Psalms are full of grief and confusion and honesty. You can bring all of that to God.",
  "Many Lutheran funerals celebrate both death and resurrection. They grieve and they hope at the same time. The promise isn't that nothing will hurt. The promise is that death is not the last word, and that the same God who raised Jesus on Easter is the one who holds your name."],
 creed:{name:"The Third Article, from Luther's Small Catechism",lines:["I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith.","...and at the last day will raise up me and all the dead, and will give to me and to all believers in Christ everlasting life. This is most certainly true."]},
 lines:["the Holy Ghost has called me by the Gospel","sanctified and kept me in the true faith","at the last day will raise up me and all the dead","This is most certainly true"],
 readings:[
  {ref:"John 11:25–26",sum:"Jesus tells Martha that he is the resurrection and the life. Whoever believes in him will live even after they die, and everyone who lives and believes in him will never die. He asks her if she believes this.",gloss:[]},
  {ref:"1 Corinthians 15:51–55",sum:"Paul writes about a mystery: not everyone will die, but everyone will be changed, at the last trumpet, in a moment too fast to measure. Death will be swallowed up in victory, and Paul quotes the old line: death, where is your sting?",gloss:[]}],
 terms:{
  RESURRECTION:{type:"event",clue:"The raising of the dead to new life, what happened to Jesus on Easter and what God promises for all believers",why:"Lutheran hope isn't for a ghost life. It's for a real body, raised the way Jesus was raised."},
  GRIEF:{type:"practice",clue:"The sorrow that comes with losing someone, and something Christians don't skip or rush through",why:"Jesus wept at Lazarus' tomb. Grief is honest, not a sign of weak faith."},
  HOPE:{type:"idea",clue:"Trusting what God has promised, more than wishing something might happen",why:"Christian hope isn't optimism. It's trust in the one who raised Jesus."},
  CERTAIN:{type:"idea",clue:"The word Luther used at the end of each article of the Creed: this is most _____ true",why:"He didn't say probably. He said most certainly. He meant for you to believe it."},
  ETERNAL:{type:"idea",clue:"Lasting forever, and belonging to God in a way that can't be undone",why:"Eternal life isn't more of the same. It's life as God meant it from the beginning."}},
 gospel:"HOPE",quiz:[],
 choose:{"scene": "Your friend's grandfather died last night. Your friend texts: “I don't even know if he's in heaven. Is it bad to ask that?”", "opts": [{"t": "Text back: it's not bad. Tell me about him", "r": "You didn't fix it. You stayed. That's most of what grief needs. It's what Jesus did at Lazarus's tomb before anything else: he wept."}, {"t": "Send a verse and a heart", "r": "Kind, and quick. A verse can land like a door closing if it arrives alone. Send it with a question, and stay in the conversation."}, {"t": "Say: of course he is. Don't worry", "r": "You wanted to help. Lutherans are careful here. We don't make promises God didn't make, and we don't take away the ones God did. What God promised is that nothing can separate us from God's love. Rest there."}], "then": "Lutherans believe the last word belongs to God, not to death. We trust the promise made in baptism and leave the rest in God's hands."},
 talk:{q:"What question about death or what comes after would you most want answered?",pick:["Will I see people I love again?","What happens right when you die?","Will God really raise everyone?","What does resurrection actually look like?","I don't think about it much","I have a question not on this list"]},
 go:{title:"This week, say the Creed and stop at the last line.",body:"Say “the resurrection of the body and the life everlasting” slowly. Think of someone who has died whom you love. Hold their name and this promise at the same time. Save what that was like to your pocket."},
 stampLine:"You found out that death is real and grief is real, and that God's last word is resurrection.",
 parent:{open:"God who holds the living and the dead, thank you for your promise of new life. Amen.",qs:[
  {ask:"\"Is there someone who died that we can name and remember tonight?\"",help:"Go slowly",text:"You don't have to say anything profound. Say the name. Tell one thing you remember. That's enough."},
  {ask:"\"What do you believe about what happens after we die?\"",help:"Share first",text:"Be honest about where you have certainty and where you have questions. That's more useful than a rehearsed answer."},
  {ask:"\"What does this mean for us this week?\"",help:"Why this question",text:"Maybe: visit a grave if there's one nearby. Or write a letter to someone you love who is still alive, and tell them what they mean to you."}],
  share:"Tell about how your family has marked the death of someone you loved."},
 leader:{pray:"\"God, you hold the living and the dead. Help us trust you today. Amen.\"",
  open:{say:"Think of someone who has died that you want to remember.",ask:"What's one thing about them you want to keep?",tip:"Go gently. Some students may have recent losses. Give permission to pass."},
  read:{say:"Jesus said he is the resurrection and the life. Paul says death is swallowed up in victory.",ask:"What does victory over death mean if people still die?",tip:"Ask a volunteer to read each one, or read them yourself. The tension is real and worth sitting in."},
  talk:{say:"Luther ended every article of the Creed with: this is most certainly true. Luther would ask: what does this mean?",ask:"What question about death would you most want answered?",tip:"Write first. Some students will have deep questions. None of the questions are wrong. Your job is to hold the questions with them, not answer them away."},
  close:{say:"\"Thank you for the promise that your last word is resurrection. Amen.\"",ask:"Before we pray: what line will you keep?",tip:"Congratulate the group on finishing the book. Each learner can print a certificate."}}}

];

MEMORY.sent={1:"Colossians 3:23",2:"Matthew 25:40",3:"2 Corinthians 9:7",4:"Psalm 24:1",5:"Acts 17:28",6:"John 11:25"};

Object.assign(LOOK,{
 "Colossians 3:23–24":{q:"Who does Paul say workers are truly serving?",o:["their boss","the church","the Lord Christ","the government"],a:2},
 "1 Peter 2:9":{q:"What does Peter call believers?",o:["a holy army","a royal priesthood","a chosen king","a sacred temple"],a:1},
 "Luke 10:30–37":{q:"Who finally stopped to help the man on the road to Jericho?",o:["a priest","a Levite","a Samaritan","a merchant"],a:2},
 "Matthew 25:37–40":{q:"When did the king say people served him?",o:["when they came to church","when they preached","when they served the least of these","when they gave money"],a:2},
 "Luke 12:22–31":{q:"What does Jesus say God dresses more beautifully than Solomon in all his glory?",o:["the birds of the air","the fish of the sea","the lilies of the field","the sunrise"],a:2},
 "2 Corinthians 9:7":{q:"What kind of giver does God love?",o:["a careful giver","a cheerful giver","a generous giver","a faithful giver"],a:1},
 "Genesis 1:1, 1:31":{q:"After making everything, what did God say about what had been made?",o:["it is mine","it is useful","it is very good","it is ready"],a:2},
 "Psalm 24:1–2":{q:"Who does the psalm say the earth belongs to?",o:["the kings","the priests","the people","the Lord"],a:3},
 "Acts 17:22–28":{q:"What did Paul find in Athens that gave him an opening?",o:["a synagogue","an altar to an unknown God","a baptism pool","a marketplace"],a:1},
 "Matthew 5:43–45":{q:"Who does God send rain for?",o:["only the just","only the unjust","both the just and the unjust","the ones who pray"],a:2},
 "John 11:25–26":{q:"What does Jesus call himself in this passage?",o:["the bread of life","the good shepherd","the resurrection and the life","the light of the world"],a:2},
 "1 Corinthians 15:51–55":{q:"What does Paul say happens to death?",o:["it is hidden away","it returns again","it is swallowed up in victory","it is forgotten"],a:2}
});

/* ================================================================
   WHEN WE GATHER · content
   Six stops through the shape of Lutheran worship: the four
   movements of the service and the church year.
   Luther's catechism words use the same 1921 public domain
   translation as Study and Memorize.
   Scripture is retold in our own words.
   CONTENT NOTES: practices differ from one congregation to the next.
   Wording says "many churches" and points learners to their own
   congregation instead of describing one right way.
   ================================================================ */

ICON.cross2="M12 3v18M3 12h18";
ICON.door="M13 3H5a2 2 0 0 0-2 2v16h4v-8h6v8h4V5a2 2 0 0 0-2-2z";
ICON.scroll2="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6";
ICON.cup2="M6 3h12l-2 9H8zM8 12a4 4 0 0 0 8 0M12 16v4M9 20h6";
ICON.arrow2="M5 12h14M12 5l7 7-7 7";
ICON.seasons="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01";

var LSTEPS=[["hook","Hook"],["read","Read"],["play","Practice"],["talk","Talk"],["go","Go"],["keep","Keep"]];

var WORSHIP=[

{n:1,slug:"the-shape",share:"Why many Lutheran services follow the same four movements week after week.",key:"shape",place:"The Shape",short:"Shape",arch:"Gathered",icon:"cross2",acc:"#7a3a3a",deep:"#521818",soft:"#f4e4e4",
 question:"Why does Lutheran worship follow the same shape week after week?",
 hook:"You walk in, sit down, and the service starts the way it started last week. And the week before that. Maybe you've wondered why. There is a reason, and it goes back a very long way.",
 article:["Many Lutheran services follow four movements, in the same order each time. You gather. You hear the Word. You share the meal. You are sent. Christians have worshiped in a pattern like this for many centuries.",
  "The shape tells a story. You come in carrying whatever the week gave you. You hear God speak. You come to the table. Then you go back out into the world. Week after week, the service walks you through what God does for people.",
  "Luther kept much of the old order of worship when he worked on it. He also wrote a service in German so people could understand every word. He made preaching a bigger part of the service, and he gave the cup back to everyone at communion.",
  "Congregations fill in the shape in their own ways. Some use a lot of music, some use a little. Some share the meal every week, some less often. Once you know the four movements, you can find them in almost any Lutheran service you visit."],
 creed:{name:"The Third Article, from Luther's Small Catechism",lines:["I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith; even as He calls, gathers, enlightens, and sanctifies the whole Christian Church on earth, and keeps it with Jesus Christ in the one true faith."]},
 lines:["He calls, gathers, enlightens, and sanctifies the whole Christian Church on earth","keeps it with Jesus Christ in the one true faith"],
 readings:[
  {ref:"Hebrews 10:24–25",sum:"The writer tells believers not to give up meeting together, as some had started to do. Meeting together is how Christians encourage one another toward love and good works.",gloss:[]},
  {ref:"Acts 2:42",sum:"After the first Pentecost, the early believers devoted themselves to four things: the apostles' teaching, fellowship, the breaking of bread, and the prayers.",gloss:[]}],
 terms:{
  LITURGY:{type:"idea",clue:"From a Greek word for the work of the people; the ordered pattern of Christian worship",why:"In liturgy, everyone takes part. It is something the whole room does together."},
  GATHERING:{type:"idea",clue:"The first movement of worship, when people come together and get ready to hear God's Word",why:"You come in from a scattered week and become one group again."},
  WORD:{type:"idea",clue:"The second movement of worship, built around Bible readings and the sermon",why:"God speaks first. Everything else in the service answers."},
  MEAL:{type:"idea",clue:"The third movement, when the congregation shares the Lord's Supper",why:"Christians have gathered around this table since the very first believers."},
  SENDING:{type:"idea",clue:"The fourth movement, when people receive a blessing and go back into the world",why:"The service ends by pointing you out the door, toward your neighbors."},
  MISSA:{type:"word",clue:"Latin for sent, from the old closing words of the service; the English word Mass comes from it",why:"The name of the whole service came from its last words: you are sent."}},
 gospel:"GATHERING",quiz:[],
 talk:{q:"Which part of the service feels most familiar to you right now?",pick:["the songs","the Bible readings","the sermon","communion","the blessing at the end","I'm still learning the shape"]},
 go:{title:"Spot the four movements this week.",body:"At worship, watch for where one movement ends and the next begins: Gathering, Word, Meal, Sending. Jot a word or two about each one in your pocket."},
 stampLine:"You found the four movements that give Lutheran worship its shape.",
 parent:{open:"God who gathers us week after week, thank you that we don't have to figure out worship alone. Amen.",qs:[
  {ask:"\"When does worship feel like something you're doing, and when does it feel like watching?\"",help:"If they say it always feels like watching",text:"That's honest and common. Knowing why each part is there often changes it. That's what this book is for."},
  {ask:"\"What part of the service do you look forward to? What part is hardest to pay attention to?\"",help:"Why this question",text:"Their answers show you which stops in this book to spend more time on."},
  {ask:"\"What's the difference between being gathered and just showing up?\"",help:"If the question feels too big",text:"Try this: who does the gathering? Luther's answer in the catechism is the Holy Spirit."}],
  share:"Tell about a service that felt like more than going to church."},
 leader:{pray:"\"Holy Spirit, you call and gather us. Teach us what we are doing when we come together. Amen.\"",
  tip:"Hand out a worship bulletin from your congregation. Have learners mark where each of the four movements starts and ends. Name the parts before you explain them.",
  note:"Every congregation's service looks a little different. Use your own congregation's order of worship as the example, and let learners notice where it matches the four movements and where it adds its own touches."}},

{n:2,slug:"the-gathering",share:"What happens in the first part of a Lutheran service, and why.",key:"gathering",place:"The Gathering",short:"Gathering",arch:"Gathered",icon:"door",acc:"#6a3a5a",deep:"#461e3c",soft:"#f0e4ef",
 question:"What is the congregation doing in the first part of the service?",
 hook:"Many Lutheran services start by asking you to confess. Before much else happens, everyone says together that they have sinned. That sounds like a strange way to begin. It turns out to be a good one.",
 article:["The Gathering often includes a few parts: confession and forgiveness, the Kyrie, and a song of praise. Not every church uses every part every week, but each one helps people get ready to hear God's Word.",
  "Confession clears the air. Everyone says honestly that they have not lived the way God wants. Then the one leading worship announces that God forgives them for Jesus' sake. Nobody has to earn their way in. God welcomes them.",
  "Kyrie is Greek for Lord. The prayer says, Lord, have mercy. It is one of the oldest prayers Christians pray together. It is a way to show up with open hands instead of a full plan.",
  "In many seasons, a song of praise comes next. It makes sense in that order. People have heard that they are forgiven, and now they have a reason to sing."],
 creed:{name:"The Third Article, from Luther's Small Catechism",lines:["In which Christian Church He forgives daily and richly all sins to me and all believers, and at the last day will raise up me and all the dead, and will give to me and to all believers in Christ everlasting life. This is most certainly true."]},
 lines:["He forgives daily and richly all sins to me and all believers","This is most certainly true"],
 readings:[
  {ref:"Psalm 51:10–12",sum:"David asks God to make a clean heart in him and put a new and right spirit inside him. He asks God not to send him away, and to give back the joy of being saved.",gloss:[]},
  {ref:"Luke 18:13–14",sum:"In a story Jesus tells, a tax collector stands far back in the temple and prays: God, be merciful to me, a sinner. Jesus says this man went home right with God.",gloss:[]}],
 terms:{
  CONFESSION:{type:"idea",clue:"Telling God honestly the ways you have fallen short",why:"Worship begins with the truth, and then with God's answer to it."},
  ABSOLUTION:{type:"idea",clue:"A Latin word for being set free; the announcement that God forgives your sins",why:"It is a promise spoken out loud, so you can hear it for yourself."},
  KYRIE:{type:"word",clue:"Greek for Lord; the prayer Lord, have mercy",why:"You don't have to have it all together to pray it. That's the point."},
  GLORIA:{type:"word",clue:"Latin for glory; a song of praise sung near the start of many services",why:"After forgiveness, praise comes easily."},
  INVOCATION:{type:"word",clue:"Calling on God's name at the start of worship, often in the name of the Father, Son, and Holy Spirit",why:"These are the same words spoken at Baptism, so worship starts where your faith started."}},
 gospel:"ABSOLUTION",quiz:[],
 talk:{q:"When you walk into church, what are you usually carrying in your head?",pick:["stuff from the week","a to-do list","something I'm excited about","not much, it's habit","I'm not sure"]},
 go:{title:"Pray the Kyrie before you fall asleep.",body:"Just say it: Lord, have mercy. Christ, have mercy. Lord, have mercy. Notice what it's like to end the day with open hands."},
 stampLine:"You learned why many services start with confession and forgiveness before anything else.",
 parent:{open:"God of mercy, you welcome us as we are. Thank you. Amen.",qs:[
  {ask:"\"What is it like to say out loud that you've sinned, at the start of a service?\"",help:"If they say it feels awkward",text:"Ask whether starting honestly makes the rest easier or harder. There's no wrong answer."},
  {ask:"\"Why do you think forgiveness comes near the beginning instead of the end?\"",help:"If they're not sure",text:"What changes about the rest of the service if you already know you're forgiven?"},
  {ask:"\"Is there something from this week you'd want to hand over to God?\"",help:"They don't have to say it out loud",text:"Give a quiet moment. Let it be real."}],
  share:"Tell about a time words of forgiveness in worship meant something to you."},
 leader:{pray:"\"God, you receive us before we have anything to offer. Teach us to start there. Amen.\"",
  tip:"Read the confession your congregation uses, and let learners notice what it says and what it doesn't say. Then read the words of forgiveness that follow.",
  note:"Questions about who may announce forgiveness, and how, come up here. Congregations handle this in their own ways. Let learners ask their questions, and point them to your congregation's leaders for how it's done where they worship."}},

{n:3,slug:"the-word",share:"Why the Bible readings and the sermon sit at the heart of Lutheran worship.",key:"word",place:"The Word",short:"Word",arch:"Gathered",icon:"scroll2",acc:"#3a3a7a",deep:"#222258",soft:"#e4e4f4",
 question:"What are the readings and the sermon for?",
 hook:"In the middle of the service, people read from the Bible, and then someone preaches. Luther cared about this part so much that he said Christians should never gather without God's Word.",
 article:["In many Lutheran churches, the readings come from the Old Testament, a psalm, a New Testament letter, and one of the four Gospels. Many congregations use a lectionary, a list of readings that repeats every few years. That way the church hears a wide range of the Bible over time, instead of the same few favorite passages.",
  "The sermon is a talk about the readings. Luther taught that when God's Word is preached, God is speaking to the people who hear it. That's why he wanted preaching in every service and in a language people understood.",
  "After the sermon, many congregations say one of the creeds together. The creeds sum up what Christians believe. Saying one after the sermon is a way of answering God's Word with the faith of the whole church.",
  "The Word often ends with the prayers. The congregation prays for the church, the world, people who are sick or suffering, and people who grieve. What they just heard turns into prayer for others."],
 creed:{name:"The Third Commandment, from Luther's Small Catechism",lines:["We should fear and love God that we may not despise preaching and His Word, but hold it sacred, and gladly hear and learn it."]},
 lines:["not despise preaching and His Word","but hold it sacred, and gladly hear and learn it"],
 readings:[
  {ref:"Isaiah 55:10–11",sum:"God says his word is like rain and snow that water the earth and make things grow. It does not come back empty. It does what God sends it to do.",gloss:[]},
  {ref:"Romans 10:14–17",sum:"Paul asks how people can believe in someone they have never heard of, and how they can hear without someone telling them. Faith comes from hearing, he says, and hearing comes through the word of Christ.",gloss:[]}],
 terms:{
  LECTIONARY:{type:"idea",clue:"A list of Bible readings for each Sunday that repeats every few years",why:"It helps a congregation hear a lot of the Bible over time."},
  SERMON:{type:"idea",clue:"A talk that explains the Bible readings and shares God's promises with the people listening",why:"Luther taught that God speaks through the preached Word."},
  CREED:{type:"word",clue:"From the Latin credo, I believe; a short statement of what Christians believe",why:"Saying it together joins your voice to the whole church."},
  PSALM:{type:"word",clue:"A song or prayer from the Bible's songbook, often sung or read between the readings",why:"People have prayed the psalms together for thousands of years."},
  GOSPEL:{type:"word",clue:"Good news; also the name for the four books that tell about Jesus' life",why:"In many churches, people stand for the Gospel reading to honor Jesus' words."}},
 gospel:"SERMON",quiz:[],
 talk:{q:"When have you remembered something from a reading or a sermon later on?",pick:["a verse stuck with me","a story from the sermon","it connected to my life","not very often","I'm still learning how to listen"]},
 go:{title:"Read the Gospel before you hear it.",body:"Find out this week's Gospel reading. Many churches list it in the bulletin or online. Read it once at home before worship, then notice if it sounds different when you hear it read aloud."},
 stampLine:"You learned how the readings, sermon, creed, and prayers work together in the Word.",
 parent:{open:"God who speaks through your Word, give us ears to hear. Amen.",qs:[
  {ask:"\"What do you remember from the last sermon you heard?\"",help:"If they can't remember",text:"That's normal. Ask what would help something stick: a story, a question, a connection to real life."},
  {ask:"\"Why do you think the creed comes after the sermon?\"",help:"If they're not sure",text:"Ask what's different about hearing first and then answering, compared to answering first."},
  {ask:"\"When the church prays for people who are sick or sad, who comes to your mind?\"",help:"Let this be real",text:"Say names if you want to. Real people matter more than general prayers."}],
  share:"Tell about a Bible story or sermon that has stayed with you."},
 leader:{pray:"\"God, help us hold your Word sacred and gladly hear and learn it. Amen.\"",
  tip:"Bring next Sunday's Gospel reading and read it aloud together before you talk about it. Learners will recognize it when they hear it in worship.",
  note:"Lutherans often sum up Luther's teaching with the phrase Scripture alone: the Bible is the final guide for what the church teaches. Keep the focus on what Lutherans believe rather than on how other churches differ."}},

{n:4,slug:"the-meal",share:"What Luther's Small Catechism says happens at the Lord's Supper.",key:"meal",place:"The Meal",short:"Meal",arch:"Gathered",icon:"cup2",acc:"#7a6a1a",deep:"#544910",soft:"#f4f0d4",
 question:"What does Luther say is happening at the Lord's table?",
 hook:"A small piece of bread and a sip of wine or juice. It takes less than a minute. Christians have talked about what it means ever since Jesus first shared it with his friends. Luther gave a short, clear answer in the Small Catechism.",
 article:["In many churches, the Meal begins with the offering. People bring gifts of money, and sometimes food for neighbors in need, as a way of saying thank you to God. Then the table is set.",
  "Luther's Small Catechism says the Lord's Supper is the true body and blood of Jesus Christ, under the bread and wine. The bread is still bread and the wine is still wine, and Jesus is truly there. Luther did not try to explain how. He trusted Jesus' own words: this is my body, given for you.",
  "Luther said the most important words are given and shed for you. In the meal, God gives forgiveness of sins, life, and salvation. You don't bring anything to earn it. You come to receive a gift.",
  "How often a congregation shares the meal, and how people come forward to receive it, differs from church to church. Luther hoped Christians would come to the table often. Ask someone at your church how it works there."],
 creed:{name:"The Sacrament of the Altar, from Luther's Small Catechism",lines:["What is the Sacrament of the Altar? It is the true body and blood of our Lord Jesus Christ, under the bread and wine, for us Christians to eat and to drink, instituted by Christ Himself.","What is the benefit of this eating and drinking? That is shown us in these words: Given, and shed for you, for the remission of sins; namely, that in the Sacrament forgiveness of sins, life, and salvation are given us through these words. For where there is forgiveness of sins, there is also life and salvation."]},
 lines:["the true body and blood of our Lord Jesus Christ","forgiveness of sins, life, and salvation are given us through these words"],
 readings:[
  {ref:"Luke 22:14–20",sum:"At his last supper, Jesus takes bread, gives thanks, breaks it, and says it is his body given for his friends. After supper he takes the cup and says it is the new covenant in his blood, poured out for them.",gloss:[]},
  {ref:"1 Corinthians 11:23–26",sum:"Paul passes on what he was taught: on the night Jesus was handed over, he took bread and a cup and said they were his body and blood. Every time you eat this bread and drink this cup, Paul says, you tell of the Lord's death until he comes.",gloss:[]}],
 terms:{
  PRESENCE:{type:"idea",clue:"Lutherans teach that Jesus is truly here in the bread and wine of the Lord's Supper",why:"It's more than a way to remember Jesus. Lutherans believe he comes to you in the meal."},
  SACRAMENT:{type:"idea",clue:"A holy act Jesus commanded, joined to something you can see and touch, with God's promise attached",why:"Lutherans usually count two: Baptism and the Lord's Supper."},
  EUCHARIST:{type:"word",clue:"From the Greek for giving thanks; one of the oldest names for the Lord's Supper",why:"Jesus gave thanks before he broke the bread."},
  OFFERING:{type:"idea",clue:"Gifts people bring to God in worship, often just before the meal",why:"Giving is a way to say thank you for what God has already given."},
  FORGIVENESS:{type:"idea",clue:"What the Small Catechism says is given in the meal, along with life and salvation",why:"You come to the table to receive, not to prove anything."}},
 gospel:"PRESENCE",quiz:[],
 talk:{q:"What goes through your mind at communion?",pick:["I mostly follow everyone else","I think about what I've done wrong","I think about Jesus' words","I'm not sure what to think","it matters to me, but it's hard to explain"]},
 go:{title:"Hold on to two words at the table.",body:"Next time you are at communion, think of Luther's two words: for you. Afterward, write in your pocket what it was like to hear that the gift is for you."},
 stampLine:"You learned what Luther's Small Catechism says about the Lord's Supper: Jesus is truly present, and the gift is for you.",
 parent:{open:"Lord Jesus, you set the table and invite us. Thank you that we come to receive. Amen.",qs:[
  {ask:"\"What do you think happens at communion?\"",help:"Ask for their answer first",text:"Let them say what they notice and feel. Then read what the Small Catechism says together."},
  {ask:"\"Is getting a gift different from remembering a gift? How?\"",help:"If they're not sure",text:"This is close to Luther's point: in the meal, Jesus gives himself to you."},
  {ask:"\"What would change if you really believed the words for you?\"",help:"Let it sit",text:"There's no need to wrap this one up. Let it be a question you both carry."}],
  share:"Tell about a time communion meant something to you, or when you started to understand it."},
 leader:{pray:"\"Lord, you give yourself to us in bread and cup. Help us receive you. Amen.\"",
  tip:"Read the Small Catechism's words about the Sacrament of the Altar aloud together. Let learners hear them as a promise before you talk about them.",
  note:"Congregations have their own practices about communion: who receives, at what age, how often, and how it's served. Teach what the Small Catechism says, and point learners to your congregation's leaders for how it works where they worship."}},

{n:5,slug:"the-sending",share:"Why a Lutheran service ends with a blessing and sends people out.",key:"sending",place:"The Sending",short:"Sending",arch:"Gathered",icon:"arrow2",acc:"#2a5a3a",deep:"#183c28",soft:"#d8f0e4",
 question:"What is happening when the service ends?",
 hook:"At the end of many Lutheran services, someone says words like: Go in peace. Serve the Lord. And everyone answers: Thanks be to God. That isn't a polite way of saying it's time to leave. It's the last movement of worship.",
 article:["The Sending is short. It often includes a blessing, a song, and a few words that send everyone out. Many churches use a blessing from the book of Numbers that God gave to Moses: The Lord bless you and keep you.",
  "The old Latin service ended with the words Ite, missa est, which point to people being sent out. That's where the English word Mass comes from. The whole service was named for its ending.",
  "Being sent is different from being dismissed. Dismissed means the event is over. Sent means the work starts now. What happened inside the church goes with you into school, home, work, and wherever your week takes you.",
  "Luther's explanation of the First Article says that God gives us everything we have. His answer to that gift is to thank, praise, serve, and obey God. The Sending is where that serving begins."],
 creed:{name:"The First Article, from Luther's Small Catechism",lines:["I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them; in addition thereto, clothing and shoes, meat and drink, house and homestead, wife and children, fields, cattle, and all my goods; that He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me; for all which I owe it to Him to thank, praise, serve, and obey Him. This is most certainly true."]},
 lines:["all this out of pure, fatherly, divine goodness and mercy","for all which I owe it to Him to thank, praise, serve, and obey Him"],
 readings:[
  {ref:"Numbers 6:24–26",sum:"God gives Moses words of blessing for the priests to speak over the people: may the Lord bless you and keep you, make his face shine on you and be kind to you, look on you with favor, and give you peace.",gloss:[]},
  {ref:"Matthew 28:19–20",sum:"Jesus sends his followers to make disciples of all nations, baptizing and teaching them. He promises to be with them always, to the end of the age.",gloss:[]}],
 terms:{
  BENEDICTION:{type:"word",clue:"From the Latin for speaking good words; a blessing near the end of the service",why:"You leave with God's blessing spoken over you."},
  DISMISSAL:{type:"word",clue:"The last words of the service, such as Go in peace. Serve the Lord",why:"In worship, the goodbye is really a sending."},
  BLESSING:{type:"idea",clue:"Words that ask for God's goodness on someone, like the words from Numbers 6",why:"The same blessing has been spoken over God's people for thousands of years."},
  SERVE:{type:"idea",clue:"What Luther's First Article says we owe God, along with thanks, praise, and obedience",why:"Serving God happens mostly out in the world, with your neighbors."},
  PEACE:{type:"idea",clue:"What the blessing in Numbers ends with, and what the dismissal sends you out in",why:"Peace is God's gift before it is your job."}},
 gospel:"BENEDICTION",quiz:[],
 talk:{q:"What do you usually do right after worship ends?",pick:["talk with people","head to the car","think about what I heard","check my phone","I haven't really thought about it"]},
 go:{title:"Carry the blessing with you.",body:"Write down the blessing your church uses at the end of worship. Put it in your phone or your pocket. Read it once before something hard this week."},
 stampLine:"You learned that the end of worship is a sending, and the serving starts when you walk out the door.",
 parent:{open:"God who sends us back into the week with a blessing, help us go. Amen.",qs:[
  {ask:"\"Do you feel any different at the end of worship than at the start?\"",help:"Either answer is fine",text:"Ask what would help them leave with something to carry."},
  {ask:"\"What's the difference between being sent and being dismissed?\"",help:"If they're not sure",text:"Think of a teacher saying class is over, and a coach saying now go do it. Same moment, different meaning."},
  {ask:"\"What's one thing from worship you could take into this week?\"",help:"If nothing comes to mind",text:"That's okay. Ask what they would want to carry next time."}],
  share:"Tell about a blessing that has stayed with you."},
 leader:{pray:"\"God, let us leave here as people who are sent. Amen.\"",
  tip:"Ask learners what they usually do in the minute after the last words of the service. Then ask what they could do instead.",
  note:"Churches use different blessings and different closing words. Use the ones your congregation says so learners recognize them on Sunday."}},

{n:6,slug:"the-seasons",share:"Why church colors change during the year, and what the seasons mean.",key:"seasons",place:"The Seasons",short:"Seasons",arch:"Gathered",icon:"seasons",acc:"#3a5a6a",deep:"#224048",soft:"#d8eef4",
 question:"Why does the church follow its own calendar?",
 hook:"Walk into church at different times of year and the colors change. Blue or purple. Then white. Then green. Then purple, white, red, and a long stretch of green. Nobody is redecorating for fun. The colors are telling a story.",
 article:["The church year is a calendar that tells the story of Jesus, season by season, and then starts over. It has two big centers: Christmas and Easter. The other seasons lead up to them or follow them.",
  "Advent comes first, four weeks of waiting and getting ready. Many churches use blue, and some use purple. Christmas lasts twelve days, in white. Epiphany celebrates Jesus as the light for all nations. Lent is forty days of getting ready for Easter, usually in purple. Easter lasts fifty days, in white.",
  "Pentecost remembers the day the Holy Spirit came, usually in red. Then comes the long season after Pentecost, usually in green, the color of growing things. It runs through summer and fall until Advent begins again. Colors can differ a little from church to church.",
  "The church year keeps the story of Jesus in front of you all year long. Your regular calendar has school years and holidays. The church calendar adds a second rhythm, one that keeps walking through Jesus' life again and again."],
 creed:{name:"The Second Article, from Luther's Small Catechism",lines:["I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord, who has redeemed me, a lost and condemned creature, purchased and won me from all sins, from death, and from the power of the devil, not with gold or silver, but with His holy, precious blood and with His innocent suffering and death, in order that I may be His own, and live under Him in His kingdom, and serve Him in everlasting righteousness, innocence, and blessedness, even as He is risen from the dead, lives and reigns to all eternity. This is most certainly true."]},
 lines:["true God, begotten of the Father from eternity, and also true man","even as He is risen from the dead, lives and reigns to all eternity"],
 readings:[
  {ref:"Luke 4:16–21",sum:"In his hometown synagogue, Jesus reads from the scroll of Isaiah about good news for the poor and freedom for captives. Then he says: Today this scripture has been fulfilled in your hearing.",gloss:[]},
  {ref:"Ecclesiastes 3:1–4",sum:"The teacher says there is a time for everything: a time to be born and a time to die, a time to weep and a time to laugh, a time to mourn and a time to dance.",gloss:[]}],
 terms:{
  ADVENT:{type:"word",clue:"From the Latin for coming; the four weeks of waiting before Christmas",why:"The church waits for Jesus' birth, and for the day he comes again."},
  EPIPHANY:{type:"word",clue:"From the Greek for showing; the season when Jesus is shown to be the light for all nations",why:"It starts with the wise men following a star."},
  LENT:{type:"word",clue:"The forty days of getting ready for Easter, often marked with purple",why:"The forty days echo Jesus' forty days in the wilderness."},
  PENTECOST:{type:"word",clue:"From the Greek for fiftieth; the day the Holy Spirit came, fifty days after Easter",why:"Many call it the birthday of the church."},
  SEASON:{type:"idea",clue:"A stretch of the church year with its own color and focus",why:"Each season tells a different part of Jesus' story."}},
 gospel:"ADVENT",quiz:[],
 talk:{q:"Which season of the church year means the most to you right now?",pick:["Advent, the waiting","Christmas, the arrival","Lent, the getting ready","Easter, the celebration","the long green season","I need to learn them better first"]},
 go:{title:"Find out what season it is.",body:"Look at the color on the altar or the cloth on the pulpit next time you're at church. Find out which season it is, and what that season remembers. Write it in your pocket."},
 stampLine:"You learned how the church year walks through the story of Jesus, season by season.",
 parent:{open:"God of every season, thank you for a whole year to live inside your story. Amen.",qs:[
  {ask:"\"Which season of the church year do you like best? Why?\"",help:"If they can't name one",text:"Go through them together: Advent, Christmas, Epiphany, Lent, Easter, Pentecost, and the long green season."},
  {ask:"\"What would it look like to let the church calendar shape your week a little?\"",help:"This isn't a trick question",text:"Maybe Advent becomes a time of waiting for something real, along with the countdown to a break."},
  {ask:"\"What season is it right now? What is it about?\"",help:"If you're not sure",text:"Look it up together, or look for the color at church."}],
  share:"Tell about a season or holiday service that stayed with you."},
 leader:{pray:"\"Lord of every season, teach us to live inside your story. Amen.\"",
  tip:"Bring a church-year wheel or draw one. Let learners color the seasons and trace the year from Advent all the way around.",
  note:"Colors and customs vary between congregations. Point to the colors your congregation uses. This stop pairs well with The Big Story book, which follows the whole Bible from start to finish."}},

];

MEMORY.worship={1:"Hebrews 10:25",2:"Psalm 51:10",3:"Isaiah 55:11",4:"1 Corinthians 11:24",5:"Numbers 6:24",6:"Luke 4:21"};

Object.assign(LOOK,{
 "Hebrews 10:24–25":{q:"What does the writer tell believers not to give up?",o:["praying alone","meeting together","reading scripture","singing hymns"],a:1},
 "Acts 2:42":{q:"Which of these did the first believers devote themselves to?",o:["building a temple","the breaking of bread","choosing a king","traveling to Rome"],a:1},
 "Psalm 51:10–12":{q:"What does David ask God to give back to him?",o:["his crown","his health","the joy of being saved","his army"],a:2},
 "Luke 18:13–14":{q:"What did the tax collector pray?",o:["thank you that I am not like others","God, be merciful to me, a sinner","give me riches","make me a leader"],a:1},
 "Isaiah 55:10–11":{q:"What does God compare his word to?",o:["fire and wind","rain and snow","gold and silver","a mighty river"],a:1},
 "Romans 10:14–17":{q:"Where does Paul say faith comes from?",o:["from hearing","from seeing miracles","from hard work","from dreams"],a:0},
 "Luke 22:14–20":{q:"What does Jesus call the cup after supper?",o:["the cup of blessing","the new covenant in his blood","the cup of the prophets","the wine of the feast"],a:1},
 "1 Corinthians 11:23–26":{q:"What does Paul say you do each time you eat this bread and drink this cup?",o:["prove you are holy","tell of the Lord's death until he comes","keep the old law","earn forgiveness"],a:1},
 "Numbers 6:24–26":{q:"What does the blessing end with?",o:["glory","riches","peace","victory"],a:2},
 "Matthew 28:19–20":{q:"What does Jesus promise his followers as he sends them?",o:["that it will be easy","that he will be with them always","that everyone will listen","that they will be rich"],a:1},
 "Luke 4:16–21":{q:"What does Jesus say after reading from Isaiah?",o:["this will happen someday","today this scripture has been fulfilled","ask the priests what it means","go and tell no one"],a:1},
 "Ecclesiastes 3:1–4":{q:"What does the teacher say there is for everything?",o:["a reason","a price","a time","a rule"],a:2}
});

/* ================================================================
   HOW THE CHURCH GOT HERE · chapters 10 to 12
   Lutherans in America, a church around the world, and the church
   saying sorry and working together.
   CONTENT NOTES: Chapter 12 describes the ELCA's own statements; keep it descriptive.
   ================================================================ */
ICON.ship="M3 17l2 4h14l2-4zM12 3v14M12 5l6 8H12M6 17l1-4h5";
ICON.world="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.5 9h17M3.5 15h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18";
ICON.bridge="M3 17h18M5 17v-4a7 7 0 0 1 14 0v4M9 17v-3M15 17v-3";

CHAPTERS.push(
{ n:10, slug:"lutherans-in-america", share:"Swedish settlers, a pastor from Germany, and a church that learned many languages.", key:"america", place:"Lutherans in America", short:"Lutherans in America", arch:"The newcomers", icon:"ship",
  acc:"#5a4a8a", deep:"#3f3368", soft:"#e8e4f4",
  question:"How did Lutherans come to America, and who are they today?",
  hook:"Lutherans came to America on ships, speaking Swedish, German, Norwegian, Danish, Finnish, Slovak, and more. Many were strangers in a new land. Today you'll find out how many of them came together as the ELCA, and who worships in it now.",
  article:[
    "In 1638, Swedish Lutherans settled along the Delaware River. Dutch and German Lutherans gathered in what is now New York, and Danish Lutherans in the Virgin Islands. For a long time, many churches had no pastor at all.",
    "In 1742, a German pastor named Henry Melchior Muhlenberg arrived in Pennsylvania. He traveled from church to church on horseback. In 1748 he helped form the first Lutheran synod in America. Some call him the patriarch of American Lutherans.",
    "In 1832, Jehu Jones was ordained in New York. He was the first Black Lutheran pastor in America, and he started a congregation in Philadelphia. His story is part of our story too.",
    "Each wave of newcomers started churches in its own language. Over many years, many of those churches joined together. In 1988 three of them came together as the ELCA. Its congregations worship in English, Spanish, and many other languages, and they are called to welcome people of every background."
  ],
  readings:[{ ref:"Ruth 1:16", sum:"Ruth, a woman from another land, tells her mother-in-law Naomi she will go where Naomi goes. Your people will be my people, she says, and your God my God.",gloss:[]}],
  terms:{
    IMMIGRANT:{type:"person",clue:"Someone who moves to a new country to live",why:"Most Lutheran congregations in America were started by immigrants."},
    MUHLENBERG:{type:"person",clue:"The German pastor who arrived in 1742 and helped Lutheran churches in America organize",why:"He rode for miles to reach scattered congregations."},
    JONES:{type:"person",clue:"Jehu ___, ordained in 1832 as the first Black Lutheran pastor in America",why:"He started a congregation in Philadelphia. The church remembers him."},
    LANGUAGE:{type:"thing",clue:"Early Lutheran churches in America each worshiped in their own ___",why:"Hearing the gospel in your heart language matters. Luther thought so too."},
    WELCOME:{type:"idea",clue:"What newcomers needed, and what Ruth found among God's people",why:"The church at its best is a place where strangers become family."}
  },
  gospel:"WELCOME", quiz:[],
  talk:{ q:"How could our congregation welcome someone new, from anywhere?", pick:["learn their name","sit with them","share a meal","speak their language","invite them back","ask their story"] },
  go:{ title:"Ask an older member where their family came from.", body:"Did they speak another language at church? Save one thing you learn to your pocket." },
  event:{year:1742,label:"1742",text:"Henry Muhlenberg arrives to help Lutheran churches in America"},
  stampLine:"You met the newcomers who built American Lutheran churches, and the welcome they needed.",
  parent:{ open:"God of every people, thank you for bringing us here. Amen.", qs:[
    {ask:"“Where did our family come from before we lived here?”",help:"Share",text:"Tell what you know. If you don't know, that's a good thing to find out together."},
    {ask:"“What would it feel like to go to church in a language you didn't speak?”",help:"Listen for",text:"Lost, left out, curious. It helps kids notice newcomers."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Luther's question. Maybe: welcome one new person at school or church."}
  ], share:"Tell how our family found this church, or any church." },
  leader:{
    pray:"“God of every people and language, thank you for the ones who carried faith here. Make us welcoming. Amen.”",
    open:{say:"Say “welcome” in any language you know.",ask:"What makes a new place feel welcoming?",tip:"If anyone speaks another language at home, invite them to share."},
    read:{say:"Ruth was a stranger who found a home among God's people.",ask:"What did Ruth promise Naomi?",tip:"Tap Listen for the reading."},
    talk:{say:"Lutherans in America were mostly newcomers. Luther would ask: what does this mean?",ask:"How could we welcome someone new?",tip:"Some students or families may be immigrants. Honor their stories, and never ask anyone about their legal status."},
    close:{say:"“Thank you for everyone who made a home here for the church. Help us make room for others. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: ask where a family came from."}
  }
},
{ n:11, slug:"a-church-around-the-world", share:"Lutherans on every continent, and a pastor who stood up to evil.", key:"world", place:"A church around the world", short:"Around the world", arch:"The worldwide family", icon:"world",
  acc:"#1f6f6b", deep:"#14504d", soft:"#d7eeec",
  question:"Where do Lutherans live today, and what can we learn from them?",
  hook:"If you picture a Lutheran, you might picture someone from Germany or Minnesota. But some of the largest Lutheran churches in the world are in Africa. Today you'll meet the worldwide Lutheran family, and a German pastor who stood up to evil.",
  article:[
    "Lutherans live on every continent where people live. Two of the largest Lutheran churches in the world are in Ethiopia and Tanzania, and each is bigger than the ELCA. There are large Lutheran churches in Madagascar, Indonesia, India, and Namibia too.",
    "Much of that growth came through missionaries, who were sometimes mixed up with colonial power in harmful ways. Even more came through local believers who shared the faith with their neighbors. Today those churches are led by their own people. They send pastors and teachers to other countries, including the United States.",
    "In the 1930s, many churches in Germany went along with the Nazis. A Lutheran pastor named Dietrich Bonhoeffer spoke out. He led a seminary that the Nazis shut down, then kept training pastors in secret. He joined the resistance. On April 9, 1945, weeks before the war in Europe ended, the Nazis executed him. Many churches remember him every April 9.",
    "Bonhoeffer wrote that grace is free, but it is not cheap. It costs God everything, and it calls us to follow Jesus. Lutherans around the world still learn from his courage, and from each other."
  ],
  readings:[{ ref:"Revelation 7:9", sum:"John sees a crowd too big to count, from every nation, tribe, people, and language, standing before God's throne and the Lamb, dressed in white and holding palm branches.",gloss:[]}],
  terms:{
    ETHIOPIA:{type:"place",clue:"An African country that is home to one of the largest Lutheran churches in the world",why:"Christianity in Ethiopia goes back more than 1,600 years. The Lutheran church there grew in the 1900s, much of it through Ethiopian evangelists."},
    TANZANIA:{type:"place",clue:"An East African country with one of the largest Lutheran churches in the world",why:"Its church is bigger than the ELCA."},
    MISSIONARY:{type:"person",clue:"Someone sent to share the good news in another place",why:"Missionaries did good and sometimes harm. Today mission goes in every direction."},
    BONHOEFFER:{type:"person",clue:"The German Lutheran pastor who resisted the Nazis and was killed in 1945",why:"He showed that following Jesus can take courage."},
    GRACE:{type:"idea",clue:"Bonhoeffer said it's free, but it isn't cheap",why:"Grace is God's free gift. It cost God his Son, and it calls us to follow Jesus."}
  },
  gospel:"GRACE", quiz:[],
  talk:{ q:"What could we learn from Lutherans in another part of the world?", pick:["how to pray","how to sing","how to share","how to be brave","how to welcome","how to hope"] },
  go:{ title:"Find one country on a map where Lutherans live, and pray for them.", body:"Ethiopia, Tanzania, Madagascar, Indonesia, or anywhere. Save the country to your pocket." },
  event:{year:1945,label:"1945",text:"Dietrich Bonhoeffer is executed for resisting the Nazis"},
  stampLine:"You met the worldwide Lutheran family, and a pastor whose courage still teaches us.",
  parent:{ open:"God of all nations, thank you for our brothers and sisters around the world. Amen.", qs:[
    {ask:"“Were you surprised where the biggest Lutheran churches are?”",help:"Listen for",text:"Most people are. It's a good way to talk about how big God's family is."},
    {ask:"“When would it take courage to do the right thing?”",help:"If they're not sure",text:"Standing up for someone, telling the truth. Bonhoeffer did it when it was dangerous."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: pray for Christians in one other country each night."}
  ], share:"Tell about someone you admire for standing up for what's right." },
  leader:{
    pray:"“God of every nation, thank you for the whole Lutheran family. Give us courage like Bonhoeffer's. Amen.”",
    open:{say:"Guess: where are the biggest Lutheran churches in the world?",ask:"Why did you guess that?",tip:"Many guess Germany or the Midwest. Let the surprise land."},
    read:{say:"John sees a crowd from every nation worshiping God together.",ask:"Who is in the crowd?",tip:"Tap Listen for the reading. Bring a world map if you can."},
    talk:{say:"God's church is bigger than any one country. Luther would ask: what does this mean?",ask:"What could we learn from Lutherans elsewhere?",tip:"Speak of the churches of Africa and Asia as partners and teachers who have much to give us."},
    close:{say:"“Thank you for our family in every land. Make us brave and kind. Amen.”",ask:"Before we pray: what line will you keep?",tip:"This week's go and do: find a country and pray for it."}
  }
},
{ n:12, slug:"saying-sorry", share:"When the church admits its wrongs, and learns to work with other Christians.", key:"sorry", place:"Saying sorry, working together", short:"Sorry and together", arch:"The repair", icon:"bridge",
  acc:"#8a4f14", deep:"#5c3410", soft:"#f5dfc0",
  question:"How has the church admitted its wrongs, and how is it working with other Christians now?",
  hook:"Churches are made of forgiven sinners, so churches get things wrong too. Sometimes very wrong. Today you'll see how Lutherans have said sorry out loud, and how Christians who once fought are learning to pray together.",
  article:[
    "Luther wrote cruel things about Jewish people late in his life. Centuries later, the Nazis used them to stir up hatred against Jewish people. In 1994 the ELCA rejected those writings and said it was deeply sorry for the harm they caused.",
    "Many churches, including Lutherans, took part in harming Native peoples and in slavery and racism. In 2016 the ELCA rejected the Doctrine of Discovery, the old idea that Christian nations could take Native lands. In 2019 it apologized to people of African descent, and in 2021 to American Indian and Alaska Native people. The ELCA said these apologies were a first step, and that the work of repair would continue.",
    "Lutherans and Catholics split in the 1500s. They went to war, and they stayed apart for centuries. In 1999 they signed a joint statement agreeing on basic truths about the heart of the Reformation: we are made right with God by grace alone, through faith in Christ, and not by anything we do. Some differences remain. In 2016 Lutheran and Catholic leaders prayed together in Sweden to begin marking 500 years since the Reformation.",
    "The ELCA is also in full communion, sharing the Lord's Supper and ministry, with several other churches, including Episcopal, Presbyterian, Reformed, Moravian, United Church of Christ, and United Methodist churches. Jesus prayed that his followers would be one."
  ],
  readings:[{ ref:"Ephesians 2:14", sum:"Paul says Christ is our peace. He has made two groups into one and broken down the wall of hostility that divided them.",gloss:[]}],
  terms:{
    REPENT:{type:"practice",clue:"To admit a wrong and turn around, something churches do too",why:"The church lives by forgiveness. That includes asking for it."},
    APOLOGY:{type:"thing",clue:"What the ELCA offered in 2019 to people of African descent",why:"An apology names the wrong. Then the work of repair begins."},
    DISCOVERY:{type:"idea",clue:"The Doctrine of ___: the old idea, rejected by the ELCA in 2016, that Christian nations could take Native lands",why:"The ELCA said this idea was wrong and had hurt real people."},
    ECUMENISM:{type:"idea",clue:"Christians of different churches working and praying toward unity",why:"It comes from a Greek word for the whole inhabited world."},
    UNITY:{type:"idea",clue:"What Jesus prayed for: that his followers may all be one",why:"Unity doesn't mean everyone is the same. It means we belong to one Lord."}
  },
  gospel:"UNITY", quiz:[],
  talk:{ q:"Why is it hard for a group to say sorry?", pick:["pride","fear of blame","it was long ago","no one wants to go first","it costs something","I'm not sure"] },
  go:{ title:"Pray for another church in your town this week.", body:"A Catholic, Methodist, Baptist, or any church. Pray for them by name. Save which one to your pocket." },
  event:{year:1999,label:"1999",text:"Lutherans and Catholics agree on basic truths about how God makes us right"},
  stampLine:"You saw the church say sorry and reach out, and found out repair is part of the story too.",
  parent:{ open:"God of peace, help us say sorry and forgive at home too. Amen.", qs:[
    {ask:"“Why do you think it matters that a church says sorry out loud?”",help:"Listen for",text:"So people know the wrong was real. So it doesn't happen again."},
    {ask:"“Do you have friends from other churches or faiths?”",help:"If they do",text:"Ask what they've learned from them. Friendships are where unity starts."},
    {ask:"“What does this mean for us this week?”",help:"Why this question",text:"Maybe: if our family owes someone an apology, we make it."}
  ], share:"Tell about a time a real apology made a difference to you." },
  leader:{
    pray:"“God of peace, you break down walls. Give your church honest hearts and open hands. Amen.”",
    open:{say:"Think of a time someone gave you a real apology.",ask:"What made it real?",tip:"Naming the wrong, not making excuses, changing. Write them on the board."},
    read:{say:"Paul says Christ breaks down the walls that divide people.",ask:"What does Christ break down?",tip:"Tap Listen for the reading. The two groups Paul means are Jewish and Gentile believers. Paul writes that God's gifts and calling are not taken back (Romans 11:29)."},
    talk:{say:"Churches need to repent too. Luther would ask: what does this mean?",ask:"Why is it hard for a group to say sorry?",tip:"Students of color, Native students, and Jewish friends may be in the room or in students' families. Keep the focus on the church's responsibility, not on any student. God's forgiveness is sure. People who were harmed get to decide when to trust again."},
    close:{say:"“Make us one, as you prayed, Lord Jesus. Amen.”",ask:"Before we pray: what line will you keep?",tip:"Congratulate the class on finishing the timeline."}
  }
});
MEMORY.church[10]="Ruth 1:16";MEMORY.church[11]="Revelation 7:9";MEMORY.church[12]="Ephesians 2:14";
Object.assign(LOOK,{
 "Ruth 1:16":{q:"Ruth says, “Your people shall be my people, and your God…”",o:["my king","my God","my law","my home"],a:1},
 "Revelation 7:9":{q:"Where does the great multitude come from?",o:["only Israel","every nation, from all tribes and peoples and languages","the twelve apostles","Rome"],a:1},
 "Ephesians 2:14":{q:"What has Christ broken down?",o:["the temple","the dividing wall","the city gates","the law of Moses"],a:1}
});

var TRAIL_KT=[{"key": "eisleben", "name": "Eisleben", "open": "God who knows us by name, thank you for this table and everyone at it. Amen.", "qs": [{"ask": "Martin Luther was baptized the day after he was born, and named for that day's saint, Martin. Do you know the story of your name?", "help": "Listen for", "text": "Any story counts. Names connect us to people and to God's promise at baptism."}, {"ask": "His father, a miner, wanted him to become a lawyer. What do people expect of you, and what do you hope for?", "help": "If they shrug", "text": "Share one hope you have for them that has nothing to do with grades or jobs."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "It builds on Luther's catechism question, “What does this mean?” It turns a story into something you live."}], "share": "Tell the story of their baptism, or how you chose their name."}, {"key": "erfurt", "name": "Erfurt", "open": "God, help us be honest with each other tonight. Amen.", "qs": [{"ask": "Caught in a terrible storm, Luther promised to become a monk. Have you ever made a promise because you were scared?", "help": "Listen for", "text": "Fear-promises are very human. It opens a door to talk about God's promises, which don't depend on ours."}, {"ask": "For years Luther worried he could never be good enough for God. What would you tell him?", "help": "If they say “try harder”", "text": "Luther tried that. What finally helped was learning that God's love is a gift, not a grade."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Luther's own question. Maybe: we don't have to earn love in this family either."}], "share": "Tell about a time you felt you weren't good enough, and someone showed you grace."}, {"key": "wittenberg", "name": "Wittenberg", "open": "God of truth, give us courage and kindness tonight. Amen.", "qs": [{"ask": "Luther wrote ninety-five points for debate because he thought something in the church was wrong. When is it right to speak up?", "help": "Listen for", "text": "Speaking up for someone else, or about something unfair. Honor their examples."}, {"ask": "Is arguing to win different from arguing to fix something?", "help": "If they're not sure", "text": "Luther wanted to reform the church he loved, not to leave it or destroy it."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "It turns history into a choice: where could we speak up, kindly and clearly?"}], "share": "Tell about a time you spoke up, or wish you had."}, {"key": "worms", "name": "Worms", "open": "God, steady us when we feel pressure. Amen.", "qs": [{"ask": "At Worms, powerful people told Luther to take back what he had written. He said his conscience was held captive by the Word of God. Have you ever been pressured to take back something you believed?", "help": "Listen for", "text": "Peer pressure, online pressure, team pressure. All count."}, {"ask": "What helps you stand firm and still be kind?", "help": "If they're stuck", "text": "Friends who share your values, prayer, knowing what you believe before the pressure comes."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Luther's question turns courage into something small and practical."}], "share": "Tell about a time you stood firm, or a time you gave in and what you learned."}, {"key": "wartburg", "name": "Wartburg", "open": "God who speaks, thank you for your word in our own language. Amen.", "qs": [{"ask": "Hiding in a castle, Luther put the New Testament into German so everyone could read it. Why does it matter to read the Bible in your own language?", "help": "Listen for", "text": "So you can understand it yourself instead of being told what it says."}, {"ask": "Luther was stuck in hiding and used the time to make something lasting. What would you make with unexpected time?", "help": "If they say “nothing”", "text": "That's honest. Ask what they'd make if they could make anything."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Maybe: read one verse together, in words you both understand."}], "share": "Show them your Bible and a verse you love."}, {"key": "katharina", "name": "Katharina's House", "open": "God, thank you for everyone who makes our home work. Amen.", "qs": [{"ask": "Katharina von Bora escaped a convent, married Luther, and ran a busy house full of students and guests, plus a farm and a brewery. Who makes our home work, and do we thank them?", "help": "Listen for", "text": "Name the invisible work: cooking, driving, fixing, remembering."}, {"ask": "Luther jokingly called her “my lord Katie.” What makes a good partnership, in a family or a friendship?", "help": "If they giggle", "text": "Good. Then ask: what's one thing a good friend does that you want to do too?"}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Maybe: each person thanks someone at home for something specific."}], "share": "Tell about someone who ran things quietly and well in your family."}, {"key": "coburg", "name": "Coburg", "open": "God, our mighty fortress, be our strength tonight. Amen.", "qs": [{"ask": "Luther wrote “A Mighty Fortress Is Our God” from Psalm 46, for the whole congregation to sing. What song helps you when you're worried?", "help": "Listen for", "text": "Any song. Music is one of the ways God comforts people."}, {"ask": "Why might it matter that the whole church sings, and not the choir alone?", "help": "If they're not sure", "text": "Luther believed faith belongs to everyone. Singing together says: this is ours."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Maybe: sing or play one song together, even badly."}], "share": "Tell about a hymn or song that has carried you through something."}, {"key": "augsburg", "name": "Augsburg", "open": "God, help us say clearly what we believe. Amen.", "qs": [{"ask": "In 1530 Luther's friend Philip Melanchthon wrote down what Lutherans believe, and it was read aloud to the emperor. Why might it help to write down what you believe?", "help": "Listen for", "text": "It helps you remember. It helps others understand. And it helps you talk kindly with people who disagree."}, {"ask": "Melanchthon was careful and gentle. Luther was bold. Which one are you more like?", "help": "If they pick one fast", "text": "Ask what's good about the other kind of person too. Both were needed."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Maybe: each person finishes the sentence “One thing I believe is…”"}], "share": "Finish that sentence yourself first."}, {"key": "catechism", "name": "The Catechism", "open": "God, bless the learning that happens at this table. Amen.", "qs": [{"ask": "Luther wrote the Small Catechism so parents could teach faith at home, around a table like this one. What's something you learned at home that stuck?", "help": "Listen for", "text": "Recipes, sayings, habits. Home is often where faith is learned too."}, {"ask": "Pick one commandment together. What does it look like at school or online?", "help": "If they choose “do not steal”", "text": "Ask about taking credit, or someone's time. Luther's explanations often show what a commandment protects."}, {"ask": "What does this mean?", "help": "Why this question", "text": "Luther asks this again and again in the catechism. Now it's your family's question too."}], "share": "Tell what you remember from your own confirmation or first lessons in faith."}, {"key": "churchyear", "name": "The Church Year", "open": "God of every season, thank you for this time together. Amen.", "qs": [{"ask": "The church has its own calendar with colors for each season. Which season is your favorite, and why?", "help": "Listen for", "text": "Christmas is common. Ask what they'd miss if it disappeared."}, {"ask": "What color is the church right now? What does that season mean?", "help": "If they don't know", "text": "Look it up together, or check on Sunday. Green means growing."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Maybe: mark the season at home with a candle, a color, or a prayer."}], "share": "Tell about a church season or tradition from your childhood."}, {"key": "scripture", "name": "Bible Stories", "open": "God, thank you for the stories that have been told for so long. Amen.", "qs": [{"ask": "What's a Bible story you remember from when you were little?", "help": "Listen for", "text": "Noah, David, Jonah, the Christmas story. Ask what they remember about it."}, {"ask": "Which person in the Bible would you want to have lunch with, and what would you ask?", "help": "If they're stuck", "text": "Offer yours first. Peter and Mary Magdalene are good conversation starters."}, {"ask": "What does this mean for us this week?", "help": "Why this question", "text": "Stories become ours when we ask what they mean for us."}], "share": "Tell which Bible story has meant the most to you, and why."}];
