// الصفحة بتتبني من data.js بس. مفيش بيانات هنا.
(function(){
  var D = window.ALA_DATA;
  var $ = function(id){ return document.getElementById(id); };
  var BADGE = { reported:"مذكور في مصدر", conflict:"متضارب", confirmed:"متأكد" };
  var MODE = { train:"قطار", bus:"أتوبيس" };
  var company = function(id){ return D.companies.filter(function(c){return c.id===id;})[0]; };

  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
  function badge(st){ return (st&&BADGE[st])?'<span class="badge '+st+'">'+BADGE[st]+'</span>':""; }
  function srcLinks(ids){
    if(!ids) return "";
    if(!Array.isArray(ids)) ids=[ids];
    var h=ids.map(function(i){ var s=D.sources[i]; return s?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+'</a>':""; }).filter(Boolean).join(" · ");
    return h?'<div class="srcs">المصدر: '+h+'</div>':"";
  }
  function arDate(iso){
    var m=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"], p=iso.split("-");
    return parseInt(p[2],10)+" "+m[parseInt(p[1],10)-1]+" "+p[0];
  }
  function priceTxt(p){ var s=String(p==null?"":p).trim(); if(!s) return ""; if(/[0-9]$/.test(s)&&!/ج$/.test(s)) s+=" ج"; return s; }
  function nowHM(){ var d=new Date(); return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2); }

  $("lastChecked").textContent = arDate(D.lastChecked);

  var mode = "train", route = null, offerFilter = "all", stationFilter = "all";
  function stationById(r,id){ if(!r||!Array.isArray(r.stations)) return null; return r.stations.filter(function(s){return s.id===id;})[0]; }
  function hasStations(){ return !!(route&&Array.isArray(route.stations)&&route.stations.length); }

  // ---------- القوائم ----------
  function modeOffers(r){ return r.offers.filter(function(of){return of.mode===mode;}); }
  function fillRoutes(){
    var s=$("selRoute"); s.innerHTML="";
    var rs=D.routes.filter(function(r){return modeOffers(r).length;});
    rs.forEach(function(r){ var o=document.createElement("option"); o.value=r.id; o.textContent=r.from+" ← "+r.to; s.appendChild(o); });
    if(!rs.length){ route=null; return; }
    if(!route||!rs.filter(function(r){return r===route;}).length) route=rs[0];
    s.value=route.id;
  }
  function fillCompanies(){
    var s=$("selCompany"); s.innerHTML="";
    var cos={}, nco=0;
    modeOffers(route).forEach(function(of){ if(!cos[of.companyId]){ cos[of.companyId]=1; nco++; } });
    var o=document.createElement("option"); o.value="all"; o.textContent="كل الشركات ("+nco+")"; s.appendChild(o);
    modeOffers(route).forEach(function(of){
      var c=company(of.companyId);
      var op=document.createElement("option"); op.value=of.id; var dup=modeOffers(route).filter(function(x){return x.companyId===of.companyId;}).length>1; op.textContent=(dup?of.label:(c?c.name.split(" (")[0]:of.label))+" ("+MODE[of.mode]+")"; s.appendChild(op);
    });
    s.value=offerFilter;
  }
  function fillStations(){
    var s=$("selStation"); s.innerHTML="";
    var lab=s.parentNode; if(lab&&lab.tagName==="LABEL") lab.hidden=!hasStations();
    var sm=$("optSummary"); if(sm) sm.textContent=hasStations()?"فلتر اختياري: الشركة والمحطة":"فلتر اختياري: الشركة";
    if(!hasStations()){ stationFilter="all"; return; }
    var o=document.createElement("option"); o.value="all"; o.textContent="كل المحطات"; s.appendChild(o);
    var seen={};
    modeOffers(route).forEach(function(of){
      if(offerFilter!=="all" && of.id!==offerFilter) return;
      of.from.forEach(function(id){ if(seen[id]) return; seen[id]=1; var st=stationById(route,id); if(!st) return;
        var op=document.createElement("option"); op.value=id; op.textContent=st.name; s.appendChild(op); });
    });
    if(!seen[stationFilter]) stationFilter="all";
    s.value=stationFilter;
  }

  // ---------- كارت عرض شركة ----------
  function renderOffer(of){
    var c=company(of.companyId)||{name:of.label,phones:[]};
    var card=el("article","offer");
    var head='<div class="row-top"><h3>'+esc(of.label)+' <span class="mode">'+MODE[of.mode]+'</span></h3>'+badge(of.status)+'</div>';
    var btns="";
    if(c.site) btns+='<a class="btnlink" href="'+esc(c.site)+'" target="_blank" rel="noopener">الموقع</a>';
    (c.phones||[]).forEach(function(p){ btns+='<a class="btnlink" href="tel:'+esc(p.num)+'">'+esc(p.label)+': <span class="num">'+esc(p.num)+'</span></a>'; });
    card.innerHTML=head+(btns?'<div>'+btns+'</div>':"");

    // الرحلات + فلاتر
        var state="all";
    var bar=el("div","filters");
    var groups=[{id:"all",label:"الكل"}].concat(of.groups||[]).concat([{id:"later",label:"من دلوقتي",alt:true}]);
    groups.forEach(function(gp){ var b=el("button", gp.id==="all"?"on"+(gp.alt?" alt":""):(gp.alt?"alt":""), esc(gp.label)); b.type="button"; b.setAttribute("data-f",gp.id); bar.appendChild(b); });
    card.appendChild(bar);
    var count=el("p","muted small"); card.appendChild(count);
    var list=el("div","trains"); card.appendChild(list);
    var moreBtn=el("button","morebtn",""); moreBtn.type="button"; card.appendChild(moreBtn);
    var LIMIT=12, expanded=false;
    function draw(){
      list.innerHTML=""; var n=nowHM();
      var rows=of.trips.filter(function(t){ return state==="all"||(state==="later"?t.dep>=n:t.group===state); });
      var vis=expanded?rows:rows.slice(0,LIMIT);
      moreBtn.hidden=rows.length<=LIMIT;
      moreBtn.textContent=expanded?"عرض أقل":"عرض كل الرحلات ("+rows.length+")";
      vis.forEach(function(t){
        list.appendChild(el("div","train",
          '<div class="times">'+esc(t.dep)+(t.arr?'<span>←</span>'+esc(String(t.arr).replace(/\s*\(.*\)\s*$/,"")):"")+(/\(/.test(String(t.arr||""))?'<small class="nextday">'+esc((String(t.arr).match(/\((.*)\)/)||[])[1]||"")+'</small>':"")+'</div>'+
          '<div><strong>'+esc(t.type)+'</strong>'+(t.no?' <span class="no">قطار '+esc(t.no)+'</span>':"")+'</div>'+
          '<div class="meta">'+(t.dur?'المدة '+esc(t.dur):"")+'</div>'+
          '<div class="meta">'+(t.note?esc(t.note):"")+'</div>'+
          '<div class="pr">'+(t.price?esc(priceTxt(t.price))+' '+badge(of.status):'<span class="muted">السعر مش في المصدر</span>')+'</div>'));
      });
      var msg=rows.length+" رحلة من "+of.trips.length;
      if(state==="later") msg+=" (بعد "+n+" بتوقيت جهازك)";
      if(!rows.length) msg=state==="later"?"مفيش رحلات بعد دلوقتي. جرب بكرة الصبح.":"مفيش رحلات.";
      count.textContent=msg;
    }
    bar.addEventListener("click",function(e){
      var b=e.target.closest("button"); if(!b) return;
      state=b.getAttribute("data-f"); expanded=false;
      [].forEach.call(bar.children,function(x){x.classList.toggle("on",x===b);});
      draw();
    });
    moreBtn.addEventListener("click",function(){ expanded=!expanded; draw(); });
    draw();

    function more(title,html){ var d=el("details","more"); d.innerHTML="<summary>"+title+"</summary><div class=\"more-in\">"+html+"</div>"; card.appendChild(d); return d; }
    // الدرجات (أصغر، مطوية)
    if(of.classes && of.classes.length){
      var ch='<div class="chips">'+of.classes.map(function(k){
        var pr=(k.prices||[]).map(function(p){ return esc(p.cls)+" "+p.egp+" ج"; }).join(" / ");
        return '<div class="chip"><strong>'+esc(k.name)+'</strong> '+badge(k.status)+(pr?'<div class="small">'+pr+'</div>':"")+(k.note?'<div class="small muted">'+esc(k.note)+'</div>':"")+(k.priceNote?'<div class="small muted">'+esc(k.priceNote)+'</div>':"")+'</div>';
      }).join("")+'</div>';
      more("أنواع القطارات والأسعار",ch);
    }
    // المحطات (بتظهر لو البيانات فيها محطات)
    if(Array.isArray(of.from)&&of.from.length&&Array.isArray(of.to)){
    var sh='<h4>أماكن الركوب</h4><ul class="plain">';
    of.from.forEach(function(id){ var st=stationById(route,id); if(!st) return;
      sh+='<li'+(id===stationFilter?' class="hl"':"")+'>'+esc(st.name)+' '+badge(st.status)+(st.note?'<div class="small muted">'+esc(st.note)+'</div>':"")+'</li>'; });
    sh+='</ul><h4>أماكن الوصول</h4><ul class="plain">';
    of.to.forEach(function(id){ var st=stationById(route,id); if(!st) return;
      sh+='<li>'+esc(st.name)+' '+badge(st.status)+(st.note?'<div class="small muted">'+esc(st.note)+'</div>':"")+'</li>'; });
    sh+='</ul>';
    more("أماكن الركوب والوصول",sh);
    }
    // ملاحظات + إزاي تحجز
    var bk=(route.booking&&route.booking[of.mode])||[];
    var nh=(of.note?'<p class="muted small">'+esc(of.note)+'</p>':"")+(bk.length?'<h4>إزاي تحجز</h4><ul class="plain">'+bk.map(function(t){return '<li>'+esc(t)+'</li>';}).join("")+'</ul>':"");
    if(nh) more("ملاحظات وإزاي تحجز",nh);
    // المصادر
    var sr=srcLinks(of.source);
    (of.classes||[]).forEach(function(k){ sr+=srcLinks(k.source); });
    if(sr) more("المصادر",sr);
    return card;
  }

  function renderResults(){
    var box=$("results"); box.innerHTML="";
    if(!route){ box.appendChild(el("p","muted","مفيش مسارات للنوع ده لسه.")); $("routeSummary").textContent=""; $("routeOther").textContent=""; return; }
    $("routeSummary").textContent=route.summary||"";
    var shown=0;
    modeOffers(route).forEach(function(of){
      if(offerFilter!=="all" && of.id!==offerFilter) return;
      if(hasStations() && stationFilter!=="all" && of.from.indexOf(stationFilter)<0) return;
      box.appendChild(renderOffer(of)); shown++;
    });
    if(!shown) box.appendChild(el("p","muted","مفيش رحلات بالاختيار ده. غيّر الشركة أو المحطة."));
    $("routeOther").textContent=route.otherNote||"";
  }

  $("selRoute").addEventListener("change",function(e){
    route=D.routes.filter(function(r){return r.id===e.target.value;})[0];
    offerFilter="all"; stationFilter="all"; fillCompanies(); fillStations(); renderResults();
  });
  $("selCompany").addEventListener("change",function(e){ offerFilter=e.target.value; stationFilter="all"; fillStations(); renderResults(); });
  $("selStation").addEventListener("change",function(e){ stationFilter=e.target.value; renderResults(); });
  function refill(){ offerFilter="all"; stationFilter="all"; fillRoutes(); if(route){ fillCompanies(); fillStations(); } else { $("selCompany").innerHTML=""; $("selStation").innerHTML=""; } renderResults(); }
  $("modes").addEventListener("click",function(e){
    var b=e.target.closest("button"); if(!b) return;
    mode=b.getAttribute("data-mode");
    [].forEach.call($("modes").children,function(x){x.classList.toggle("on",x===b);});
    refill();
  });
  refill();

  // ---------- الشركات ----------
  var cf="all";
  function renderCompanies(){
    var box=$("coList"); box.innerHTML="";
    D.companies.filter(function(c){return cf==="all"||c.type===cf;}).forEach(function(c){
      var h='<div class="row-top"><h4>'+esc(c.name)+'</h4>'+badge(c.status)+'</div>';
      h+='<p class="muted small">'+(c.type==="train"?"قطارات":"أتوبيس")+(c.full?' · '+esc(c.full):"")+'</p>';
      if(c.note) h+='<p class="small">'+esc(c.note)+'</p>';
      if(c.site) h+='<a class="btnlink" href="'+esc(c.site)+'" target="_blank" rel="noopener">الموقع</a>';
      else if(c.siteNote) h+='<p class="small muted">'+esc(c.siteNote)+'</p>';
      (c.phones||[]).forEach(function(p){ h+='<a class="btnlink" href="tel:'+esc(p.num)+'">'+esc(p.label)+': <span class="num">'+esc(p.num)+'</span></a>'; });
      if(c.apps) h+='<p class="small muted">'+esc(c.apps)+'</p>';
      h+=srcLinks(c.source);
      box.appendChild(el("div","card",h));
    });
  }
  $("coFilters").addEventListener("click",function(e){
    var b=e.target.closest("button"); if(!b) return;
    cf=b.getAttribute("data-f");
    [].forEach.call($("coFilters").children,function(x){x.classList.toggle("on",x===b);});
    renderCompanies();
  });
  renderCompanies();

  // ---------- المصادر ----------
  Object.keys(D.sources).forEach(function(k){
    var s=D.sources[k];
    $("srcList").appendChild(el("li","",'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+'</a><div class="muted small">اتفتح بتاريخ '+arDate(s.date)+'</div>'));
  });

  // ---------- التبويبات ----------
  $("tabs").addEventListener("click",function(e){
    var b=e.target.closest("button"); if(!b) return;
    var t=b.getAttribute("data-tab");
    [].forEach.call($("tabs").children,function(x){x.classList.toggle("on",x===b);});
    ["trips","companies","sources"].forEach(function(k){ $("tab-"+k).hidden=(k!==t); });
  });
})();

(function(){
  var ib=document.getElementById("infoBtn"), box=document.getElementById("infoBox");
  if(ib&&box) ib.addEventListener("click",function(){ box.hidden=!box.hidden; ib.setAttribute("aria-expanded",String(!box.hidden)); });
  // مقدمة الفيديو: مرة في الجلسة، وتتخطى
  var intro=document.getElementById("intro"), v=document.getElementById("introVid");
  var introDone=function(){};
  function done(){ if(!intro||intro.hidden) return; intro.hidden=true; setTimeout(function(){introDone();},250); document.documentElement.style.overflow=""; try{v.pause();}catch(e){} }
  var seen=false; try{ seen=sessionStorage.getItem("introSeen")==="1"; }catch(e){}
  if(intro&&seen){ intro.hidden=true; setTimeout(function(){introDone();},300); }
  if(intro&&v&&!seen){
    try{ sessionStorage.setItem("introSeen","1"); }catch(e){}
    v.addEventListener("playing",function(){ v.style.opacity="1"; }); v.addEventListener("ended",done); v.addEventListener("error",done);
    var pr=v.play(); if(pr&&pr.catch) pr.catch(done);
    setTimeout(done,7000);
  }
  // نموذج التسجيل (الفوتر + كارت بعد الإنترو). بيبعت للـ endpoint لو متحدد في data.app.signupEndpoint
  function wire(f){
    var inp=f.querySelector("input[type=email],input[type=tel]"), msg=f.querySelector(".sgmsg");
    f.addEventListener("change",function(e){
      if(e.target.type!=="radio") return;
      var em=e.target.value==="email";
      inp.type=em?"email":"tel"; inp.inputMode=em?"email":"tel"; inp.placeholder=em?"name@example.com":"01xxxxxxxxx"; inp.value="";
    });
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var val=inp.value.trim(), em=inp.type==="email";
      var ok=em?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val):/^\+?[0-9]{8,15}$/.test(val.replace(/[\s-]/g,""));
      if(!ok){ msg.textContent=em?"اكتب إيميل صحيح.":"اكتب رقم موبايل صحيح."; return; }
      var ap=(window.ALA_DATA&&window.ALA_DATA.app)||{}, ep=ap.signupEndpoint||"", key=ap.signupKey||"";
      if(!ep||!key){ msg.textContent="التسجيل لسه مش شغال. هيتفعل قريبًا."; return; }
      var btn=f.querySelector("button[type=submit]"); if(btn) btn.disabled=true; msg.textContent="جاري الإرسال...";
      var body={access_key:key,subject:"تسجيل جديد في ع الطريق",from_name:"ع الطريق",type:em?"إيميل":"رقم موبايل",value:val,botcheck:""};
      if(em) body.email=val;
      var send=function(){
        if(window.AlaNative&&window.AlaNative.post){
          return new Promise(function(res,rej){
            var id="p"+Date.now(); window.__nativeCbs=window.__nativeCbs||{};
            window.__nativePost=function(i,code,txt){ var cb=window.__nativeCbs[i]; if(!cb) return; delete window.__nativeCbs[i];
              if(code<=0){ rej(new Error(txt)); return; }
              var j=null; try{ j=JSON.parse(txt); }catch(e){}
              cb({ok:code>=200&&code<300,j:j}); };
            window.__nativeCbs[id]=res;
            window.AlaNative.post(id,ep,JSON.stringify(body));
          });
        }
        return fetch(ep,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(body)})
          .then(function(r){ return r.json().then(function(j){ return {ok:r.ok,j:j}; }); });
      };
      send()
        .then(function(x){
          if(x.ok&&x.j&&x.j.success){ msg.textContent="تم التسجيل. شكرًا!"; inp.value=""; try{localStorage.setItem("signupDone2","1");}catch(e2){} setTimeout(function(){ var c=document.getElementById("signupCard"); if(c) c.hidden=true; },1200); }
          else { msg.textContent="التسجيل ما تمش. جرب تاني بعد شوية."; }
        })
        .catch(function(){ msg.textContent="مفيش اتصال بالنت أو حصل خطأ. جرب تاني."; })
        .then(function(){ if(btn) btn.disabled=false; });
    });
  }
  [].forEach.call(document.querySelectorAll("form.signup"),wire);
  var card=document.getElementById("signupCard");
  function showCard(){
    var d=false,l=false; try{ d=localStorage.getItem("signupDone2")==="1"; l=sessionStorage.getItem("cardLater")==="1"; }catch(e){}
    if(card&&!d&&!l) card.hidden=false;
  }
  function closeCard(){ if(card) card.hidden=true; try{ sessionStorage.setItem("cardLater","1"); }catch(e){} }
  var later=document.getElementById("sgLater"); if(later) later.addEventListener("click",closeCard);
  introDone=showCard;
  var sb=document.getElementById("signupBtn"); if(sb) sb.addEventListener("click",function(){ if(card) card.hidden=false; });
})();
