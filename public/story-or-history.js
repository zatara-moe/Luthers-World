/* Story or History? (logic). Shared by story-or-history.html and es/cuento-o-historia.html.
   Rounds of 8. No score, no clock. ?stop=erfurt puts that stop first.
   Cards come from window.SH_CARDS; screen words from TXT (window.LW_SH_TXT). */
(function(){
  var EN={statement:"Statement ",of:" of ",story:"Story",storySub:"people say it, but it isn't so",history:"History",historySub:"the record backs it up",ask:"Story or history?",
    rightStory:"Good eye. People say it, but it isn't so.",rightHistory:"Yes. That really happened.",wrongStory:"Not this time. People say it, but it isn't so.",wrongHistory:"Actually, that one really happened.",
    visit:"Visit ",next:"Next statement ›",finish:"Finish the round",roundDone:"Round done",round:"Round ",stampAdded:"Stamp added!",calledRight:" called right",
    onePass:" is now in your Passport.",manyPass:" are now in your Passport.",fallback:"Every story about Luther started somewhere. Now you know which parts the records back up.",
    partial:" A stop is stamped once you've called every statement about it right. So far: ",again:"Play another round",trail:"Walk the trail",trailHref:"index.html",
    shareTitle:"Story or History? · Round ",shareNote:"Purple means you called it. White means the records surprised you.",url:"https://luthersworld.com/story-or-history",hrefBase:"",ext:"",worldNames:null,
    tagStory:"Story",tagHistory:"History"};
  var TXT=window.LW_SH_TXT||{};Object.keys(EN).forEach(function(k){if(TXT[k]===undefined)TXT[k]=EN[k];});
  var CARDS=window.SH_CARDS||[];
  function wname(k){return (TXT.worldNames&&TXT.worldNames[k])||(typeof WORLDS!=="undefined"&&WORLDS[k]?WORLDS[k].name:k);}
  var es=function(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
  var want=new URLSearchParams(location.search).get("stop");
  var card=document.getElementById("shCard"),fill=document.getElementById("shFill"),pt=document.getElementById("shPtext");
  var round=[],i=0,seen={},rightSet={},results=[],rounds=0;
  /* what this player has seen, and which statements they have called correctly, is remembered per player.
     A stop is stamped once every statement about that stop has been called right at least once. */
  function loadSeen(){try{var sv=typeof LW!=="undefined"?LW.getSave("trail","storyhistory"):null;if(sv){seen=sv.seen||{};rightSet=sv.right||{};rounds=sv.rounds||0;}}catch(e){}}
  function saveSeen(){try{if(typeof LW!=="undefined")LW.setSave("trail","storyhistory",{seen:seen,right:rightSet,rounds:rounds});}catch(e){}}
  function stopTally(w){var all=0,got=0;CARDS.forEach(function(c,ix){if(c.w===w){all++;if(rightSet[ix])got++;}});return{all:all,got:got};}
  loadSeen();
  function shuffle(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}return a;}
  function newRound(){
    var pool=CARDS.map(function(c,ix){return ix;}).filter(function(ix){return !seen[ix];});
    if(pool.length<8){seen={};pool=CARDS.map(function(c,ix){return ix;});}
    var first=[];
    if(want){first=shuffle(pool.filter(function(ix){return CARDS[ix].w===want;}));want=null;}
    var rest=shuffle(pool.filter(function(ix){return first.indexOf(ix)<0;}));
    round=first.concat(rest).slice(0,8);i=0;results=[];show();
  }
  function show(){
    var c=CARDS[round[i]];seen[round[i]]=1;
    pt.textContent=TXT.statement+(i+1)+TXT.of+round.length;fill.style.width=Math.round(i/round.length*100)+"%";
    card.innerHTML='<p class="sh-stop">'+es(c.n)+'</p><p class="sh-s">'+es(c.s)+'</p>'+
      '<div class="sh-btns" role="group" aria-label="'+es(TXT.ask)+'"><button class="sh-btn" data-v="story">'+es(TXT.story)+'<small>'+es(TXT.storySub)+'</small></button><button class="sh-btn" data-v="history">'+es(TXT.history)+'<small>'+es(TXT.historySub)+'</small></button></div><div id="shFb"></div>';
    [].forEach.call(card.querySelectorAll(".sh-btn"),function(b){b.onclick=function(){answer(b,c);};});
    var f=card.querySelector(".sh-btn");if(f&&i>0)f.focus();
  }
  function answer(b,c){
    var isRight=b.getAttribute("data-v")===c.a;results.push(isRight);if(isRight)rightSet[round[i]]=1;saveSeen();
    var right=isRight;
    [].forEach.call(card.querySelectorAll(".sh-btn"),function(x){x.disabled=true;});b.classList.add("picked");
    if(right&&typeof fpSoundFound==="function")fpSoundFound();
    var head=right?(c.a==="story"?TXT.rightStory:TXT.rightHistory):(c.a==="story"?TXT.wrongStory:TXT.wrongHistory);
    document.getElementById("shFb").innerHTML='<div class="sh-fb"><b>'+es(head)+'</b>'+es(c.why)+' <a href="'+TXT.hrefBase+(TXT.worldsDir || 'worlds/')+c.w+'.html">'+es(TXT.visit+c.n+TXT.ext)+' &rsaquo;</a></div>'+
      '<button class="btn-primary sh-next" id="shNext">'+es(i<round.length-1?TXT.next:TXT.finish)+'</button>';
    var n=document.getElementById("shNext");n.onclick=function(){i++;if(i<round.length)show();else done();};n.focus();
  }
  function done(){
    fill.style.width="100%";pt.textContent=TXT.roundDone;rounds++;saveSeen();
    /* a stop is stamped once every statement about it has been called right, across any number of rounds */
    var touched={},fresh=[],partial=[];round.forEach(function(ix){touched[CARDS[ix].w]=1;});
    Object.keys(touched).forEach(function(k){var t=stopTally(k);if(t.got===t.all){if(typeof fpStamp==="function"&&fpStamp(k,"storyhistory"))fresh.push(k);}else partial.push(wname(k)+" "+t.got+TXT.of+t.all);});
    if(typeof LWPractice!=="undefined")LWPractice.mark();
    if(typeof fpSoundDone==="function")fpSoundDone();
    var line=fresh.length?(fresh.length===1?wname(fresh[0])+TXT.onePass:fresh.map(wname).join(", ")+TXT.manyPass):TXT.fallback;
    if(partial.length)line+=TXT.partial+partial.join(", ")+".";
    card.innerHTML='<div class="sh-done" id="done"><p class="lw-eyebrow" style="margin:0 0 4px">'+es(fresh.length?TXT.stampAdded:TXT.round+rounds)+'</p><h2>'+results.filter(Boolean).length+es(TXT.of)+results.length+es(TXT.calledRight)+'</h2><p>'+es(line)+'</p><div class="done-actions row"><button class="btn-primary" id="shAgain">'+es(TXT.again)+'</button><a class="btn-secondary" href="'+TXT.trailHref+'">'+es(TXT.trail)+'</a></div></div>';
    if(fresh.length&&window.LWStampMoment)LWStampMoment(fresh[0]);
    var sq=results.map(function(r){return r?LWShare.SQ.yes:LWShare.SQ.no;});
    if(window.LWShare)LWShare.render(document.getElementById("done"),{title:TXT.shareTitle+rounds,grid:sq.slice(0,4).join("")+"\n"+sq.slice(4).join(""),url:TXT.url,note:TXT.shareNote,before:document.querySelector("#done .done-actions")});
    document.getElementById("shAgain").onclick=newRound;document.getElementById("shAgain").focus();
  }
  var all=document.getElementById("shAllList");
  if(all&&!all.children.length)all.innerHTML=CARDS.map(function(c){return '<li><b>'+es(c.s)+'</b> <span class="sh-tag sh-'+c.a+'">'+es(c.a==="story"?TXT.tagStory:TXT.tagHistory)+'</span><br><span>'+es(c.why)+'</span> <a href="'+TXT.hrefBase+(TXT.worldsDir || 'worlds/')+c.w+'.html">'+es(c.n+TXT.ext)+' &rsaquo;</a></li>';}).join("");
  newRound();
})();
