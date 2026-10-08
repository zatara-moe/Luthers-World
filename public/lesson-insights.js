/* ============================================================
   LUTHER'S WORLD · LESSON INSIGHTS
   Two extra boxes for the catechism stops, keyed by lesson slug:
   - mean:    "What does this mean?" A phrase from the catechism text
              (quoted exactly) beside a plain, everyday meaning.
   - literal: "Taking it literally." Short answers for words that
              trip people up, especially literal thinkers.
   The app shows them in the Read step (English only for now), and
   the public lesson pages at /learn/... are built from the same list.
   Catechism quotes use the 1921 translation the lessons already use.
   ============================================================ */
var LESSON_INSIGHTS = {

/* ---------- The Creed Path ---------- */
"nicaea": {
  mean: [
    ["I believe in God", "I trust God. This is more than knowing facts about God. It's leaning your weight on God."],
    ["creator of heaven and earth", "Everything that exists, seen and unseen, comes from God."],
    ["the communion of saints", "Every Christian, living and dead, is one family. “Saints” here means all of God's people, famous or not."],
    ["the forgiveness of sins", "God doesn't keep a list against you. This is one of the things the creed says we believe."]
  ],
  literal: [
    ["“The holy catholic church.” Does that mean one church body?", "No. Small-c catholic means universal: the whole church, everywhere, in every time. Lutherans say it too."],
    ["Do I have to believe every line before I can say it?", "Christians have always said the creed together, including people with questions. Saying it is a way of standing with the whole church while you keep learning."]
  ]
},
"creation": {
  mean: [
    ["the Father almighty", "God is like the best kind of parent, and nothing is too big for God."],
    ["maker of heaven and earth", "The whole universe, from stars to bugs, is God's work."],
    ["of all that is, seen and unseen", "Things you can see, and things you can't, like love, time, and angels."]
  ],
  literal: [
    ["Is Genesis a science book?", "Many Lutherans read it as true about who made the world and why, without reading it as a science textbook. The creed says who made everything. It doesn't say how long it took."],
    ["“Almighty.” Can God make a rock too heavy to lift?", "That's a famous word puzzle. Almighty means nothing can stop God from keeping promises."]
  ]
},
"caesarea-philippi": {
  mean: [
    ["God's only Son, our Lord", "Jesus is God's Son in a way no one else is: truly God and truly human. Calling him Lord means he is the one who rescued us and claims us as his own."],
    ["conceived by the Holy Spirit, born of the virgin Mary", "Jesus became human by God's own power. He was born as a real human baby."],
    ["suffered under Pontius Pilate", "Pilate was a real Roman governor. Jesus' death happened at a real time and place."],
    ["he will come to judge the living and the dead", "Jesus, who died for us, gets the last word on everything."]
  ],
  literal: [
    ["“He descended to the dead.” Where did Jesus go?", "Some versions say “into hell.” The Bible gives only hints (1 Peter 3:19). What the creed is sure of: Jesus really died, and death couldn't hold him."],
    ["“Seated at the right hand of the Father.” Does God have hands?", "It's a picture. In a king's court, the seat at his right hand was the place of honor and power. It means Jesus rules with the Father."]
  ]
},
"pentecost": {
  mean: [
    ["the Holy Spirit", "God, present with us right now. The Spirit is how God works in people today."],
    ["the resurrection of the body", "God's promise is for whole people, bodies included, not ghosts floating around."],
    ["the life everlasting", "Life with God that death can't end."]
  ],
  literal: [
    ["Is the Holy Spirit a ghost?", "Older English said “Holy Ghost,” which just meant spirit. The Spirit isn't a spooky thing. The Spirit is God, as much as the Father and the Son are."],
    ["Did people really see fire on their heads at Pentecost?", "Acts 2 says they saw something like tongues of fire. “Like” tells you the writer is describing something hard to put into words."]
  ]
},
"your-table": {
  mean: [
    ["God from God, Light from Light", "Jesus is as fully God as the Father is, the way light from a lamp is the same light."],
    ["begotten, not made", "Jesus wasn't created like we were. He has always been God's Son."],
    ["became truly human", "Jesus wasn't pretending. He got hungry, tired, and sad, like us."],
    ["one baptism for the forgiveness of sins", "Baptism happens once, and God's promise in it lasts a whole lifetime."]
  ],
  literal: [
    ["What's the star (*) in the Nicene Creed?", "It marks the words “and the Son.” Churches in the East and West say this line differently. Tap the star in the creed to learn more."],
    ["Do I have to write a perfect statement of faith?", "No. Yours can be short, honest, and unfinished. Luther spent his whole life learning what these words mean."]
  ]
},

/* ---------- Teach Us to Pray ---------- */
"our-father": {
  mean: [
    ["Our Father who art in heaven", "God, who is bigger than everything, is also our parent."],
    ["tenderly invite us", "God gently invites us to come close and trust."],
    ["He is our true Father, and … we are His true children", "You belong in God's family. You don't have to earn your way in."],
    ["with all boldness and confidence", "You can ask God for anything, without being shy about it."]
  ],
  literal: [
    ["Is God a man?", "Jesus called God “Father” to show how close and caring God is. The Bible also compares God to a mother (Isaiah 66:13). God is bigger than any one picture."],
    ["“Who art in heaven.” Is God far away, up in the sky?", "“Art” is old English for “are.” Heaven means God's home, beyond our world. That doesn't make God far. Jesus taught us to talk to God like someone right here."]
  ]
},
"gods-name": {
  mean: [
    ["Hallowed be Thy name", "May God's name be treated as holy."],
    ["God's name is indeed holy in itself", "We can't make God holier. God already is."],
    ["that it may become holy among us also", "We're asking that we, and the people around us, treat God's name with love and respect."],
    ["lead holy lives in accordance with it", "Our lives can show people what God is like."]
  ],
  literal: [
    ["What does “hallowed” mean?", "Holy, or treated as holy. It's the same word as in Halloween, short for All Hallows' Eve, the night before All Saints' Day."],
    ["Does God have a name?", "At the burning bush, God told Moses a name that means something like “I am who I am.” Many English Bibles print it as “the LORD,” in small capital letters."]
  ]
},
"kingdom-and-will": {
  mean: [
    ["Thy kingdom come", "God, bring your good rule into our world."],
    ["without our prayer, of itself", "God's kingdom is coming whether we pray or not."],
    ["that it may come unto us also", "We're asking to be part of it, right where we live."],
    ["The good and gracious will of God", "What God wants is good and kind, not harsh."]
  ],
  literal: [
    ["Is God's kingdom a country?", "No. It isn't a place on a map. It's wherever God's love is in charge: in a hospital room, a classroom, a kitchen."],
    ["If God's will happens anyway, why pray for it?", "Luther's answer: we're asking God to do it among us, too."]
  ]
},
"daily-bread": {
  mean: [
    ["Give us this day our daily bread", "God, give us what we need for today."],
    ["even without our prayer, to all wicked men", "God feeds everyone, even people who never say thanks."],
    ["receive our daily bread with thanksgiving", "We pray so we notice it's a gift, and say thank you."],
    ["good government, good weather, peace, health", "Daily bread means everything we need to live: food, and much more."]
  ],
  literal: [
    ["Is daily bread only bread?", "No. Luther's list includes clothes, a home, family, good friends, good weather, and more."],
    ["Why only ask for today?", "It echoes the manna in the wilderness, which came one day at a time (Exodus 16). It teaches trust, a day at a time."]
  ]
},
"forgive-us": {
  mean: [
    ["forgive us our trespasses", "Forgive the wrong things we've done."],
    ["as we forgive those who trespass against us", "In the same way, we forgive people who wrong us."],
    ["grant them all to us by grace", "God gives good things because God is kind, not because we've earned them."],
    ["heartily forgive and also readily do good", "Forgiving others includes wishing them good instead of harm. It never means letting someone keep hurting you."]
  ],
  literal: [
    ["What's a trespass? Like walking on someone's lawn?", "Close. A trespass is crossing a line you shouldn't cross. Some churches pray “sins” or “debts” instead. They mean the same thing."],
    ["Does forgiving mean I have to stay around someone who hurts me?", "No. Forgiving means letting go of revenge. It doesn't mean staying in danger. If someone is hurting you, tell a pastor, leader, or other trusted adult."]
  ]
},
"deliver-us": {
  mean: [
    ["lead us not into temptation", "Keep us from situations that pull us away from you."],
    ["God, indeed, tempts no one", "God never tries to make us do wrong."],
    ["guard and keep us", "We're asking God to protect us."],
    ["deliver us from all manner of evil", "Rescue us from every kind of harm, to body and soul."]
  ],
  literal: [
    ["Does God tempt us?", "No. Luther says so plainly. We're asking God to guard us when temptation comes from the devil, the world, or our own wants."],
    ["“This vale of tears.” What's a vale?", "An old word for a valley. Luther means this world, where people still get hurt and cry."]
  ]
},
"amen": {
  mean: [
    ["Thine is the kingdom and the power and the glory", "Everything belongs to God, and God can do what we ask."],
    ["these petitions are acceptable to our Father in heaven, and are heard", "God welcomes these prayers and hears them."],
    ["He Himself has commanded us so to pray", "We pray this way because Jesus told us to."],
    ["Yea, yea, it shall be so", "Yes, yes, it will happen."]
  ],
  literal: [
    ["Is Amen like “The End” or “Goodbye”?", "No. Amen is a Hebrew word that means “it's true” or “so be it.” It's saying yes to the prayer."],
    ["Do I have to pray in old words like “Thee” and “Thou”?", "No. You can pray in your own everyday words. The old words are just how this translation was written."]
  ]
},

/* ---------- Ten Words ---------- */
"no-other-gods": {
  mean: [
    ["You shall have no other gods", "Nothing should take God's place in your life."],
    ["fear, love, and trust in God above all things", "Respect God, love God, and lean on God more than anything else."]
  ],
  literal: [
    ["“Fear” God? Should I be scared of God?", "Here “fear” means deep respect, the way you'd respect the ocean. Luther pairs it with love and trust, so it isn't terror."],
    ["I don't have any statues. Can I still have other gods?", "Luther said whatever you trust most is your god. That could be money, popularity, or a phone."]
  ]
},
"name-and-rest": {
  mean: [
    ["You shall not misuse God's name", "Use God's name for good, not for harm or tricks."],
    ["call upon it in every trouble, pray, praise, and give thanks", "God's name is for calling for help, praying, and saying thank you."],
    ["Remember the Sabbath day", "Keep a day for rest and for God."],
    ["gladly hear and learn it", "Make room to hear God's Word and learn from it."]
  ],
  literal: [
    ["Is “Oh my God” a bad word?", "Luther cared most about using God's name to hurt, lie, or trick. Saying it without thinking still treats it as nothing special, so it's worth noticing."],
    ["Does “Sabbath” mean I can't do anything on Sunday?", "No. Luther said it's about gladly hearing God's Word and making room for rest. He didn't give a list of banned chores."]
  ]
},
"home-and-life": {
  mean: [
    ["Honor your father and mother", "Treat your parents, and the people who take care of you, with respect."],
    ["parents and masters", "Parents, and others in charge: teachers, coaches, bosses."],
    ["You shall not murder", "Protect life."],
    ["help and befriend him in every bodily need", "This commandment also asks us to help people who are hurt or in need."]
  ],
  literal: [
    ["What if my parent is hurting me?", "Honoring parents never means keeping quiet about being hurt, and being hurt is never your fault. Tell a pastor, leader, or other trusted adult. You can also call or text Childhelp at 1-800-422-4453, any time. If you're in danger right now, call 911."],
    ["“You shall not murder.” I've never killed anyone. Am I done with this one?", "Luther says it also means not hurting people and helping them when they're in need. Even an unkind word can cut deep."]
  ]
},
"bodies-and-belongings": {
  mean: [
    ["lead a chaste and decent life in words and deeds", "Treat bodies, yours and other people's, with respect, in what you say and do."],
    ["each love and honor his spouse", "Married people keep their promises to each other."],
    ["You shall not steal", "Don't take what belongs to someone else."],
    ["help him to improve and protect his property", "Help your neighbor keep what's theirs."]
  ],
  literal: [
    ["I'm not married. Does this one apply to me?", "Yes. It's about respect for bodies and promises, for everyone. A pastor, leader, or other trusted adult can talk with you more about it."],
    ["“False ware or dealing.” What's that?", "Cheating in buying and selling, like selling something broken as if it works. It's stealing, just sneakier."]
  ]
},
"true-words": {
  mean: [
    ["You shall not give false testimony", "Don't lie about other people."],
    ["belie, betray, slander, or defame", "Don't spread lies, give away secrets, or hurt someone's reputation."],
    ["defend him, speak well of him", "Stand up for people and say good things about them."],
    ["put the best construction on everything", "When you're not sure what someone meant, assume the best."]
  ],
  literal: [
    ["“False testimony.” Is this only about lying in court?", "Court is where it started. Luther applies it to every word we say about other people. That includes what we post online."],
    ["If it's true, can I say it?", "Not always. Luther says to defend people and speak well of them. Sharing a true but hurtful story can still break this commandment."]
  ]
},
"free-to-love": {
  mean: [
    ["You shall not covet", "Don't let wanting what's someone else's take over your heart."],
    ["by a show of right", "Getting something in a way that looks legal but isn't fair."],
    ["help and be of service to him in keeping it", "Help your neighbor hold on to what's theirs."],
    ["urge them to stay and do their duty", "Don't pull people away from their families or jobs. Encourage them to stay faithful."]
  ],
  literal: [
    ["What does “covet” mean?", "To want something that belongs to someone else so much that it eats at you."],
    ["Is it wrong to want nice things?", "Wanting isn't the problem. Coveting is wanting what's your neighbor's in a way that makes you resent them or scheme to get it."]
  ]
},

/* ---------- Washed and Fed ---------- */
"water-and-word": {
  mean: [
    ["not simple water only", "Baptism is more than a splash."],
    ["comprehended in God's command and connected with God's Word", "God's promise is joined to the water."],
    ["It works forgiveness of sins", "In Baptism God forgives."],
    ["to all who believe this", "The gift is received by trusting God's promise."]
  ],
  literal: [
    ["Is baptism water magic?", "No. Luther says it's God's Word with the water that does the work, not the water by itself."],
    ["I'm not baptized. Does that leave me out?", "No. You're welcome here. Baptism is a gift for people of any age. If you're curious, ask a pastor or leader."]
  ]
},
"drowned-and-raised": {
  mean: [
    ["It is not the water indeed that does them", "The water alone isn't what saves."],
    ["faith, which trusts such word of God in the water", "Trusting God's promise receives the gift."],
    ["the old Adam in us … be drowned and die", "The part of us that turns away from God is put to death."],
    ["a new man daily come forth and arise", "Every day God raises us to new life."]
  ],
  literal: [
    ["Who is the “old Adam”? Is someone named Adam inside me?", "No. It's Luther's name for the part of every person that turns away from God, named after the first person in Genesis."],
    ["Should I get baptized again every day?", "No. Baptism happens once. Luther means a baptized person can return to its promise every day, by turning back to God."]
  ]
},
"forgiven-out-loud": {
  mean: [
    ["we confess our sins", "We admit what we've done wrong."],
    ["we receive absolution, that is, forgiveness", "We hear God forgive us."],
    ["as from God Himself", "When a pastor says you're forgiven, it's God's own forgiveness."],
    ["those sins only which we know and feel in our hearts, and which trouble us", "You only need to name what's bothering you. Nobody expects a perfect list."]
  ],
  literal: [
    ["“Absolution.” Is that a cleaning product?", "No. It's an old word for forgiveness, spoken out loud so you can hear it."],
    ["Do Lutherans have to confess privately to a pastor?", "No. Most often Lutherans confess together during worship. Many pastors also offer private confession to anyone who asks. Congregations do this in different ways."]
  ]
},
"the-lords-table": {
  mean: [
    ["the true body and blood of our Lord Jesus Christ", "Jesus' true body and blood are given to us, as he promised."],
    ["under the bread and wine", "Jesus comes to us with the bread and wine."],
    ["Given, and shed for you", "Jesus gives himself for you, personally."],
    ["forgiveness of sins, life, and salvation", "The meal gives the same gifts as the gospel: forgiveness and new life."]
  ],
  literal: [
    ["Is it really Jesus' body? Does the bread change?", "Lutherans believe Jesus is truly present, as he promised. The bread is still bread and the wine is still wine. Lutherans call it a mystery and don't try to explain exactly how."],
    ["Why is it called the Sacrament of the Altar?", "Because the meal is served from the altar, the table at the front of the church."]
  ]
},
"given-for-you": {
  mean: [
    ["It is not the eating and drinking, indeed, that does them", "The gift doesn't come from the food itself."],
    ["the words here written, Given and shed for you", "Jesus' promise is the heart of the meal."],
    ["truly worthy and well prepared", "Ready to receive the meal."],
    ["who has faith in these words", "Being ready means trusting Jesus' promise, not being perfect."]
  ],
  literal: [
    ["Do I have to be good enough to take communion?", "No. Luther says being “worthy” means trusting Jesus' words “for you.” Nobody earns it."],
    ["How old do you have to be?", "It depends on the congregation. Some welcome young children, and some wait until later. Ask a pastor or leader at yours."]
  ]
},
"fed-and-sent": {
  mean: [
    ["Thou hast kept me this night from all harm and danger", "Thank you, God, for keeping me safe last night."],
    ["keep me this day also from sin and all evil", "Keep me safe today, and help me do right."],
    ["into Thy hands I commend myself", "I'm putting myself in your care."],
    ["Let Thy holy angel be with me", "Watch over me."]
  ],
  literal: [
    ["Will an angel follow me around?", "The prayer asks God to protect you. The Bible says God sends angels to help (Psalm 91:11). The point is that you're not alone."],
    ["Who is the “Wicked Foe”?", "The devil, the enemy of God and of us. The prayer asks that evil have no power over you."]
  ]
}
};
