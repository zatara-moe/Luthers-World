/* ============================================================
   VERSE FADE — CONTENT
   Short, rhythmic texts that were written to be memorized.

   The Commandments, Creed, Lord's Prayer, and Daily Prayers use
   the actual 1921 Triglot Concordia translation of Luther's Small
   Catechism, which is in the public domain. It is historic wording,
   not a paraphrase written for this site.
   This is real historic wording, not a paraphrase written for
   this site -- but it is one specific English translation among
   several still in use. If your congregation studies from a
   different edition, use that wording instead. See the note on the
   page itself before you start.

   Each passage carries:
     key    unique id, used for per-player progress
     set    grouping shown in the picker
     name   what the player sees
     lead   the prompt line above the text (never faded)
     text   the passage itself, faded word by word
     world  optional world key, so finishing can stamp a passport
   ============================================================ */
var MEM_SETS = [
  { key: "commandments", name: "The Ten Commandments", blurb: "The 1921 public domain translation. Every explanation begins the same way, which makes them easier to learn together than apart. Pairs with Ten Words." },
  { key: "prayers",      name: "Daily Prayers",        blurb: "The 1921 public domain translation of the blessings and table graces Luther wrote for ordinary days." },
  { key: "creed",        name: "The Creed",            blurb: "The 1921 public domain translation. What Christians confess about the Father, the Son, and the Holy Spirit." },
  { key: "lordsprayer",  name: "The Lord's Prayer",    blurb: "The 1921 public domain translation, the prayer Jesus taught, petition by petition." },
  { key: "sacraments",   name: "Baptism, Confession & Communion", blurb: "The 1921 public domain translation of Luther's answers about God's gifts we can see, touch, and taste. Pairs with Washed and Fed." },
  { key: "life",         name: "Luther's Life",        blurb: "One line from each stop on the trail. Some are his own documented words; some are the idea the stop is best known for. The lead line under each one says which." }
];

