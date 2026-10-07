/* ============================================================
   LUTHER'S WORLD · STUDY (shared by study.html and es/estudiar.html)
   Data comes from study-parts.js or es/study-parts-es.js (window.LW_STUDY_*).
   Every on-screen string comes from window.LW_STUDY_TXT, set by the page
   before this file loads, so one fix lands in both languages.
   ============================================================ */
var TXT = window.LW_STUDY_TXT || {};
var PARTS = window.LW_STUDY_PARTS || [];
var ORDER_EVENTS = window.LW_STUDY_ORDER || [];
var LAW_GOSPEL = window.LW_STUDY_LG || [];

/* ============================================================
   THE SIX CHIEF PARTS — Luther's Small Catechism (1529).
   All wording is taken directly from the 1921 Triglot Concordia
   translation, which is in the public domain. It is the same
   text, in the public domain. No paraphrase.
   ============================================================ */

/* ── ICON GLYPHS — hand-drawn line set, one stroke weight, one visual
   language. Replaces emoji, which render differently on every OS and
   read as placeholder. Concrete shapes chosen so a child can name them. ── */
var GLYPHS = {
  tablet:'<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  cross:'<path d="M12 4v16M7.5 9h9"/><path d="M5.5 13a6.5 6.5 0 0 0 13 0"/>',
  hands:'<path d="M9 20V9.5a1.6 1.6 0 0 1 3.2 0V13"/><path d="M12.2 12.2V8a1.6 1.6 0 0 1 3.2 0v5"/><path d="M15.4 11.5a1.6 1.6 0 0 1 3.2 0V15a5.5 5.5 0 0 1-5.5 5.5H11a4 4 0 0 1-4-4v-2"/><path d="M9 14.5 7.2 13a1.5 1.5 0 0 0-2.1 2.1L7 17"/>',
  drop:'<path d="M12 3.5s6.5 7 6.5 11a6.5 6.5 0 0 1-13 0c0-4 6.5-11 6.5-11z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  home:'<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-8.5"/><path d="M10 20v-4.5a2 2 0 0 1 4 0V20"/>',
  chalice:'<path d="M7.5 4h9l-.8 6.2a3.8 3.8 0 0 1-7.4 0z"/><path d="M12 14.2V19M8.5 19.5h7"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2.2M12 18.8V21M4.2 12H6M18 12h1.8M6.2 6.2l1.3 1.3M16.5 16.5l1.3 1.3M6.2 17.8l1.3-1.3M16.5 7.5l1.3-1.3"/>'
};
function glyphSvg(name){return '<svg class="pc-glyph" viewBox="0 0 24 24" aria-hidden="true">'+(GLYPHS[name]||GLYPHS.tablet)+'</svg>';}

/* ── PARTIAL PROGRESS — the mastered store is binary (done / not done).
   Cards need to show "3 of 10" mid-study, so best-ever match count per
   part is persisted separately. Never decreases. ── */
function loadProg(){try{return JSON.parse(localStorage.getItem("fp_catechism_prog")||"{}")}catch(e){return{}}}
function saveProg(p){try{localStorage.setItem("fp_catechism_prog",JSON.stringify(p))}catch(e){}}
var progress = loadProg();
function recordProg(key,n){
  if(!progress[key]||n>progress[key]){progress[key]=n;saveProg(progress);}
}

function safeReplaceState(url){try{history.replaceState(null,"",url)}catch(e){}}
function loadMastered(){try{return JSON.parse(localStorage.getItem("fp_catechism")||"{}")}catch(e){return{}}}
function saveMastered(m){try{localStorage.setItem("fp_catechism",JSON.stringify(m))}catch(e){}}
var mastered = loadMastered();

var params = new URLSearchParams(location.search);
var currentIdx = 0;
var reqKey = params.get("part");
var matchPicked = !!reqKey;
function setMatchChoose(ex){ var choose=((ex||_curEx)==="match"&&!matchPicked); document.body.classList.toggle("match-choose",choose);
  var t=document.getElementById("partsTitle"), u=document.getElementById("partsSub"); if(t) t.textContent=choose?TXT.pickTitle:TXT.progTitle; if(u) u.textContent=choose?TXT.pickSub:TXT.progSub; }
function pickPart(i){ matchPicked=true; currentIdx=i; safeReplaceState(TXT.page+"?part="+PARTS[i].key); loadPart(); setMatchChoose(); if(typeof renderChips==="function") renderChips("match"); var pa=document.querySelector(".puzzle-area"); if(pa) pa.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"}); }
if(reqKey){var fi = PARTS.findIndex(function(p){return p.key===reqKey}); if(fi>-1) currentIdx = fi;}

var leftEl=document.getElementById("leftCol"), rightEl=document.getElementById("rightCol");
var fillEl=document.getElementById("fill"), ptEl=document.getElementById("ptext");
var doneEl=document.getElementById("done"), dlineEl=document.getElementById("dline");
var statusEl=document.getElementById("matchStatus");
var selLeft=null, selRight=null, matchedCount=0, total=0, curPairs=[];

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

function say(t){statusEl.textContent=t}

function updateTracker(){
  var n=Object.keys(mastered).length;
  document.getElementById("trackerCount").textContent=n+TXT.of+PARTS.length;
}

/* ── RETURN BAR behaviour — IntersectionObserver on the exercise area.
   Bar appears only when the exercise is fully out of view, and only on
   viewports where the part grid actually pushes it off screen. ── */
function initReturnBar(){
  var bar=document.getElementById("retBar"), btn=document.getElementById("retBtn"),
      target=document.querySelector(".puzzle-area");
  if(!bar||!btn||!target)return;
  btn.addEventListener("click",function(){
    var t=forwardTarget();
    if(t) t.go(); else target.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"});
  });
  if(!("IntersectionObserver" in window))return;
  new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      bar.classList.toggle("show", !en.isIntersecting && bar.dataset.enabled!=="0");
    });
  },{threshold:0, rootMargin:"-70px 0px 0px 0px"}).observe(target);
}
function updateReturnName(){ updateForwardBar(); }

