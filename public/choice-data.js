/* ============================================================
   LUTHER'S WORLD · LUTHER'S CHOICE (the scenes)
   One per trail stop that has a real fork in it. Keep each one:
   scene   you are Martin, present tense, two or three sentences
   opts[]  t: the choice, r: what likely follows, did: true on the
           one he actually took (there can be more than one)
   did     what he did, in plain words, with the date
   cost    what it cost him, honestly
   link    where to go next on this site
   Rules: 8th-grade words, no em dashes, mark tradition as tradition,
   never pretend to know what would have happened on the other paths.
   ============================================================ */
var LW_CHOICES = {
  erfurt: {
    scene: "You are Martin, 21, a law student, face down in the mud outside Stotternheim. Lightning just struck beside you, and you shouted a promise: become a monk. Two weeks later you are standing at the monastery door. Your father is furious. Your friends threw you a goodbye dinner, half sure you were joking.",
    opts: [
      { t: "Keep the vow and go in", did: true, r: "You walk through the door. The years inside are not peaceful: fasting, long confessions, and a fear that never lets up that God is angry with you. The questions that start here will one day change the church." },
      { t: "Ask a priest to release you from a vow made in terror", r: "People did this, and the church allowed it. You would go back to law, and probably practice in Mansfeld near your father's mines. Nobody knows what the Reformation would have looked like without you, only that it would have been someone else's story. What we do know: Luther did not believe he had the right to break a promise made to God." },
      { t: "Finish the degree first, then decide", r: "Sensible. Also not what a terrified 21-year-old does. Luther's pattern for the rest of his life shows up right here: decide, then live with it. Years later he called the vow a mistake and the monastery a gift anyway, because of what he learned there." }
    ],
    did: "He entered the Augustinian monastery in Erfurt on July 17, 1505, and kept the vow.",
    cost: "His father's blessing, for years. A law career. And a decade of fear about whether God was pleased with him, which is the fear his whole life's work would answer.",
    link: { t: "Play Story or History? for Erfurt", h: "../story-or-history.html?stop=erfurt" }
  },
  worms: {
    scene: "You are Martin, April 1521, standing in a hall before the emperor of half of Europe. Your books are stacked on a table. The question is simple: will you take them back? Yesterday you asked for one night to think. It is morning.",
    opts: [
      { t: "Refuse, unless Scripture or clear reason proves you wrong", did: true, r: "You say it in German, then again in Latin. The emperor's edict follows: you are an outlaw, and anyone may kill you without penalty. You leave the city under a promise of safe passage that may or may not hold." },
      { t: "Take it all back, and keep working quietly from the inside", r: "Others chose this and did real good inside the church. Luther believed the one thing at stake, that God's grace is a gift and not for sale, could not be unsaid without lying. He also knew that Jan Hus had recanted nothing and had been burned a hundred years before, after a promise of safe passage." },
      { t: "Take back the harsh books, keep the teaching ones", r: "The emperor's men offered something like this. Luther sorted his books into three kinds and said even his enemies agreed with the first kind. He would not split the difference on the rest. The debate that day was never really about tone." }
    ],
    did: "On April 18, 1521, he said he could not take back his writings unless he was shown from Scripture or clear reason that he was wrong, because his conscience was bound to the word of God. Most records agree he ended, “God help me. Amen.”",
    cost: "His safety, his home, and his legal standing. The Edict of Worms made him an outlaw for the rest of his life. He never left Saxony again without risk.",
    link: { t: "Play Story or History? for Worms", h: "../story-or-history.html?stop=worms" }
  },
  wartburg: {
    scene: "You are Martin, hidden in a castle under a false name. You are an outlaw. You have a Greek New Testament, ink, and a room nobody visits. Down in Wittenberg your friends are changing everything at once, some of it badly, and letters say the town is close to riot. You could stay hidden and safe, or go back.",
    opts: [
      { t: "Stay, and translate", did: true, r: "In about eleven weeks you turn the Greek New Testament into German that a farmer can read. It is printed in September 1522 and sells out in weeks. Meanwhile you are lonely, often ill, and reading reports from Wittenberg that you can do nothing about." },
      { t: "Go back to Wittenberg now, against your prince's advice", did: true, r: "You do this too, in March 1522. You walk back into a town in chaos and preach eight sermons in eight days, asking people to slow down and love their neighbors more than their reforms. Your prince cannot protect you if you are seen. You go anyway." },
      { t: "Flee somewhere the emperor cannot reach", r: "Sensible, and many reformers did. Luther believed the work was in Wittenberg and the German Bible was for Germans. He would probably have been safer, and the New Testament might have waited. What we know is that leaving never seems to have crossed his mind." }
    ],
    did: "Both of the first two. He translated the New Testament in the winter of 1521 to 1522, then returned to Wittenberg in March 1522 to calm the town.",
    cost: "Ten months in hiding, poor health, and a return that put his life at risk again. He chose the town over his own safety twice in one year.",
    link: { t: "Play Story or History? for the Wartburg", h: "../story-or-history.html?stop=wartburg" }
  }
};
