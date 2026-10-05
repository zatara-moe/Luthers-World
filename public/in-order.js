/* Put It in Order (logic). Shared by in-order.html and es/en-orden.html.
   Sets come from window.IO_SETS; screen words from TXT (window.LW_INORDER_TXT).
   Adapted from the FablePixels sequencing game for older
   learners: text cards instead of pictures, no voice. Tap a card to fill the
   next empty place; when every place is full, right ones lock in green and the
   rest go back. ?set=church-year opens one set. Finished sets are remembered
   per player (LW key "inorder"). */
(function(){
  var EN={cards:" cards",done:"Done",place:"Place ",correct:", correct",takeBack:", tap to take back",empty:", empty",emptyL:"Empty",allSets:"All sets",tip:"Tap the cards in order, first to last.",toPlace:"Cards to place",yourOrder:"Your order",another:"Try another set",hint:"Give me a hint",startOver:"Start over",
    hintMsg:"Hint: the glowing card goes in place ",firstTry:"All in order on the first try.",allIn:"All in order.",stampAdded:" Stamp added: ",inPassport:" is now in your Passport.",readDown:" Read down the list once more to help it stick.",
    greenOnes:"The green ones are in the right place. Try the others again.",notYet:"Not yet. Try again, or ask for a hint. There's no rush.",shareTitle:"Put It in Order · ",shareNote:"One square for each card. Purple placed right the first time, gold after a retry or a hint.",
    url:"https://luthersworld.com/in-order",hrefBase:"",worldNames:null};
  var TXT=window.LW_INORDER_TXT||{};Object.keys(EN).forEach(function(k){if(TXT[k]===undefined)TXT[k]=EN[k];});
  var SETS=window.IO_SETS||[];
  function wname(k){return (TXT.worldNames&&TXT.worldNames[k])||(typeof WORLDS!=="undefined"&&WORLDS[k]?WORLDS[k].name:k);}
  var es=function(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
  var view=document.getElementById("ioView");
  /* each set belongs to a stop on the trail; finishing it stamps that stop */
  var STOP_FOR={"luther-early":"erfurt","luther-later":"katharina","catechism":"catechism","lords-prayer":"catechism","church-year":"churchyear","holy-week":"churchyear","bible-stories":"scripture","first-five":"scripture","gospels":"scripture"};
  function done(){try{return (typeof LW!=="undefined"&&LW.get&&LW.get("inorder"))||{};}catch(x){return {};}}
  function mark(id){try{if(typeof LW!=="undefined"&&LW.set){var d=done();d[id]=1;LW.set("inorder",d);}}catch(x){}}
  function shuffle(a){for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}return a;}
  function find(id){for(var k=0;k<SETS.length;k++)if(SETS[k].id===id)return SETS[k];return null;}
  function picker(){
    var d=done();
    view.innerHTML='<div class="io-grid">'+SETS.map(function(s){
      return '<button class="io-set" data-set="'+s.id+'"><span class="io-k">'+es(s.k)+'</span><b>'+es(s.t)+'</b><span class="d">'+es(s.d)+'</span><span class="d">'+s.items.length+es(TXT.cards)+(d[s.id]?' &middot; <span class="ok">'+es(TXT.done)+' &#10003;</span>':'')+'</span></button>';
    }).join("")+'</div>';
    [].forEach.call(view.querySelectorAll("[data-set]"),function(b){b.onclick=function(){play(b.getAttribute("data-set"),true);};});
  }
  function play(id,push){
    var S=find(id);if(!S){picker();return;}
    if(push)try{history.pushState({set:id},"","?set="+id);}catch(x){}
    var n=S.items.length,i,slots=[],locked=[],pile=[],hintFor=null,tries=0,msg="",justStamped=false,missed={};
    for(i=0;i<n;i++){slots.push(null);locked.push(false);pile.push(i);}
    shuffle(pile);if(pile.every(function(v,k){return v===k;}))pile.reverse();
    function next(){for(var k=0;k<n;k++)if(slots[k]===null)return k;return -1;}
    function draw(focusSel){
      var fin=locked.every(Boolean);
      var sl=slots.map(function(a,k){
        var it=a===null?null:S.items[a];
        return '<li><button class="io-slot'+(it?' full':'')+(locked[k]?' ok':'')+'" data-slot="'+k+'"'+(locked[k]?' aria-disabled="true"':'')+' aria-label="'+es(TXT.place)+(k+1)+(it?': '+es(it.t)+(locked[k]?es(TXT.correct):es(TXT.takeBack)):es(TXT.empty))+'"><span class="io-n">'+(k+1)+'</span>'+
          (it?'<span class="io-t">'+es(it.t)+(fin?'<small>'+es(it.n)+'</small>':'')+'</span>':'<span class="io-empty">'+es(TXT.emptyL)+'</span>')+'</button></li>';
      }).join("");
      var pl=pile.map(function(a){return '<button class="io-card'+(hintFor===a?' hint':'')+'" data-card="'+a+'">'+es(S.items[a].t)+'</button>';}).join("");
      view.innerHTML='<div class="io-wrap"><button class="io-back" id="ioBack">&lsaquo; '+es(TXT.allSets)+'</button>'+
        '<p class="io-k" style="margin:6px 0 0">'+es(S.k)+'</p><h2 class="io-h">'+es(S.t)+'</h2><p class="io-d">'+es(S.d)+'</p>'+
        (fin?'':'<p class="io-tip">'+es(TXT.tip)+'</p><div class="io-pile" role="group" aria-label="'+es(TXT.toPlace)+'">'+pl+'</div>')+
        '<ol class="io-slots" aria-label="'+es(TXT.yourOrder)+'">'+sl+'</ol>'+
        '<div class="io-msg" id="ioMsg">'+msg+'</div>'+
        (fin?'<div id="done" class="io-done">':'')+
        '<div class="io-row'+(fin?' done-actions':'')+'">'+(fin?'<button class="btn-primary" id="ioMore">'+es(TXT.another)+'</button><a class="btn-secondary" href="'+TXT.hrefBase+S.href+'">'+es(S.hl)+'</a>':
          '<button class="btn-secondary" id="ioHint"'+(pile.length?'':' disabled')+'>'+es(TXT.hint)+'</button><button class="btn-secondary" id="ioClear">'+es(TXT.startOver)+'</button>')+'</div>'+(fin?'</div>':'')+'</div>';
      document.getElementById("ioBack").onclick=function(){try{history.pushState({},"",location.pathname);}catch(x){}picker();};
      if(fin){document.getElementById("ioMore").onclick=function(){try{history.pushState({},"",location.pathname);}catch(x){}picker();};
        var doneBox=document.getElementById("done");
        if(justStamped&&window.LWStampMoment)LWStampMoment(STOP_FOR[S.id]);
        if(window.LWShare)LWShare.render(doneBox,{title:TXT.shareTitle+S.t,grid:(function(){var r=[],m=S.items.map(function(x,k){return missed[k]?LWShare.SQ.gold:LWShare.SQ.yes});for(var q=0;q<m.length;q+=6)r.push(m.slice(q,q+6).join(""));return r.join("\n")})(),url:TXT.url+"?set="+S.id,note:Object.keys(missed).length?TXT.shareNote:"",before:doneBox.querySelector(".done-actions")});
      }
      else{
        document.getElementById("ioHint").onclick=hint;
        document.getElementById("ioClear").onclick=function(){for(var k=0;k<n;k++)if(!locked[k]&&slots[k]!==null){pile.push(slots[k]);slots[k]=null;}hintFor=null;msg="";draw("#ioHint");};
      }
      var f=focusSel&&view.querySelector(focusSel);if(f)f.focus();
    }
    function hint(){
      var k=next();if(k<0)return;
      var at=slots.indexOf(k);if(at>=0&&!locked[at]){slots[at]=null;pile.push(k);}
      missed[k]=1;hintFor=k;msg=es(TXT.hintMsg)+(k+1)+". ("+es(S.items[k].n)+")";
      draw(".io-card.hint");
    }
    function check(){
      tries++;var wrong=0;
      for(var k=0;k<n;k++){if(locked[k])continue;if(slots[k]===k)locked[k]=true;else{missed[slots[k]]=1;pile.push(slots[k]);slots[k]=null;wrong++;}}
      hintFor=null;
      if(!wrong){
        mark(S.id);if(typeof fpSoundDone==="function")fpSoundDone();
        justStamped=typeof fpStamp==="function"&&STOP_FOR[S.id]?fpStamp(STOP_FOR[S.id],"inorder"):false;
        msg="<b>"+es(tries===1?TXT.firstTry:TXT.allIn)+(justStamped?es(TXT.stampAdded+wname(STOP_FOR[S.id])+TXT.inPassport):"")+"</b>"+es(TXT.readDown);
        draw("#ioMore");
      }else{
        var right=locked.filter(Boolean).length;
        msg=es(right?TXT.greenOnes:TXT.notYet);
        draw(".io-card");
      }
    }
    view.onclick=function(ev){
      var c=ev.target.closest("[data-card]"),s=ev.target.closest("[data-slot]");
      if(c){var a=+c.getAttribute("data-card"),k=next();if(k<0)return;slots[k]=a;pile.splice(pile.indexOf(a),1);if(hintFor===a)hintFor=null;msg="";
        if(next()<0)check();else draw(".io-card");}
      else if(s){var k2=+s.getAttribute("data-slot");if(locked[k2]||slots[k2]===null)return;pile.push(slots[k2]);slots[k2]=null;msg="";draw('[data-slot="'+k2+'"]');}
    };
    draw(push?".io-card":null);
  }
  function route(){var m=/[?&]set=([a-z0-9-]+)/.exec(location.search);if(m&&find(m[1]))play(m[1],false);else picker();}
  window.addEventListener("popstate",route);
  route();
})();
