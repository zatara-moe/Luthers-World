/* ============================================================
   LUTHER'S WORLD · SUNDAY SPOTTER (logic)
   Shared by sunday-spotter.html and es/domingo.html. Screen words come
   from TXT (override with window.LW_SPOTTER_TXT); squares come from
   LW_SPOTTER_SQUARES (spotter-data.js or es/spotter-es.js).
   ============================================================ */
(function(){
  var EN={card:"Card ",spotted:" spotted",of16:" of 16",whole:"The whole card. You saw the whole shape of worship today.",aLine:"A line. ",lines:" lines. ",keepLooking:"Keep looking up; the rest is still coming.",tapWhen:"Tap a square when you spot it.",
    makesLine:" · That makes a line",readMore:"Read more ›",unmark:"Unmark",doneH:"You spotted a line.",doneP:"On the way home, pick one square and talk about it. Which one surprised you? Which one would you ask the pastor about?",thisWeek:"This week",passport:"Your Passport",expect:"What to expect at church",
    shareTitle:"Sunday Spotter",shareNote:"Your card, in squares. Share it after the service, not during.",url:"https://luthersworld.com/sunday-spotter",
    printH:"Sunday Spotter",printP:"Mark a square when you spot it during worship. Four in a row is a line. Bring this back and talk about one square. luthersworld.com/sunday-spotter",printKey:"Key:",passHref:"passport.html",expectHref:"expect.html"};
  var TXT=window.LW_SPOTTER_TXT||{};Object.keys(EN).forEach(function(k){if(TXT[k]===undefined)TXT[k]=EN[k];});

  var I={
    cross:'<svg viewBox="0 0 24 24"><path d="M12 3v18M6 9h12"/></svg>',
    water:'<svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/></svg>',
    candle:'<svg viewBox="0 0 24 24"><path d="M10 10h4v11h-4zM12 3c1.5 2 2 3.2 2 4.2a2 2 0 0 1-4 0C10 6.2 10.5 5 12 3z"/></svg>',
    book:'<svg viewBox="0 0 24 24"><path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h7z"/></svg>',
    music:'<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    hands:'<svg viewBox="0 0 24 24"><path d="M7 11V7a2 2 0 1 1 4 0v4M11 11V5a2 2 0 1 1 4 0v6M15 11V7a2 2 0 1 1 4 0v7a7 7 0 0 1-14 0v-2a2 2 0 1 1 4 0"/></svg>',
    bread:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16" opacity=".5"/></svg>',
    cup:'<svg viewBox="0 0 24 24"><path d="M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v5M8 21h8"/></svg>',
    speak:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    stand:'<svg viewBox="0 0 24 24"><circle cx="12" cy="4" r="2"/><path d="M12 6v9M8 10l4-2 4 2M9 21l3-6 3 6"/></svg>',
    plate:'<svg viewBox="0 0 24 24"><ellipse cx="12" cy="14" rx="9" ry="4"/><path d="M3 14v2c0 2.2 4 4 9 4s9-1.8 9-4v-2"/></svg>',
    color:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 12h16"/></svg>',
    bell:'<svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/></svg>',
    people:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4 4 0 0 1 7 0"/></svg>',
    peace:'<svg viewBox="0 0 24 24"><path d="M8 13l-2.5-2.5a2 2 0 0 1 2.8-2.8L12 11l3.7-3.3a2 2 0 0 1 2.8 2.8L13 16h-2z"/><path d="M7 19h10"/></svg>',
    bulletin:'<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h6M9 15h6"/></svg>'
  };
  var SQUARES=LW_SPOTTER_SQUARES;
  var es=function(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
  var hasLW=typeof LW!=="undefined";
  function dayNum(){var d=new Date();return Math.round(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/86400000);}
  var pid=hasLW?LW.activeId():"p1";
  var saved=(hasLW&&LW.getSave("sunday","spotter"))||null;
  var cardNo=saved&&saved.day===dayNum()?saved.card:1;
  var marks=saved&&saved.day===dayNum()?saved.marks:[];
  function seedFor(){return hashSeed("sunday-"+dayNum()+"-"+pid+"-"+cardNo);}
  function buildCard(){
    var r=mulberry32(seedFor()),idx=SQUARES.map(function(s,i){return i;});
    for(var i=idx.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=idx[i];idx[i]=idx[j];idx[j]=t;}
    /* keep the four parts of the service all represented */
    var picked=idx.slice(0,16);
    return picked.map(function(i){return SQUARES[i];});
  }
  var card=buildCard();
  function persist(){if(hasLW)LW.setSave("sunday","spotter",{day:dayNum(),card:cardNo,marks:marks,lines:lines().length});}
  function lines(){
    var L=[],m=function(k){return marks.indexOf(k)>-1;};
    for(var r=0;r<4;r++){if([0,1,2,3].every(function(c){return m(r*4+c);}))L.push("r"+r);}
    for(var c=0;c<4;c++){if([0,1,2,3].every(function(r){return m(r*4+c);}))L.push("c"+c);}
    if([0,5,10,15].every(m))L.push("d0");if([3,6,9,12].every(m))L.push("d1");
    return L;
  }
  function inLine(k){var r=Math.floor(k/4),c=k%4,L=lines();return L.indexOf("r"+r)>-1||L.indexOf("c"+c)>-1||(L.indexOf("d0")>-1&&r===c)||(L.indexOf("d1")>-1&&r+c===3);}
  var grid=document.getElementById("ssGrid"),msg=document.getElementById("ssMsg");
  function draw(){
    grid.innerHTML="";
    card.forEach(function(s,k){
      var b=document.createElement("button");b.type="button";b.className="ss-sq"+(marks.indexOf(k)>-1?" on":"")+(inLine(k)?" line":"");
      b.setAttribute("aria-pressed",marks.indexOf(k)>-1?"true":"false");b.innerHTML=(I[s.i]||"")+'<span>'+es(s.t)+'</span>';
      b.onclick=function(){tap(k);};grid.appendChild(b);
    });
    document.getElementById("ssCard").textContent=TXT.card+cardNo+" · "+marks.length+TXT.of16+TXT.spotted;
    var L=lines();
    if(marks.length===16)msg.textContent=TXT.whole;
    else if(L.length)msg.textContent=(L.length===1?TXT.aLine:L.length+TXT.lines)+TXT.keepLooking;
    else msg.textContent=marks.length?"":TXT.tapWhen;
    paintDone();
  }
  function tap(k){
    var on=marks.indexOf(k)>-1,before=lines().length;
    if(on){openSheet(k);return;}
    marks.push(k);persist();
    var after=lines().length;
    if(after>before){if(typeof fpStamp==="function")fpStamp("churchyear","spotter");if(typeof LWPractice!=="undefined")LWPractice.mark();}
    draw();
    /* first tap just marks it; tap a marked square to read about it */
    if(after>before){var m=document.getElementById("ssMsg");if(m)m.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"nearest"});}
  }
  function openSheet(k,lineNow){
    var s=card[k];
    document.getElementById("ssSheetBody").innerHTML='<p class="k">'+es(s.p)+(lineNow?TXT.makesLine:'')+'</p><h2 id="ssSheetH">'+es(s.t)+'</h2><p>'+es(s.m)+'</p><div class="row"><a class="btn-secondary" href="'+es(s.h)+'">'+TXT.readMore.replace("›","&rsaquo;")+'</a><button class="btn-secondary" type="button" id="ssUnmark">'+TXT.unmark+'</button></div>';
    document.getElementById("ssUnmark").onclick=function(){marks=marks.filter(function(x){return x!==k;});persist();draw();closeSheet();};
    document.getElementById("ssSheet").classList.add("show");document.getElementById("ssScrim").classList.add("show");
    document.getElementById("ssClose").focus();
  }
  function closeSheet(){document.getElementById("ssSheet").classList.remove("show");document.getElementById("ssScrim").classList.remove("show");}
  document.getElementById("ssClose").onclick=closeSheet;document.getElementById("ssScrim").onclick=closeSheet;
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeSheet();});
  function paintDone(){
    var box=document.getElementById("ssDone"),L=lines();
    if(!L.length){box.innerHTML="";return;}
    if(box.querySelector(".ss-done"))return;
    box.innerHTML='<div class="ss-done" id="done"><h2>'+TXT.doneH+'</h2><p>'+TXT.doneP+'</p><div id="ssWeek" class="lw-week-card"><h2 style="font-size:1rem">'+TXT.thisWeek+'</h2><div id="ssWeekRing"></div></div><div class="done-actions"><a class="btn-secondary" href="'+TXT.passHref+'">'+TXT.passport+'</a><a class="btn-secondary" href="'+TXT.expectHref+'">'+TXT.expect+'</a></div></div>';
    if(typeof LWPractice!=="undefined")LWPractice.render(document.getElementById("ssWeekRing"));
    if(window.LWShare){var rows=[];for(var r=0;r<4;r++){var row="";for(var c=0;c<4;c++)row+=marks.indexOf(r*4+c)>-1?LWShare.SQ.yes:LWShare.SQ.no;rows.push(row);}LWShare.render(document.getElementById("done"),{title:TXT.shareTitle,grid:rows.join("\n"),url:TXT.url,note:TXT.shareNote,before:document.querySelector("#done .done-actions")});}
  }
  document.getElementById("ssNew").onclick=function(){cardNo++;marks=[];card=buildCard();persist();document.getElementById("ssDone").innerHTML="";draw();};
  document.getElementById("ssPrint").onclick=function(){
    var area=document.getElementById("ssPrintArea"),html="";
    for(var n=0;n<2;n++){
      var save=cardNo;cardNo=100+n+Math.floor(Math.random()*1000);var c=buildCard();cardNo=save;
      html+='<div class="ss-pcard"><h2>'+TXT.printH+'</h2><p>'+TXT.printP+'</p><div class="ss-pgrid">'+c.map(function(s){return '<div>'+es(s.t)+'</div>';}).join("")+'</div><p class="ss-pkey"><b>'+TXT.printKey+'</b> '+c.map(function(s){return es(s.t)+": "+es(s.m.split(". ")[0])+".";}).join(" ")+'</p></div>';
    }
    area.innerHTML=html;window.print();
  };
  draw();
})();
