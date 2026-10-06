/* ============================================================
   LUTHER'S WORLD · TODAY'S FOUR (game logic)
   Shared by today.html (English) and es/hoy.html (Spanish). All
   screen words come from TXT below; a page can replace them by
   defining window.LW_TODAY_TXT before this script. The word bank is
   LW_TODAY_BANK (today-data.js or es/today-es.js); both banks keep
   the same group order so a given day is the same puzzle in both
   languages.
   ============================================================ */
(function(){
  var EN={
    puzzle:"Puzzle #",today:" · Today",archive:" · From the archive",title:"Today's Four",
    missesLeft:"Misses left ",oneAway:"One away.",notGroup:"Not a group. Try a different four.",tried:"You tried that one already.",
    found:["Yes. One group found.","That's two.","One more to go."],
    perfect:"Perfect sort. No misses.",allFound:"All four, found.",howFit:"Here's how they fit.",
    wonLine:"Every group has a short note above, with a link if you want to go deeper.",
    lostLine:"Four misses ends the puzzle, but not the learning. Each group above explains itself. Tomorrow's is a fresh start.",
    thisWeek:"This week",playToday:"Play today's ›",more:"More puzzles",passport:"Your Passport",learnMore:"Learn more ›",
    shareNote:"Colors only. Nobody sees the answers.",archToday:" Today",hash:"#",
    url:"https://luthersworld.com/today",playHref:"play.html",passHref:"passport.html",self:"today.html"
  };
  var TXT=window.LW_TODAY_TXT||{};Object.keys(EN).forEach(function(k){if(TXT[k]===undefined)TXT[k]=EN[k];});

  var LAUNCH=new Date(2026,9,5); /* puzzle #1. Before this date everyone sees #1. */
  var BANK=LW_TODAY_BANK;
  var es=function(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
  function dayNum(d){return Math.round(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/86400000);}
  var todayN=Math.max(1,dayNum(new Date())-dayNum(LAUNCH)+1);
  var want=parseInt(new URLSearchParams(location.search).get("n"),10);
  var N=(want>=1&&want<=todayN)?want:todayN;
  var isToday=N===todayN;

  /* ---------- build the day's four groups ---------- */
  function buildPuzzle(n){
    var rnd=mulberry32(hashSeed("todays-four-"+n));
    var order=BANK.map(function(g,i){return i;});
    for(var i=order.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),t=order[i];order[i]=order[j];order[j]=t;}
    var picked=[],words={},fams={};
    function ok(g){if(fams[g.f])return false;for(var k=0;k<4;k++)if(words[g.w[k].toLowerCase()])return false;return true;}
    function take(g){picked.push(g);fams[g.f]=1;g.w.forEach(function(w){words[w.toLowerCase()]=1;});}
    [1,2,3,4].forEach(function(tier){
      for(var i=0;i<order.length;i++){var g=BANK[order[i]];if(g.t===tier&&picked.indexOf(g)<0&&ok(g)){take(g);return;}}
      for(var i2=0;i2<order.length;i2++){var g2=BANK[order[i2]];if(picked.indexOf(g2)<0&&ok(g2)){take(g2);return;}}
    });
    picked.sort(function(a,b){return a.t-b.t;});
    var tiles=[];picked.forEach(function(g,gi){g.w.forEach(function(w){tiles.push({w:w,g:gi});});});
    for(var i3=tiles.length-1;i3>0;i3--){var j3=Math.floor(rnd()*(i3+1)),t3=tiles[i3];tiles[i3]=tiles[j3];tiles[j3]=t3;}
    return{n:n,groups:picked,tiles:tiles};
  }
  var P=buildPuzzle(N);

  /* ---------- saved progress, per player ---------- */
  function allSaves(){try{return (typeof LW!=="undefined"&&LW.getSave("today","four"))||{};}catch(e){return{};}}
  function loadState(){var s=allSaves()[N];return s&&s.guesses?s:{guesses:[],solved:[],done:false,won:false};}
  function saveState(){try{if(typeof LW==="undefined")return;var all=allSaves();all[N]=S;var keys=Object.keys(all).sort(function(a,b){return a-b;});while(keys.length>60){delete all[keys.shift()];}LW.setSave("today","four",all);}catch(e){}}
  var S=loadState();
  var order=P.tiles.map(function(t,i){return i;});
  if(S.order&&S.order.length===16)order=S.order;
  var sel=[];

  var board=document.getElementById("tfBoard"),tries=document.getElementById("tfTries"),msg=document.getElementById("tfMsg"),submit=document.getElementById("tfSubmit"),doneBox=document.getElementById("tfDone");
  document.getElementById("tfNum").textContent=TXT.puzzle+N+(isToday?TXT.today:TXT.archive);
  if(!isToday)document.getElementById("tfBackToday").hidden=false;
  document.title=(isToday?TXT.title:TXT.title+" "+TXT.hash+N)+" | Luther's World";

  function tierClass(gi){return "tf-t"+P.groups[gi].t;}
  function remaining(){return order.filter(function(ti){return S.solved.indexOf(P.tiles[ti].g)<0;});}
  function draw(){
    board.innerHTML="";
    S.solved.forEach(function(gi){
      var g=P.groups[gi],d=document.createElement("div");d.className="tf-group "+tierClass(gi);
      d.innerHTML='<b>'+es(g.c)+'</b><span>'+g.w.map(es).join(", ")+'</span>'+(S.done?'<small>'+es(g.x)+' <a href="'+es(g.h)+'">'+TXT.learnMore.replace("›","&rsaquo;")+'</a></small>':'');
      board.appendChild(d);
    });
    remaining().forEach(function(ti){
      var t=P.tiles[ti],b=document.createElement("button");b.type="button";
      b.className="tf-tile"+(sel.indexOf(ti)>-1?" sel":"");
      b.textContent=t.w;b.setAttribute("aria-pressed",sel.indexOf(ti)>-1?"true":"false");b.dataset.ti=ti;
      b.onclick=function(){toggle(ti,b);};
      board.appendChild(b);
    });
    var left=4-S.guesses.filter(function(g){return !g.hit;}).length;
    var dots="";for(var i=0;i<4;i++)dots+='<i class="'+(i<left?"":"used")+'"></i>';
    tries.innerHTML=S.done?"":TXT.missesLeft+dots;
    submit.disabled=sel.length!==4||S.done;
    document.getElementById("tfShuffle").disabled=S.done;document.getElementById("tfClear").disabled=S.done||!sel.length;
    var acts=document.querySelector(".tf-acts");if(acts)acts.style.display=S.done?"none":"";
    fit();
  }
  /* every tile on the board gets the same text size: the largest size at
     which the longest word still fits on one line in its tile */
  var FIT=[1.05,.98,.92,.86,.8,.74,.68,.62];
  function fit(){
    var tiles=board.querySelectorAll(".tf-tile");if(!tiles.length)return;
    for(var i=0;i<FIT.length;i++){
      board.style.setProperty("--tf-fs",FIT[i]+"rem");
      var ok=true;for(var j=0;j<tiles.length;j++){if(tiles[j].scrollWidth>tiles[j].clientWidth+1){ok=false;break;}}
      if(ok)return;
    }
  }
  var fitT;window.addEventListener("resize",function(){clearTimeout(fitT);fitT=setTimeout(fit,120);});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  function toggle(ti,b){
    if(S.done)return;
    var at=sel.indexOf(ti);
    if(at>-1)sel.splice(at,1);else if(sel.length<4)sel.push(ti);else{b.classList.add("shake");setTimeout(function(){b.classList.remove("shake");},400);return;}
    draw();
  }
  function say(t){msg.textContent=t;}
  function check(){
    if(sel.length!==4||S.done)return;
    var gs=sel.map(function(ti){return P.tiles[ti].g;});
    var counts={};gs.forEach(function(g){counts[g]=(counts[g]||0)+1;});
    var best=0,bestG=null;Object.keys(counts).forEach(function(g){if(counts[g]>best){best=counts[g];bestG=+g;}});
    var already=S.guesses.some(function(q){return q.set.slice().sort().join(",")===gs.slice().sort().join(",")&&!q.hit;});
    if(already){say(TXT.tried);return;}
    S.guesses.push({set:gs,hit:best===4});
    if(best===4){
      S.solved.push(bestG);sel=[];
      if(typeof fpSoundFound==="function")fpSoundFound();
      say(S.solved.length<4?TXT.found[S.solved.length-1]:"");
      if(S.solved.length===4)finish(true);
    }else{
      if(typeof fpSoundOops==="function")fpSoundOops();
      say(best===3?TXT.oneAway:TXT.notGroup);
      [].forEach.call(board.querySelectorAll(".tf-tile.sel"),function(b){b.classList.add("shake");});
      var missed=S.guesses.filter(function(g){return !g.hit;}).length;
      if(missed>=4){revealRest();return;}
    }
    saveState();draw();
  }
  function revealRest(){
    say("");var left=[0,1,2,3].filter(function(gi){return S.solved.indexOf(gi)<0;});
    sel=[];
    (function step(){if(!left.length){finish(false);return;}S.solved.push(left.shift());draw();setTimeout(step,reducedMotion()?0:650);})();
  }
  function finish(won,restoring){
    S.done=true;S.won=won;saveState();
    if(!restoring){if(typeof LWPractice!=="undefined")LWPractice.mark();if(won&&typeof fpSoundDone==="function")fpSoundDone();}
    draw();
    var head=won?(S.guesses.length===4?TXT.perfect:TXT.allFound):TXT.howFit;
    var line=won?TXT.wonLine:TXT.lostLine;
    doneBox.innerHTML='<div class="tf-done" id="done"><h2>'+head+'</h2><p>'+line+'</p><div id="tfWeek" class="lw-week-card"><h2>'+TXT.thisWeek+'</h2><div id="tfWeekRing"></div></div><div class="done-actions">'+(isToday?'':'<a class="btn-primary" href="'+TXT.self+'">'+TXT.playToday.replace("›","&rsaquo;")+'</a>')+'<a class="btn-secondary" href="'+TXT.playHref+'">'+TXT.more+'</a><a class="btn-secondary" href="'+TXT.passHref+'">'+TXT.passport+'</a></div></div>';
    if(typeof LWPractice!=="undefined")LWPractice.render(document.getElementById("tfWeekRing"));
    var SQ={1:"🟨",2:"🟩",3:"🟦",4:"🟪"};
    var grid=S.guesses.map(function(q){return q.set.map(function(g){return SQ[P.groups[g].t];}).join("");}).join("\n");
    if(window.LWShare)LWShare.render(document.getElementById("done"),{title:TXT.title+" "+TXT.hash+N,grid:grid,url:TXT.url+(isToday?"":"?n="+N),note:TXT.shareNote,before:document.querySelector("#done .done-actions")});
    if(!restoring)doneBox.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"nearest"});
  }
  document.getElementById("tfSubmit").onclick=check;
  document.getElementById("tfClear").onclick=function(){sel=[];say("");draw();};
  document.getElementById("tfShuffle").onclick=function(){var r=remaining(),solvedT=order.filter(function(ti){return r.indexOf(ti)<0;});for(var i=r.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t;}order=solvedT.concat(r);S.order=order;saveState();draw();};

  /* archive: the last seven days */
  (function(){var el=document.getElementById("tfArch"),all=allSaves(),html="";for(var n=todayN;n>=Math.max(1,todayN-6);n--){var s=all[n];html+='<a href="'+TXT.self+(n===todayN?'':'?n='+n)+'"'+(n===N?' aria-current="page"':'')+'>'+TXT.hash+n+(n===todayN?TXT.archToday:'')+(s&&s.done?' <span class="ok">✓</span>':'')+'</a>';}el.innerHTML=html;})();

  draw();
  if(S.done)finish(S.won,true);
})();