function buildPartGrid(){
  var el=document.getElementById("partGrid");el.innerHTML="";
  var CIRC=176; /* 2*pi*28, matches r=28 in the ring svg */
  PARTS.forEach(function(p,i){
    var a=document.createElement("a");
    var got=!!mastered[p.key];
    var tot=p.pairs.length;
    var made=got?tot:(progress[p.key]||0);
    a.className="pc"+(i===currentIdx?" on":"")+(got?" done":"");
    a.href=TXT.page+"?part="+p.key;

    var offset=CIRC-(tot?made/tot:0)*CIRC;
    var ring='<svg class="pc-ring" viewBox="0 0 62 62" aria-hidden="true">'+
      '<circle class="rbg" cx="31" cy="31" r="28"/>'+
      '<circle class="rfg" cx="31" cy="31" r="28" stroke-dasharray="'+CIRC+'" stroke-dashoffset="'+offset+'"/></svg>';

    var label=got?('<span class="pc-done">'+TXT.allLearned(tot)+'</span>')
      :(made>0?('<span class="pc-count">'+made+TXT.of+tot+TXT.matchedSfx+'</span>')
              :('<span class="pc-count">'+tot+TXT.toMatch+'</span>'));

    var tail=got
      ?'<span class="pc-check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg></span>'
      :'<svg class="pc-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

    a.innerHTML='<span class="pc-badge">'+ring+glyphSvg(p.icon)+'</span>'+
      '<span class="pc-text"><span class="pc-name">'+p.name+'</span>'+label+'</span>'+tail;

    a.addEventListener("click",function(e){e.preventDefault();pickPart(i);});
    el.appendChild(a);
  });
}

function loadPart(){
  var p=PARTS[currentIdx];
  document.getElementById("partName").textContent=p.name;
  document.getElementById("partSub").innerHTML=esc(p.sub)+(TXT.srcNote?' <span class="small" style="display:block;margin-top:4px;color:var(--ink3)">'+esc(TXT.srcNote)+'</span>':"");
  document.getElementById("leftLabel").textContent=p.leftLabel;
  document.title=TXT.exLabel.match[0]+": "+p.name+" | Luther's World";
  curPairs=p.pairs.map(function(pair,i){return{id:"p"+i,term:pair[0],meaning:pair[1]}});
  total=curPairs.length;matchedCount=0;
  selLeft=null;selRight=null;
  doneEl.classList.remove("show");
  say("\u00a0");
  if(typeof LWGloss!=="undefined"){LWGloss.close();document.getElementById("matchWords").innerHTML=LWGloss.chips(p.pairs.map(function(x){return x[0]+" "+x[1];}));}
  drawColumns();
  updateProg();
  buildPartGrid();
  updateReturnName();
}

function drawColumns(){
  leftEl.innerHTML="";rightEl.innerHTML="";
  curPairs.forEach(function(pair){
    var b=document.createElement("button");
    b.className="mcard term"+(pair.done?" matched":"");
    b.disabled=!!pair.done;
    b.innerHTML=(pair.done?'<span class="mtick">\u2713</span>':'')+pair.term;
    b.dataset.id=pair.id;
    if(!pair.done)b.addEventListener("click",function(){pickLeft(pair.id,b)});
    leftEl.appendChild(b);
  });
  shuffle(curPairs).forEach(function(pair){
    var b=document.createElement("button");
    b.className="mcard"+(pair.done?" matched":"");
    b.disabled=!!pair.done;
    b.innerHTML=(pair.done?'<span class="mtick">\u2713</span>':'')+pair.meaning;
    b.dataset.id=pair.id;
    if(!pair.done)b.addEventListener("click",function(){pickRight(pair.id,b)});
    rightEl.appendChild(b);
  });
}

function clearSel(){
  leftEl.querySelectorAll(".mcard.sel").forEach(function(x){x.classList.remove("sel")});
  rightEl.querySelectorAll(".mcard.sel").forEach(function(x){x.classList.remove("sel")});
}
function pickLeft(id,el){
  if(el.classList.contains("matched"))return;
  clearLeftSel();selLeft={id:id,el:el};el.classList.add("sel");
  tryMatch();
}
function pickRight(id,el){
  if(el.classList.contains("matched"))return;
  clearRightSel();selRight={id:id,el:el};el.classList.add("sel");
  tryMatch();
}
function clearLeftSel(){leftEl.querySelectorAll(".mcard.sel").forEach(function(x){x.classList.remove("sel")})}
function clearRightSel(){rightEl.querySelectorAll(".mcard.sel").forEach(function(x){x.classList.remove("sel")})}

function tryMatch(){
  if(!selLeft||!selRight)return;
  if(selLeft.id===selRight.id){
    var pair=curPairs.find(function(p){return p.id===selLeft.id});
    pair.done=true;
    selLeft.el.classList.remove("sel");selLeft.el.classList.add("matched");selLeft.el.disabled=true;selLeft.el.innerHTML='<span class="mtick">\u2713</span>'+pair.term;
    selRight.el.classList.remove("sel");selRight.el.classList.add("matched");selRight.el.disabled=true;selRight.el.innerHTML='<span class="mtick">\u2713</span>'+pair.meaning;
    matchedCount++;
    say(matchedCount===total?TXT.allMatchedBang:TXT.rightToGo(total-matchedCount));
    updateProg();
    recordProg(PARTS[currentIdx].key, matchedCount);
    buildPartGrid();
    selLeft=null;selRight=null;
    if(matchedCount===total)finishPart();
  }else{
    say(TXT.notQuiteRead);
    selLeft.el.classList.add("wrong");selRight.el.classList.add("wrong");
    var l=selLeft.el,r=selRight.el;
    setTimeout(function(){
      l.classList.remove("sel","wrong");r.classList.remove("sel","wrong");
    },340);
    selLeft=null;selRight=null;
  }
}

function updateProg(){
  fillEl.style.width=(total?matchedCount/total*100:0)+"%";
  ptEl.textContent=matchedCount===total&&total>0?TXT.allMatched:matchedCount+TXT.of+total;
}