var MEM_PASSAGES = [
  /* ── The Ten Commandments ──
     1921 Triglot Concordia translation, public domain. */
  { key:"c1", set:"commandments", world:"catechism",
    name:"The First Commandment",
    lead:"You shall have no other gods.",
    text:"We should fear, love, and trust in God above all things." },
  { key:"c2", set:"commandments", world:"catechism",
    name:"The Second Commandment",
    lead:"You shall not misuse God's name.",
    text:"We should fear and love God that we may not curse, swear, use witchcraft, lie, or deceive by His name, but call upon it in every trouble, pray, praise, and give thanks." },
  { key:"c3", set:"commandments", world:"catechism",
    name:"The Third Commandment",
    lead:"Remember the Sabbath day.",
    text:"We should fear and love God that we may not despise preaching and His Word, but hold it sacred, and gladly hear and learn it." },
  { key:"c4", set:"commandments", world:"catechism",
    name:"The Fourth Commandment",
    lead:"Honor your father and mother.",
    text:"We should fear and love God that we may not despise nor anger our parents and masters, but give them honor, serve, obey, and hold them in love and esteem." },
  { key:"c5", set:"commandments", world:"catechism",
    name:"The Fifth Commandment",
    lead:"You shall not murder.",
    text:"We should fear and love God that we may not hurt nor harm our neighbor in his body, but help and befriend him in every bodily need." },
  { key:"c6", set:"commandments", world:"catechism",
    name:"The Sixth Commandment",
    lead:"You shall not commit adultery.",
    text:"We should fear and love God that we may lead a chaste and decent life in words and deeds, and each love and honor his spouse." },
  { key:"c7", set:"commandments", world:"catechism",
    name:"The Seventh Commandment",
    lead:"You shall not steal.",
    text:"We should fear and love God that we may not take our neighbor's money or property, nor get them by false ware or dealing, but help him to improve and protect his property and business." },
  { key:"c8", set:"commandments", world:"catechism",
    name:"The Eighth Commandment",
    lead:"You shall not give false testimony.",
    text:"We should fear and love God that we may not deceitfully belie, betray, slander, or defame our neighbor, but defend him, speak well of him, and put the best construction on everything." },
  { key:"c9", set:"commandments", world:"catechism",
    name:"The Ninth Commandment",
    lead:"You shall not covet your neighbor's house.",
    text:"We should fear and love God that we may not craftily seek to get our neighbor's inheritance or house, and obtain it by a show of right, but help and be of service to him in keeping it." },
  { key:"c10", set:"commandments", world:"catechism",
    name:"The Tenth Commandment",
    lead:"You shall not covet anything that is your neighbor's.",
    text:"We should fear and love God that we may not estrange, force, or entice away our neighbor's wife, servants, or cattle, but urge them to stay and do their duty." },

  /* ── Daily Prayers ──
     Same 1921 translation. */
  { key:"p1", set:"prayers", world:"catechism",
    name:"Morning Blessing",
    lead:"On waking.",
    text:"I thank Thee, my Heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast kept me this night from all harm and danger; and I pray Thee to keep me this day also from sin and all evil, that all my doings and life may please Thee. For into Thy hands I commend myself, my body and soul, and all things. Let Thy holy angel be with me, that the Wicked Foe may have no power over me. Amen." },
  { key:"p2", set:"prayers", world:"catechism",
    name:"Evening Blessing",
    lead:"Before sleep.",
    text:"I thank Thee, my Heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast graciously kept me this day, and I pray Thee to forgive me all my sins, where I have done wrong, and graciously keep me this night. For into Thy hands I commend myself, my body and soul, and all things. Let Thy holy angel be with me, that the Wicked Foe may have no power over me. Amen." },
  { key:"p3", set:"prayers", world:"catechism",
    name:"Grace Before Meals",
    lead:"Before eating.",
    text:"Lord God, Heavenly Father, bless us and these Thy gifts, which we take from Thy bountiful goodness, through Jesus Christ, our Lord. Amen." },
  { key:"p4", set:"prayers", world:"catechism",
    name:"Grace After Meals",
    lead:"After eating.",
    text:"We thank Thee, Lord God, Father, through Jesus Christ, our Lord, for all Thy benefits, who livest and reignest forever and ever. Amen." },

  /* ── The Creed ──
     Same 1921 translation. */
  { key:"cr1", set:"creed", world:"catechism",
    name:"The First Article: Creation",
    lead:"I believe in God, the Father almighty, maker of heaven and earth.",
    text:"I believe that God has made me and all creatures; that He has given me my body and soul, eyes, ears, and all my limbs, my reason, and all my senses, and still preserves them; in addition thereto, clothing and shoes, meat and drink, house and homestead, wife and children, fields, cattle, and all my goods; that He provides me richly and daily with all that I need to support this body and life, protects me from all danger, and guards me and preserves me from all evil; and all this out of pure, fatherly, divine goodness and mercy, without any merit or worthiness in me; for all which I owe it to Him to thank, praise, serve, and obey Him. This is most certainly true." },
  { key:"cr2", set:"creed", world:"catechism",
    name:"The Second Article: Redemption",
    lead:"I believe in Jesus Christ, God's only Son, our Lord.",
    text:"I believe that Jesus Christ, true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary, is my Lord, who has redeemed me, a lost and condemned creature, purchased and won me from all sins, from death, and from the power of the devil, not with gold or silver, but with His holy, precious blood and with His innocent suffering and death, in order that I may be His own, and live under Him in His kingdom, and serve Him in everlasting righteousness, innocence, and blessedness, even as He is risen from the dead, lives and reigns to all eternity. This is most certainly true." },
  { key:"cr3", set:"creed", world:"catechism",
    name:"The Third Article: Being Made Holy",
    lead:"I believe in the Holy Spirit.",
    text:"I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Ghost has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith; even as He calls, gathers, enlightens, and sanctifies the whole Christian Church on earth, and keeps it with Jesus Christ in the one true faith; in which Christian Church He forgives daily and richly all sins to me and all believers, and at the last day will raise up me and all the dead, and will give to me and to all believers in Christ everlasting life. This is most certainly true." },

  /* ── The Lord's Prayer ──
     Same 1921 translation. */
  { key:"lp1", set:"lordsprayer", world:"catechism",
    name:"The Whole Prayer",
    lead:"The prayer Jesus taught his disciples.",
    text:"Our Father who art in heaven, hallowed be Thy name, Thy kingdom come, Thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. For Thine is the kingdom and the power and the glory forever and ever. Amen." },
  { key:"lp2", set:"lordsprayer", world:"catechism",
    name:"Daily Bread",
    lead:"Give us this day our daily bread. What does this mean?",
    text:"God gives daily bread, even without our prayer, to all wicked men; but we pray in this petition that He would lead us to know it, and to receive our daily bread with thanksgiving." },
  { key:"lp3", set:"lordsprayer", world:"catechism",
    name:"Forgiveness",
    lead:"Forgive us our trespasses, as we forgive those who trespass against us. What does this mean?",
    text:"We pray in this petition that our Father in heaven would not look upon our sins, nor deny such petitions on account of them; for we are worthy of none of the things for which we pray, neither have we deserved them; but that He would grant them all to us by grace; for we daily sin much, and indeed deserve nothing but punishment. So will we verily, on our part, also heartily forgive and also readily do good to those who sin against us." },

  /* ── Baptism, Confession, and the Lord's Supper ──
     Same 1921 translation. */
  { key:"s1", set:"sacraments", world:"catechism",
    name:"What Is Baptism?",
    lead:"Holy Baptism, first part.",
    text:"Baptism is not simple water only, but it is the water comprehended in God's command and connected with God's Word." },
  { key:"s2", set:"sacraments", world:"catechism",
    name:"What Baptism Gives",
    lead:"Holy Baptism, second part.",
    text:"It works forgiveness of sins, delivers from death and the devil, and gives eternal salvation to all who believe this, as the words and promises of God declare." },
  { key:"s3", set:"sacraments", world:"catechism",
    name:"What Confession Is",
    lead:"Confession has two parts.",
    text:"One is that we confess our sins; the other, that we receive absolution, that is, forgiveness, from the confessor as from God Himself, and in no wise doubt, but firmly believe, that by it our sins are forgiven before God in heaven." },
  { key:"s4", set:"sacraments", world:"catechism",
    name:"The Sacrament of the Altar",
    lead:"What is the Sacrament of the Altar?",
    text:"It is the true body and blood of our Lord Jesus Christ, under the bread and wine, for us Christians to eat and to drink, instituted by Christ Himself." },
  { key:"s5", set:"sacraments", world:"catechism",
    name:"Given and Shed for You",
    lead:"The benefit of this eating and drinking.",
    text:"That is shown us in these words: Given, and shed for you, for the remission of sins; namely, that in the Sacrament forgiveness of sins, life, and salvation are given us through these words. For where there is forgiveness of sins, there is also life and salvation." },

  /* ── Luther's Life: one line per stop on the trail ──
     Five of these render documented things Luther is recorded as
     having said or written, put into plain English rather than
     quoted from any one copyrighted translation. The other five
     are the idea a stop is best known for, written for this site.
     The lead line under each one says which kind it is. */
  { key:"life-eisleben", set:"life", world:"eisleben",
    name:"Eisleben: His Last Written Words",
    lead:"Found on a scrap of paper after he died. Among the last things he is recorded as writing.",
    text:"We are beggars. This is true." },
  { key:"life-erfurt", set:"life", world:"erfurt",
    name:"Erfurt: The Vow in the Storm",
    lead:"Caught in a thunderstorm on the road, he is recorded as crying out this vow.",
    text:"Saint Anne, help me. I will become a monk." },
  { key:"life-wittenberg", set:"life", world:"wittenberg",
    name:"Wittenberg: The First Thesis",
    lead:"The opening line of the Ninety-Five Theses, which tradition says he posted on the Wittenberg church door.",
    text:"When our Lord and Master Jesus Christ said, Repent, he meant that the whole life of believers should be one of repentance." },
  { key:"life-worms", set:"life", world:"worms",
    name:"Worms: His Answer to the Emperor",
    lead:"Traditionally remembered as his answer when asked to take back what he had written.",
    text:"Unless I am convinced by scripture or plain reason, I cannot and will not recant. Here I stand. I can do no other." },
  { key:"life-wartburg", set:"life", world:"wartburg",
    name:"Wartburg: How to Translate",
    lead:"His own advice on translating scripture into everyday German, from a letter he wrote in 1530.",
    text:"Do not ask the Latin how to speak German. Ask the mother at home, the children in the street, and the common man in the market, and translate the way they speak." },
  { key:"life-katharina", set:"life", world:"katharina",
    name:"Katharina's House: A Holy Calling",
    lead:"The idea behind Luther's teaching on marriage and everyday work, written for this site.",
    text:"In God's sight, the work of a housewife and the work of a priest are not different at all. Both are callings. Both are holy." },
  { key:"life-coburg", set:"life", world:"coburg",
    name:"Coburg: A Mighty Fortress",
    lead:"The idea behind the hymn he is best known for, written a year or two before his stay at Coburg.",
    text:"God himself takes up the fight for us. He is a fortress that does not fail, a shield against every foe." },
  { key:"life-augsburg", set:"life", world:"augsburg",
    name:"Augsburg: The Heart of the Confession",
    lead:"The core claim of the confession read aloud before the emperor at Augsburg.",
    text:"We are counted righteous before God by grace, for Christ's sake, through faith, and not by our own merit or works." },
  { key:"life-churchyear", set:"life", world:"churchyear",
    name:"The Church Year: A Story Told Again",
    lead:"What the church calendar is for, written for this site.",
    text:"Every year, the church tells the whole story again: Christ's coming, his life, his death, his rising, and the promise that he will come again." },
  { key:"life-scripture", set:"life", world:"scripture",
    name:"Bible Stories: Told to Be Kept",
    lead:"Why the old stories are told and retold, written for this site.",
    text:"The Word of God does not return empty. It goes out, and it creates faith in those who hear it. That is why the stories keep being told." }
];
