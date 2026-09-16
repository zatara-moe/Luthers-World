/* ============================================================
   VERSE FADE — CONTENT
   Short, rhythmic texts that were written to be memorized.

   Wording is an original plain-English paraphrase prepared for
   this site, not a quotation of any one copyrighted modern
   translation. See the Sources note on the page.

   Each passage carries:
     key    unique id, used for per-player progress
     set    grouping shown in the picker
     name   what the player sees
     lead   the prompt line above the text (never faded)
     text   the passage itself, faded word by word
     world  optional world key, so finishing can stamp a passport
   ============================================================ */
var MEM_SETS = [
  { key: "commandments", name: "The Ten Commandments", blurb: "Luther's short explanation of each one. Every explanation begins the same way, which makes them easier to learn together than apart." },
  { key: "prayers",      name: "Daily Prayers",        blurb: "The blessings and table graces Luther wrote for ordinary days. The shortest texts here, and the most used." },
  { key: "creed",        name: "The Creed",            blurb: "What Christians confess about the Father, the Son, and the Holy Spirit." },
  { key: "lordsprayer",  name: "The Lord's Prayer",    blurb: "The prayer Jesus taught, petition by petition." }
];

var MEM_PASSAGES = [
  /* ── The Ten Commandments ── */
  { key:"c1", set:"commandments", world:"catechism",
    name:"The First Commandment",
    lead:"You shall have no other gods.",
    text:"We should fear, love, and trust God above all things." },
  { key:"c2", set:"commandments", world:"catechism",
    name:"The Second Commandment",
    lead:"You shall not misuse God's name.",
    text:"We should fear and love God, so that we do not use his name to curse, swear, or deceive, but call on it in every trouble, pray, praise, and give thanks." },
  { key:"c3", set:"commandments", world:"catechism",
    name:"The Third Commandment",
    lead:"Remember the Sabbath day.",
    text:"We should fear and love God, so that we do not neglect his word, but hold it sacred and gladly hear and learn it." },
  { key:"c4", set:"commandments", world:"catechism",
    name:"The Fourth Commandment",
    lead:"Honor your father and mother.",
    text:"We should fear and love God, so that we do not despise our parents and those in authority, but honor, serve, obey, love, and value them." },
  { key:"c5", set:"commandments", world:"catechism",
    name:"The Fifth Commandment",
    lead:"You shall not murder.",
    text:"We should fear and love God, so that we do not hurt our neighbor in body, but help and support him in every need." },
  { key:"c6", set:"commandments", world:"catechism",
    name:"The Sixth Commandment",
    lead:"You shall not commit adultery.",
    text:"We should fear and love God, so that we lead a pure and decent life in word and deed, and each love and honor his spouse." },
  { key:"c7", set:"commandments", world:"catechism",
    name:"The Seventh Commandment",
    lead:"You shall not steal.",
    text:"We should fear and love God, so that we do not take our neighbor's money or property, but help him to keep and improve what is his." },
  { key:"c8", set:"commandments", world:"catechism",
    name:"The Eighth Commandment",
    lead:"You shall not give false testimony.",
    text:"We should fear and love God, so that we do not tell lies about our neighbor, betray him, or ruin his name, but defend him, speak well of him, and put the kindest meaning on everything." },
  { key:"c9", set:"commandments", world:"catechism",
    name:"The Ninth Commandment",
    lead:"You shall not covet your neighbor's house.",
    text:"We should fear and love God, so that we do not scheme to get our neighbor's home, but help him to keep it." },
  { key:"c10", set:"commandments", world:"catechism",
    name:"The Tenth Commandment",
    lead:"You shall not covet anything that is your neighbor's.",
    text:"We should fear and love God, so that we do not draw away those who belong to our neighbor, but encourage them to stay and do their duty." },

  /* ── Daily Prayers ── */
  { key:"p1", set:"prayers", world:"catechism",
    name:"Morning Blessing",
    lead:"On waking.",
    text:"I thank you, my heavenly Father, that you have kept me this night from all harm and danger. Keep me this day also from sin and every evil, so that all I do and how I live will please you." },
  { key:"p2", set:"prayers", world:"catechism",
    name:"Evening Blessing",
    lead:"Before sleep.",
    text:"I thank you, my heavenly Father, that you have graciously kept me this day. Forgive me every wrong I have done, and keep me this night, for into your hands I commend myself." },
  { key:"p3", set:"prayers", world:"catechism",
    name:"Grace Before Meals",
    lead:"Before eating.",
    text:"The eyes of all look to you, and you give them their food at the right time. You open your hand and satisfy every living thing." },
  { key:"p4", set:"prayers", world:"catechism",
    name:"Grace After Meals",
    lead:"After eating.",
    text:"We thank you, Lord God, for all your gifts, for your goodness never runs out, and your mercy lasts forever." },

  /* ── The Creed ── */
  { key:"cr1", set:"creed", world:"catechism",
    name:"The First Article: Creation",
    lead:"I believe in God, the Father almighty, maker of heaven and earth.",
    text:"God made me and every creature. He gave me my body and soul, my eyes, ears, and all my members, my reason and all my senses, and he still keeps them. All of this he does out of pure fatherly goodness, without any worth or merit in me." },
  { key:"cr2", set:"creed", world:"catechism",
    name:"The Second Article: Redemption",
    lead:"I believe in Jesus Christ, his only Son, our Lord.",
    text:"Jesus Christ is true God and also true man. He has redeemed me, a lost and condemned person, not with gold or silver, but with his holy and precious blood, so that I may be his own and live under him in his kingdom." },
  { key:"cr3", set:"creed", world:"catechism",
    name:"The Third Article: Being Made Holy",
    lead:"I believe in the Holy Spirit.",
    text:"I cannot by my own reason or strength believe in Jesus Christ my Lord, or come to him. But the Holy Spirit has called me by the gospel, given me his gifts, and kept me in the true faith." },

  /* ── The Lord's Prayer ── */
  { key:"lp1", set:"lordsprayer", world:"catechism",
    name:"The Whole Prayer",
    lead:"The prayer Jesus taught his disciples.",
    text:"Our Father in heaven, hallowed be your name. Your kingdom come. Your will be done on earth as it is in heaven. Give us today our daily bread. Forgive us our sins, as we forgive those who sin against us. Lead us not into temptation, but deliver us from evil." },
  { key:"lp2", set:"lordsprayer", world:"catechism",
    name:"Daily Bread",
    lead:"Give us today our daily bread. What does this mean?",
    text:"God gives daily bread to everyone, even to those who do not ask. We pray here that he would help us know it as a gift, and receive it with thanks." },
  { key:"lp3", set:"lordsprayer", world:"catechism",
    name:"Forgiveness",
    lead:"Forgive us our sins, as we forgive those who sin against us. What does this mean?",
    text:"We pray that our Father would not look at our sins, or refuse us because of them. We do not deserve what we ask, but we pray that he would give it all to us by grace." }
];