function finishPart(){
  var p=PARTS[currentIdx];
  mastered[p.key]=Date.now();
  if(typeof fpStamp==="function") fpStamp("catechism","study");
  if(typeof LWReview!=="undefined"){
    p.pairs.forEach(function(pair,i){
      LWReview.start(TXT.catPrefix+p.key+":"+i,{kind:"catechism",name:pair[0],answer:pair[1],part:p.name});
    });
  }
  if(typeof fpSoundDone==="function") fpSoundDone();
  saveMastered(mastered);
  updateTracker();
  buildPartGrid();
  renderChips(_curEx);
  updateForwardBar();
  setTimeout(function(){
    dlineEl.textContent=TXT.partDone(p.name);
    doneEl.classList.add("show");
  },400);
}

document.getElementById("nextBtn").addEventListener("click",function(){
  currentIdx=(currentIdx+1)%PARTS.length;
  safeReplaceState(TXT.page+"?exercise=match&part="+PARTS[currentIdx].key);
  loadPart();
  window.scrollTo({top:0,behavior:"smooth"});
});

/* ============================================================
   ORDER THE EVENTS — the eight biographical stops, in the real
   order they happened. Years are for checking only; they aren't
   shown until you ask to check your answer.
   ============================================================ */

var orderCurrent=[];
function shuffleOrder(){
  orderCurrent=shuffle(ORDER_EVENTS);
  document.getElementById("orderDone").classList.remove("show");
  document.getElementById("orderStatus").textContent="\u00a0";
  drawOrderList();
}
function drawOrderList(){
  var el=document.getElementById("orderList");el.innerHTML="";
  orderCurrent.forEach(function(item,i){
    var row=document.createElement("div");row.className="order-item";
    row.innerHTML=
      '<span class="oi-motif">'+item.motif+'</span>'+
      '<span class="oi-text"><span class="oi-name">'+item.name+'</span><br><span class="oi-tag">'+item.tag+'</span></span>'+
      '<span class="oi-year" style="visibility:hidden">'+item.year+'</span>'+
      '<span class="order-moves"><button data-dir="up" '+(i===0?"disabled":"")+'>\u2191</button>'+
      '<button data-dir="down" '+(i===orderCurrent.length-1?"disabled":"")+'>\u2193</button></span>';
    row.querySelector('[data-dir="up"]').addEventListener("click",function(){moveItem(i,-1)});
    row.querySelector('[data-dir="down"]').addEventListener("click",function(){moveItem(i,1)});
    el.appendChild(row);
  });
}
function moveItem(i,dir){
  var j=i+dir;
  if(j<0||j>=orderCurrent.length)return;
  var t=orderCurrent[i];orderCurrent[i]=orderCurrent[j];orderCurrent[j]=t;
  drawOrderList();
}
function checkOrder(){
  var rows=document.querySelectorAll("#orderList .order-item");
  var allCorrect=true;
  orderCurrent.forEach(function(item,i){
    var correct=item.key===ORDER_EVENTS[i].key;
    if(!correct)allCorrect=false;
    var row=rows[i];
    row.classList.remove("correct","incorrect");
    row.classList.add(correct?"correct":"incorrect");
    row.querySelector(".oi-year").style.visibility="visible";
  });
  if(allCorrect){
    document.getElementById("orderStatus").textContent="\u00a0";
    document.getElementById("orderDline").textContent=TXT.orderDone;
    document.getElementById("orderDone").classList.add("show");
    if(typeof fpStamp==="function") fpStamp("eisleben","study");
  }else{
    document.getElementById("orderStatus").textContent=TXT.orderNotYet;
  }
}
document.getElementById("orderCheckBtn").addEventListener("click",checkOrder);
document.getElementById("orderShuffleBtn").addEventListener("click",shuffleOrder);
document.getElementById("orderAgainBtn").addEventListener("click",function(){shuffleOrder();window.scrollTo({top:0,behavior:"smooth"})});

/* ============================================================
   LAW OR GOSPEL — the core Lutheran distinction. Wording here
   is an original paraphrase, not a quotation of any copyrighted
   Bible translation. Law = what God commands, or the verdict it
   leaves us with. Gospel = what God freely gives because of Christ.
   ============================================================ */

var lgSet=[],lgIdx=0,lgCorrectCount=0,lgMarks=[];
function startLawGospel(){
  /* ten at a time, a fresh mix each set; 26 in a row was too many for one sitting */
  lgSet=shuffle(LAW_GOSPEL).slice(0,10);lgIdx=0;lgCorrectCount=0;lgMarks=[];
  document.getElementById("lgDone").classList.remove("show");
  showLgCard();
}
function showLgCard(){
  document.getElementById("lgFeedback").classList.remove("show","right","wrong");
  document.getElementById("lgNextWrap").style.display="none";
  document.getElementById("lgLawBtn").disabled=false;
  document.getElementById("lgGospelBtn").disabled=false;
  document.getElementById("lgLawBtn").classList.remove("picked");
  document.getElementById("lgGospelBtn").classList.remove("picked");
  document.querySelector(".lg-choices").style.display="";
  document.getElementById("lgProgress").textContent=TXT.statement+(lgIdx+1)+TXT.of+lgSet.length;
  if(typeof LWGloss!=="undefined"){LWGloss.close();document.getElementById("lgStatement").innerHTML=LWGloss.mark(lgSet[lgIdx].text);}
  else document.getElementById("lgStatement").textContent=lgSet[lgIdx].text;
}
function answerLg(choice){
  var item=lgSet[lgIdx];
  var right=choice===item.answer;
  if(right)lgCorrectCount++;lgMarks.push(right);
  document.getElementById("lgLawBtn").disabled=true;
  document.getElementById("lgGospelBtn").disabled=true;
  document.getElementById(choice==="law"?"lgLawBtn":"lgGospelBtn").classList.add("picked");
  document.getElementById("lgNextBtn").textContent=lgIdx>=lgSet.length-1?TXT.seeHow:TXT.nextStatement;
  var fb=document.getElementById("lgFeedback");
  fb.classList.add("show",right?"right":"wrong");
  document.getElementById("lgVerdict").textContent=right?TXT.lgRight(TXT.lgName(item.answer)):TXT.lgWrong(TXT.lgName(item.answer));
  document.getElementById("lgExplain").textContent=item.explain;
  document.getElementById("lgNextWrap").style.display="block";
}
document.getElementById("lgLawBtn").addEventListener("click",function(){answerLg("law")});
document.getElementById("lgGospelBtn").addEventListener("click",function(){answerLg("gospel")});
document.getElementById("lgNextBtn").addEventListener("click",function(){
  lgIdx++;
  if(lgIdx>=lgSet.length){
    document.getElementById("lgNextWrap").style.display="none";
    document.querySelector(".lg-choices").style.display="none";
    document.getElementById("lgProgress").textContent=TXT.setDone;
    document.getElementById("lgDline").textContent=TXT.lgDone(lgCorrectCount,lgSet.length);
    document.getElementById("lgDone").classList.add("show");
    if(typeof fpStamp==="function" && lgCorrectCount>=Math.ceil(lgSet.length*0.67)) fpStamp("catechism","study");
    if(window.LWShare){var rows=[];for(var r=0;r<lgMarks.length;r+=7)rows.push(lgMarks.slice(r,r+7).map(function(m){return m?LWShare.SQ.yes:LWShare.SQ.no;}).join(""));LWShare.render(document.getElementById("lgDone"),{title:TXT.lgShareTitle(lgSet.length),grid:rows.join("\n"),url:TXT.shareUrl,note:TXT.lgShareNote,before:document.getElementById("lgAgainBtn")});}
  }else{
    showLgCard();
  }
});
document.getElementById("lgAgainBtn").addEventListener("click",function(){startLawGospel();window.scrollTo({top:0,behavior:"smooth"})});

/* ============================================================
   EXERCISE ROUTER
   ============================================================ */

/* ============================================================
   KEY TERMS BY STOP
   The eleven stops each carry their own clue set in worlds.js,
   written for the crossword. A clue and its answer are already a
   study pair, so this exercise reads them straight from there.
   No second copy of the content to keep in step, and Study stops
   being three exercises that are the same for every stop.
   ============================================================ */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
var TM_KEYS = (typeof WORLDS !== "undefined") ? Object.keys(WORLDS) : [];
/* CHURCH WORDS: the glossary groups become decks for this same exercise.
   The clue is the plain meaning, the answer is the word. Each group is
   split into sets of up to eight, so a whole group gets covered over a
   few sittings. The word itself is hidden inside its own meaning. */
var CW = {};
(function(){
  if(typeof LW_GLOSSARY==="undefined"||typeof LW_GLOSS_CATS==="undefined") return;
  function mask(m,forms){var out=m;forms.forEach(function(f){f=String(f).trim();if(f.length<4)return;var re=new RegExp("(^|[^\\p{L}])("+f.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?:s|es)?)(?![\\p{L}])","giu");out=out.replace(re,"$1___");});return out;}
  LW_GLOSS_CATS.forEach(function(c){
    var clues={},terms=[];
    LW_GLOSSARY.forEach(function(e){
      if(e.c!==c[0]) return;
      var word=e.t.split(",")[0].trim(); if(word.length>26||clues[word]) return;
      var forms=[e.t,word].concat(e.k||[]).concat(e.t.split(",").map(function(x){return x.trim();}));
      clues[word]=mask(e.m,forms); terms.push(word);
    });
    if(terms.length<4) return;
    var n=Math.ceil(terms.length/8), size=Math.ceil(terms.length/n), rounds=[];
    for(var i=0;i<terms.length;i+=size) rounds.push(terms.slice(i,i+size));
    CW["cw-"+c[0]]={name:c[1],motif:"",flavor:"",clues:clues,rounds:rounds,words:true};
  });
})();
var CW_KEYS=Object.keys(CW);
function tmW(k){ return CW[k]||WORLDS[k]; }
function tmKeys(){ return _curEx==="words"?CW_KEYS:TM_KEYS; }
function tmLoadRound(){ if(typeof LW==="undefined") return {}; var s=LW.getSave("terms","rounds"); return (s&&s.r)?s.r:{}; }
function tmSaveRound(r){ if(typeof LW!=="undefined") LW.setSave("terms","rounds",{r:r,at:Date.now()}); }
var tmRound=tmLoadRound();
function cwRoundsLeft(k){ var w=CW[k]; if(!w) return 0; return Math.max(0,w.rounds.length-(tmRound[k]||0)); }
var tmWorld = TM_KEYS[0] || null;
var tmPairs = [], tmMatched = {}, tmSelLeft = null, tmSelRight = null, tmLock = false;
/* one-at-a-time state: which clue is up, which words were tried, whether it's answered */
var tmOrder = [], tmIdx = 0, tmTried = [], tmHit = false;
function tmGetMode(){
  if(typeof LW==="undefined") return "one";
  var m=LW.getSave("terms","mode");
  return (m&&m.mode==="all")?"all":"one";
}
function tmSetMode(m){
  if(typeof LW!=="undefined") LW.setSave("terms","mode",{mode:m});
  tmRender();
}

function tmLoadDone(){
  if(typeof LW==="undefined") return {};
  var s=LW.getSave("terms","progress");
  return (s&&s.worlds)?s.worlds:{};
}
function tmSaveDone(d){
  if(typeof LW==="undefined") return;
  LW.setSave("terms","progress",{worlds:d,at:Date.now()});
}
var tmDone = tmLoadDone();

function tmBuild(){
  if(!tmWorld||typeof WORLDS==="undefined"||!tmW(tmWorld)) return;
  var w=tmW(tmWorld), clues=w.clues||{};
  var terms=Object.keys(clues);
  /* eight at a time keeps a phone screen workable and a class session short */
  var seed=0; for(var i=0;i<tmWorld.length;i++) seed=(seed*31+tmWorld.charCodeAt(i))>>>0;
  terms=terms.slice().sort();
  var picked=[];
  for(var n=0;n<terms.length&&picked.length<8;n++){
    picked.push(terms[(n*7+seed)%terms.length]);
    picked=picked.filter(function(v,ix,a){return a.indexOf(v)===ix;});
  }
  if(picked.length<Math.min(8,terms.length)) picked=terms.slice(0,8);
  if(w.rounds) picked=w.rounds[(tmRound[tmWorld]||0)%w.rounds.length];
  tmPairs=picked.map(function(t){return {term:t, clue:clues[t]};});
  tmMatched={}; tmSelLeft=null; tmSelRight=null; tmLock=false;
  tmOrder=tmShuffled(tmPairs,7).map(function(p){return p.term;}); tmIdx=0; tmTried=[]; tmHit=false;
  document.getElementById("termsDone").classList.remove("show");
  tmRender();
}

function tmShuffled(arr,salt){
  var out=arr.slice(), seed=salt;
  for(var i=out.length-1;i>0;i--){
    seed=(seed*1103515245+12345)>>>0;
    var j=seed%(i+1); var t=out[i]; out[i]=out[j]; out[j]=t;
  }
  return out;
}

function tmRender(){
  var w=tmW(tmWorld);
  /* the stop picker now lives in the chip strip above the exercise */
  document.getElementById("tmBlurb").textContent =
    (w.rounds?TXT.setOf(((tmRound[tmWorld]||0)%w.rounds.length)+1,w.rounds.length):(w.flavor||"")) + (tmGetMode()==="one" ? TXT.pickWord : TXT.matchClue);
  var got=Object.keys(tmMatched).length;
  document.getElementById("tmProgress").textContent = got+TXT.of+tmPairs.length+TXT.matchedSfx;

  var mode=tmGetMode();
  var mOne=document.getElementById("tmModeOne"), mAll=document.getElementById("tmModeAll");
  mOne.classList.toggle("on",mode==="one"); mOne.setAttribute("aria-pressed",mode==="one"?"true":"false");
  mAll.classList.toggle("on",mode==="all"); mAll.setAttribute("aria-pressed",mode==="all"?"true":"false");
  document.getElementById("tmOne").style.display = mode==="one" ? "" : "none";
  document.getElementById("tmAll").style.display = mode==="all" ? "" : "none";
  if(mode==="one"){ tmRenderOne(); return; }

  var L=document.getElementById("tmLeft"), R=document.getElementById("tmRight");
  L.innerHTML=""; R.innerHTML="";
  tmShuffled(tmPairs,7).forEach(function(p){
    var b=document.createElement("button");
    b.className="tm-item"+(tmMatched[p.term]?" done":"")+(tmSelLeft===p.term?" sel":"");
    b.type="button"; b.textContent=p.clue;
    if(!tmMatched[p.term]) b.onclick=function(){ tmPickLeft(p.term,b); };
    L.appendChild(b);
  });
  tmShuffled(tmPairs,23).forEach(function(p){
    var b=document.createElement("button");
    b.className="tm-item"+(tmMatched[p.term]?" done":"")+(tmSelRight===p.term?" sel":"");
    b.type="button"; b.innerHTML='<span class="tm-word">'+esc(p.term)+'</span>';
    if(!tmMatched[p.term]) b.onclick=function(){ tmPickRight(p.term,b); };
    R.appendChild(b);
  });
}

function tmPickLeft(term,el){ if(tmLock)return; tmSelLeft=term; tmRender(); tmTry(); }
function tmPickRight(term,el){ if(tmLock)return; tmSelRight=term; tmRender(); tmTry(); }

function tmTry(){
  if(!tmSelLeft||!tmSelRight) return;
  var a=tmSelLeft, b=tmSelRight;
  if(a===b){
    tmMatched[a]=1; tmSelLeft=null; tmSelRight=null;
    if(typeof fpSoundFound==="function") fpSoundFound();
    tmRender();
    if(Object.keys(tmMatched).length===tmPairs.length) tmFinish();
  }else{
    tmLock=true;
    var items=document.querySelectorAll(".tm-item.sel");
    for(var i=0;i<items.length;i++) items[i].classList.add("wrong");
    if(typeof fpSoundOops==="function") fpSoundOops();
    setTimeout(function(){ tmSelLeft=null; tmSelRight=null; tmLock=false; tmRender(); },420);
  }
}

/* ---------- one at a time ---------- */
function tmSpeak(text){
  try{
    return; /* read-aloud removed */
    if(!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text); u.rate=0.92;
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function tmChoicesFor(term){
  /* the answer plus three other words from this same stop, so every
     wrong choice is still something worth learning */
  var w=tmW(tmWorld), clues=w.clues||{};
  var pool=Object.keys(clues).filter(function(t){return t!==term;});
  (w.pool||[]).forEach(function(t){ if(t!==term&&pool.indexOf(t)<0) pool.push(t); });
  var salt=0; for(var i=0;i<term.length;i++) salt=(salt*31+term.charCodeAt(i))>>>0;
  var pick=tmShuffled(pool,salt).slice(0,3);
  pick.push(term);
  return tmShuffled(pick,salt+13);
}
function tmCurrent(){
  while(tmIdx<tmOrder.length && tmMatched[tmOrder[tmIdx]] && !tmHit) tmIdx++;
  return tmIdx<tmOrder.length ? tmOrder[tmIdx] : null;
}
/* church words in a clue are tappable, unless the meaning would give the answer away */
function tmClueHtml(clue,term){
  if(typeof LWGloss==="undefined"||!clue)return esc(clue||"");
  var ans=String(term||"").toLowerCase();
  return LWGloss.mark(clue,{skip:function(e){var all=(e.t+" "+e.m+" "+(e.n||"")+" "+(e.k||[]).join(" ")).toLowerCase();return ans.length>2&&all.indexOf(ans)>-1;}});
}
function tmRenderOne(){
  if(typeof LWGloss!=="undefined")LWGloss.close();
  var box=document.getElementById("tmOne"); box.innerHTML="";
  var got=Object.keys(tmMatched).length, total=tmPairs.length;
  var term=tmCurrent();
  var bar=document.createElement("div"); bar.className="tm-bar";
  bar.innerHTML='<div class="tm-track"><div class="tm-fill" style="width:'+(total?Math.round(got/total*100):0)+'%"></div></div>'+
    '<span class="tm-count">'+got+TXT.of+total+'</span>';
  box.appendChild(bar);
  if(!term) return; /* finished: the done panel below takes over */
  var w=tmW(tmWorld), clues=w.clues||{}, clue=clues[term];

  var card=document.createElement("div"); card.className="tm-card";
  var canSpeak=false;/* Read-aloud removed in part 49: device voices sound robotic. */
  card.innerHTML='<div class="tm-cardhead"><span class="tm-label">'+(w.words?TXT.churchWord:TXT.keyTerm)+" · "+esc(w.name)+'</span>'+
    (canSpeak?'<button type="button" class="tm-say" id="tmSay" aria-label="Read the clue aloud"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg></button>':'')+
    '</div><p class="tm-clue">'+tmClueHtml(clue,term)+'</p>';
  box.appendChild(card);
  var say=document.getElementById("tmSay"); if(say) say.onclick=function(){ tmSpeak(clue); };

  var grid=document.createElement("div"); grid.className="tm-choices"; grid.setAttribute("role","group"); grid.setAttribute("aria-label",TXT.choices);
  tmChoicesFor(term).forEach(function(opt){
    var b=document.createElement("button"); b.type="button"; b.textContent=opt;
    var out=tmTried.indexOf(opt)>-1, right=tmHit&&opt===term;
    b.className="tm-choice"+(out?" out":"")+(right?" right":"");
    if(out||tmHit){ b.disabled=true; if(out) b.setAttribute("aria-label",opt+TXT.notThisOne); }
    else b.onclick=function(){ tmChoose(term,opt); };
    grid.appendChild(b);
  });
  box.appendChild(grid);

  var live=document.createElement("div"); live.setAttribute("aria-live","polite");
  if(tmHit){
    live.className="tm-note hit";
    live.innerHTML='<strong>'+TXT.yes+esc(term)+'</strong>'+esc(clue);
  }else if(tmTried.length){
    var last=tmTried[tmTried.length-1], lc=clues[last];
    live.className="tm-note miss";
    live.innerHTML='<strong>'+TXT.tryAnother+'</strong>'+
      (lc ? TXT.isSomethingElse(last,lc) : '');
  }
  if(live.className) box.appendChild(live);

  if(tmHit){
    var acts=document.createElement("div"); acts.className="tm-actions";
    var nx=document.createElement("button"); nx.type="button"; nx.className="rev-btn primary";
    var remaining=tmPairs.length-Object.keys(tmMatched).length;
    nx.textContent= remaining ? TXT.nextTerm : TXT.seeStamp;
    nx.onclick=function(){
      tmHit=false; tmTried=[]; tmIdx++;
      if(!remaining){ tmFinish(); return; }
      tmRender(); var c=document.querySelector(".tm-choice:not([disabled])"); if(c) c.focus();
    };
    acts.appendChild(nx); box.appendChild(acts);
    nx.focus();
  }
}
function tmChoose(term,opt){
  if(opt===term){
    tmMatched[term]=1; tmHit=true;
    if(typeof fpSoundFound==="function") fpSoundFound();
  }else{
    tmTried.push(opt);
    if(typeof fpSoundOops==="function") fpSoundOops();
  }
  tmRender();
}

function tmFinish(){
  var w=tmW(tmWorld);
  var left=0;
  if(w.rounds){ tmRound[tmWorld]=(tmRound[tmWorld]||0)+1; tmSaveRound(tmRound); for(var ri=tmRound[tmWorld];ri<w.rounds.length;ri++) left+=w.rounds[ri].length; }
  if(!w.rounds||left===0){ tmDone[tmWorld]=Date.now(); tmSaveDone(tmDone); }
  /* this stop's own terms, so this stop's own stamp */
  if(!w.words&&typeof fpStamp==="function") fpStamp(tmWorld,"study");
  if(typeof fpSoundDone==="function") fpSoundDone();
  /* every pair enters the review schedule on its own card */
  if(typeof LWReview!=="undefined"){
    tmPairs.forEach(function(p){
      LWReview.start(TXT.reviewPrefix+tmWorld+":"+p.term,{
        kind:"catechism", name:p.clue, answer:p.term, part:w.name
      });
    });
  }
  document.getElementById("termsDname").textContent=w.name;
  document.getElementById("termsDline").textContent= w.words ? (left>0 ? TXT.wordsSetDone(tmPairs.length,w.name,left) : TXT.wordsGroupDone(w.name,Object.keys(w.clues).length)) : TXT.termsDone(tmPairs.length);
  var play=document.getElementById("termsPlay");
  if(play) play.href=TXT.wordSearch+"?world="+tmWorld;
  if(play){ if(w.words) play.href=TXT.hiddenWords; play.textContent=w.words?TXT.playHidden:TXT.playStop; }
  var eb=document.querySelector("#termsDone .eyebrow"); if(eb) eb.textContent=w.words?(left>0?TXT.setComplete:TXT.groupComplete):TXT.stopComplete;
  var nb=document.getElementById("termsNext"); if(nb) nb.textContent=w.words?(left>0?TXT.nextSet:TXT.nextGroup):TXT.nextStop;
  document.getElementById("termsDone").classList.add("show");
  tmRender();
  renderChips(_curEx);
  updateForwardBar();
}

/* ============================================================
   REVIEW
   Cards that have been learned, brought back on review.js's
   schedule. Question first, answer on request, two buttons.
   ============================================================ */
var revQueue=[],revItem=null;
function reviewMine(x){ return x.id.indexOf(TXT.reviewPrefix)===0||x.id.indexOf(TXT.catPrefix)===0; }

function renderCatDueBanner(){
  var host=document.getElementById("catDueBanner"); if(!host) return;
  if(typeof LWReview==="undefined"){host.innerHTML="";return;}
  var due=LWReview.dueList("catechism").filter(reviewMine);
  if(!due.length){host.innerHTML="";host.style.display="none";return;}
  host.style.display="";
  host.innerHTML='<div class="due-card"><div class="due-body">'+
    '<span class="due-kicker">'+TXT.readyKicker+'</span>'+
    '<span class="due-line">'+TXT.dueLine(due.length)+'</span>'+
    '</div><button class="due-btn" id="catStartReview" type="button">'+TXT.reviewNow+'</button></div>';
  document.getElementById("catStartReview").onclick=startCatReview;
}

function startCatReview(){
  revQueue=LWReview.dueList("catechism").filter(reviewMine).slice();
  if(!revQueue.length) return;
  ["match","order","lawgospel","terms"].forEach(function(ex){
    var v=document.getElementById("view-"+ex); if(v) v.style.display="none";
  });
  document.getElementById("matchPartsSection").style.display="none";
  document.getElementById("exTabs").style.display="none";
  document.getElementById("catDueBanner").style.display="none";
  document.getElementById("revView").style.display="";
  document.getElementById("pageBadge").textContent=TXT.review;
  document.getElementById("paMeta").textContent=TXT.reviewMeta;
  var rb=document.getElementById("retBar"); if(rb) rb.classList.remove("show");
  nextCatCard();
  window.scrollTo({top:0,behavior:"smooth"});
}

function exitCatReview(){
  document.getElementById("revView").style.display="none";
  document.getElementById("exTabs").style.display="";
  renderCatDueBanner();
  showExercise("match");
}

function nextCatCard(){
  var c=document.getElementById("revControls");
  if(!revQueue.length){
    document.getElementById("revPart").textContent="";
    if(typeof LWGloss!=="undefined")LWGloss.close();
    document.getElementById("revQ").textContent=TXT.allDueDone;
    document.getElementById("revA").className="rev-a";
    document.getElementById("revCount").textContent="";
    document.getElementById("revNext").textContent="";
    c.innerHTML='<button class="rev-btn primary" id="revDone" type="button">'+TXT.backToStudy+'</button>';
    document.getElementById("revDone").onclick=exitCatReview;
    if(typeof fpSoundDone==="function") fpSoundDone();
    return;
  }
  revItem=revQueue.shift();
  document.getElementById("revCount").textContent=(revQueue.length+1)+TXT.toReview;
  document.getElementById("revPart").textContent=revItem.part||"";
  var a=document.getElementById("revA");
  if(typeof LWGloss!=="undefined"){LWGloss.close();var seenG={};
    document.getElementById("revQ").innerHTML=LWGloss.mark(revItem.name,{seen:seenG});
    a.innerHTML=LWGloss.mark(revItem.answer||"",{seen:seenG});
  }else{document.getElementById("revQ").textContent=revItem.name;a.textContent=revItem.answer||"";}
  a.className="rev-a";
  document.getElementById("revNext").textContent="";
  c.innerHTML='<button class="rev-btn primary" id="revShow" type="button">'+TXT.showAnswer+'</button>';
  document.getElementById("revShow").onclick=revealCatCard;
}

function revealCatCard(){
  document.getElementById("revA").className="rev-a show";
  var c=document.getElementById("revControls");
  c.innerHTML='<button class="rev-btn primary" id="revKnew" type="button">'+TXT.knewIt+'</button>'+
              '<button class="rev-btn" id="revNot" type="button">'+TXT.notYet+'</button>';
  document.getElementById("revKnew").onclick=function(){gradeCat(true)};
  document.getElementById("revNot").onclick=function(){gradeCat(false)};
}

function gradeCat(good){
  if(revItem){
    LWReview.grade(revItem.id,good);
    document.getElementById("revNext").textContent=good
      ? LWReview.nextLabel(revItem.id)+"."
      : TXT.comesBack;
  }
  if(good&&typeof fpSoundFound==="function") fpSoundFound();
  setTimeout(nextCatCard,620);
}
document.getElementById("revExit").addEventListener("click",exitCatReview);
document.getElementById("tmModeOne").addEventListener("click",function(){ tmSetMode("one"); });
document.getElementById("tmModeAll").addEventListener("click",function(){ tmSetMode("all"); });
document.getElementById("termsNext").addEventListener("click",function(){
  var i=tmKeys().indexOf(tmWorld);
  if(CW[tmWorld]&&cwRoundsLeft(tmWorld)>0){ safeReplaceState(TXT.page+"?exercise=words&world="+tmWorld); tmBuild(); window.scrollTo({top:0,behavior:"smooth"}); return; }
  tmWorld=tmKeys()[(i+1)%tmKeys().length];
  safeReplaceState(TXT.page+"?exercise="+_curEx+"&world="+tmWorld);
  tmBuild(); window.scrollTo({top:0,behavior:"smooth"});
});

/* ============================================================
   CHIP STRIP
   The selection lives above the exercise now. Match shows its
   seven parts, Key Terms shows the eleven stops, and the two
   exercises with nothing to pick simply hide the strip. One
   idiom instead of two, and a first-time visitor can see what
   else is in here without scrolling past work they just did.
   ============================================================ */
function renderChips(name){
  var wrap=document.getElementById("chipWrap"), strip=document.getElementById("chipStrip");
  if(!wrap||!strip) return;
  strip.innerHTML="";
  if(name!=="match"&&name!=="terms"&&name!=="words"){ wrap.style.display="none"; return; }
  wrap.style.display="";

  if(name==="match"){
    PARTS.forEach(function(p,i){
      var got=!!mastered[p.key], on=(i===currentIdx);
      var a=document.createElement("a");
      a.className="chip"+(on?" on":"");
      a.href=TXT.page+"?part="+p.key;
      a.setAttribute("role","tab");
      a.setAttribute("aria-selected",on?"true":"false");
      a.innerHTML=esc(p.name)+(got?' <span class="tick">\u2713</span>':'');
      strip.appendChild(a);
    });
  }else{
    tmKeys().forEach(function(k){
      var on=(k===tmWorld), got=CW[k]?cwRoundsLeft(k)===0:!!tmDone[k];
      var b=document.createElement("button");
      b.className="chip"+(on?" on":""); b.type="button";
      b.setAttribute("role","tab");
      b.setAttribute("aria-selected",on?"true":"false");
      b.innerHTML=(tmW(k).motif||"")+" "+esc(tmW(k).name)+(got?' <span class="tick">\u2713</span>':"");
      b.onclick=function(){
        tmWorld=k; safeReplaceState(TXT.page+"?exercise="+_curEx+"&world="+k);
        tmBuild(); renderChips(_curEx); updateForwardBar();
      };
      strip.appendChild(b);
    });
  }
  /* keep the active chip in view without yanking the page */
  var act=strip.querySelector(".chip.on");
  if(act&&strip.scrollWidth>strip.clientWidth){
    strip.scrollLeft=Math.max(0, act.offsetLeft-strip.clientWidth/2+act.offsetWidth/2);
  }
}

/* ============================================================
   FORWARD BAR
   Finishing something is the moment with the most momentum, so
   the sticky bar points at the next thing rather than back at
   the one just done.
   ============================================================ */
var _curEx="match";
function forwardTarget(){
  if(_curEx==="match"){
    /* prefer the next part still unfinished, else simply the next one */
    for(var step=1;step<=PARTS.length;step++){
      var p=PARTS[(currentIdx+step)%PARTS.length];
      if(!mastered[p.key]) return {label:TXT.next+p.name, go:function(){location.href=TXT.page+"?part="+p.key;}};
    }
    var nx=PARTS[(currentIdx+1)%PARTS.length];
    return {label:TXT.next+nx.name, go:function(){location.href=TXT.page+"?part="+nx.key;}};
  }
  if(_curEx==="terms"||_curEx==="words"){
    var i=tmKeys().indexOf(tmWorld);
    for(var st=1;st<=tmKeys().length;st++){
      var k=tmKeys()[(i+st)%tmKeys().length];
      if(!tmDone[k]) return {label:TXT.next+tmW(k).name, go:function(){
        tmWorld=k; safeReplaceState(TXT.page+"?exercise="+_curEx+"&world="+k);
        tmBuild(); renderChips(_curEx); updateForwardBar();
        document.querySelector(".puzzle-area").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"});
      }};
    }
    var nk=tmKeys()[(i+1)%tmKeys().length];
    return {label:TXT.next+tmW(nk).name, go:function(){
      tmWorld=nk; safeReplaceState(TXT.page+"?exercise="+_curEx+"&world="+nk);
      tmBuild(); renderChips(_curEx); updateForwardBar();
      document.querySelector(".puzzle-area").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"});
    }};
  }
  return null;
}
function updateForwardBar(){
  var bar=document.getElementById("retBar"), nameEl=document.getElementById("retName");
  if(!bar||!nameEl) return;
  var t=forwardTarget();
  if(!t){ bar.dataset.enabled="0"; bar.classList.remove("show"); return; }
  bar.dataset.enabled=(_curEx==="match"||_curEx==="terms"||_curEx==="words")?"1":"0";
  nameEl.textContent=t.label;
}

var EXLABEL=TXT.exLabel;
var EXAGE=TXT.exAge;
if(typeof LWGloss!=="undefined")LWGloss.wire(document.querySelector(".puzzle-area"));
function showExercise(name){
  if(typeof LWGloss!=="undefined")LWGloss.close();
  ["match","order","lawgospel","terms"].forEach(function(ex){
    var v=document.getElementById("view-"+ex); if(v) v.style.display=(ex===name||(ex==="terms"&&name==="words"))?"":"none";
  });
  var rv=document.getElementById("revView"); if(rv) rv.style.display="none";
  document.getElementById("matchPartsSection").style.display=(name==="match")?"":"none";
  setMatchChoose(name);
  document.querySelectorAll(".ex-tab").forEach(function(t){t.classList.toggle("on",t.dataset.ex===name)});
  document.getElementById("pageBadge").textContent=EXLABEL[name][0];
  document.getElementById("paMeta").textContent=EXLABEL[name][1];
  var ageEl=document.getElementById("exAge");if(ageEl)ageEl.textContent=EXAGE[name]||"";
  document.title=EXLABEL[name][0]+" | Luther's World";
  if(name==="order"&&orderCurrent.length===0)shuffleOrder();
  if(name==="lawgospel"&&lgSet.length===0)startLawGospel();
  _curEx=name;
  if(name==="terms"||name==="words"){ var want=(name==="words"); if(!!CW[tmWorld]!==want){ tmWorld=(want?CW_KEYS:TM_KEYS)[0]; tmPairs=[]; document.getElementById("termsDone").classList.remove("show"); } if(tmPairs.length===0) tmBuild(); }
  /* the return bar only earns its place under the match exercise, where the
     six part cards push the exercise off a phone screen */
  _curEx=name;
  renderChips(name);
  updateForwardBar();
  var rb=document.getElementById("retBar");
  if(rb&&name!=="match"&&name!=="terms"&&name!=="words"){rb.dataset.enabled="0";rb.classList.remove("show");}
}
document.querySelectorAll(".ex-tab").forEach(function(t){
  t.addEventListener("click",function(){
    var ex=t.dataset.ex;
    safeReplaceState(TXT.page+"?exercise="+ex);
    showExercise(ex);
    window.scrollTo({top:0,behavior:"smooth"});
  });
});

updateTracker();
loadPart();
initReturnBar();
renderCatDueBanner();
var startWorld=params.get("world");
if(startWorld&&typeof WORLDS!=="undefined"&&tmW(startWorld)) tmWorld=startWorld;
var startEx=params.get("exercise");
if(!startEx||!EXLABEL[startEx])startEx="match";
showExercise(startEx);

if(typeof LWMastery!=="undefined"){LWMastery.render(document.getElementById("mastBox"),{practiceHref:TXT.page+"?exercise=match"});var _md=LWMastery.build();if(_md&&_md.total){var _ms=document.getElementById("mastSub");if(_ms)_ms.textContent=TXT.mastSub(_md.total,_md.tot[2],_md.due);}}
