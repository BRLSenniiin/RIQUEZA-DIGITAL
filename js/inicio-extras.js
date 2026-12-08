// ══════════════════════════════════════════════════════════════════════════
// js/inicio-extras.js — extras da página inicial (contadores, animações ao rolar, "continuar de onde parou", filtro de portais)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar esses efeitos.
// COMO: é aditivo: se der erro aqui, o resto do site continua funcionando.
// ══════════════════════════════════════════════════════════════════════════

/* ===== HOME: interações extras (aditivo; falhas aqui não afetam o resto do portal) ===== */
(function(){
try{
  var home=document.getElementById('view-home'); if(!home) return;
  var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  var hero=home.querySelector('.hero');

  /* 1) contadores do hero */
  var stats=[].slice.call(home.querySelectorAll('.hero-stat-n')).map(function(el){
    var t=el.textContent.trim(), m=t.match(/^(\d+)(.*)$/);
    return m?{el:el,n:+m[1],suf:m[2],txt:t}:null;
  }).filter(Boolean);
  function setFinal(){ stats.forEach(function(s){ s.el.textContent=s.txt; }); }
  function countUp(){
    if(RM||!stats.length) return;
    var t0=null,dur=1100;
    stats.forEach(function(s){ s.el.textContent='0'+s.suf; });
    function step(ts){
      if(t0===null) t0=ts;
      var p=Math.min(1,(ts-t0)/dur), e=1-Math.pow(1-p,3);
      stats.forEach(function(s){ s.el.textContent=Math.round(s.n*e)+s.suf; });
      if(p<1) requestAnimationFrame(step); else setFinal();
    }
    requestAnimationFrame(step);
    setTimeout(setFinal,1800);
  }

  /* 2) revelação ao rolar (só aplica a classe se o navegador suporta; sem JS, tudo fica visível) */
  if(!RM&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ io.unobserve(e.target); e.target.classList.add('hm-in'); } });
    },{threshold:0.08});
    [].slice.call(home.querySelectorAll('.section,.mapa-card,.roadmap-step,.filo-step,.portal-card')).forEach(function(el){
      var idx=[].indexOf.call(el.parentNode.children,el);
      el.style.animationDelay=((idx%6)*70)+'ms';
      el.classList.add('hm-rv'); io.observe(el);
    });
  }

  /* 3) cadeia do hero: destaque sequencial */
  var nodes=[].slice.call(home.querySelectorAll('.chain-node')),ci=-1;
  if(!RM&&nodes.length){
    setInterval(function(){
      if(!home.classList.contains('active')) return;
      if(ci>=0) nodes[ci].classList.remove('hm-on');
      ci=(ci+1)%nodes.length; nodes[ci].classList.add('hm-on');
    },1300);
  }

  /* 4) holofote que segue o ponteiro no hero */
  if(hero&&!RM){
    hero.addEventListener('pointermove',function(e){
      var r=hero.getBoundingClientRect();
      hero.style.setProperty('--hm-x',(e.clientX-r.left)+'px');
      hero.style.setProperty('--hm-y',(e.clientY-r.top)+'px');
      hero.classList.add('hm-lit');
    });
    hero.addEventListener('pointerleave',function(){ hero.classList.remove('hm-lit'); });
  }

  /* 5) continuar de onde parou */
  var KEY='urd:last';
  function readLast(){ try{return JSON.parse(lsGet(KEY)||'null');}catch(e){return null;} }
  function findPortal(id){ try{return PORTAIS.find(function(p){return p.id===id;});}catch(e){return null;} }
  var bar=document.createElement('div'); bar.className='hm-resume'; bar.id='hm-resume'; bar.hidden=true;
  var statsEl=home.querySelector('.hero-stats');
  if(hero&&statsEl) hero.insertBefore(bar,statsEl);
  function resume(l){
    /* a página pode precisar ser baixada: a aba só é aberta quando ela já estiver na tela */
    window.openPortalPage(l.portal,function(){
      if(l.fn&&l.tab&&typeof window[l.fn]==='function'){
        var pre=(l.fn==='mkTab')?'mk-':'ec-';
        if(document.getElementById(pre+l.tab)){ try{window[l.fn](l.tab);}catch(e){} }
      }
      window.scrollTo(0,0);
    });
  }
  function renderResume(){
    var l=readLast(), p=l&&findPortal(l.portal);
    if(!p){ bar.hidden=true; return; }
    bar.textContent='';
    var k=document.createElement('span'); k.className='hm-resume-k'; k.textContent='CONTINUAR DE ONDE PAROU'; bar.appendChild(k);
    var b=document.createElement('button'); b.type='button'; b.className='hm-resume-b';
    var lab=l.label?(' · '+l.label.slice(0,70)):'';
    b.textContent=p.emoji+' '+p.name+lab+' →';
    b.addEventListener('click',function(){ resume(l); });
    bar.appendChild(b); bar.hidden=false;
  }
  var _open=window.openPortalPage;
  if(typeof _open==='function'){
    window.openPortalPage=function(id){
      var r=_open.apply(this,arguments);
      if(findPortal(id)) lsSet(KEY,JSON.stringify({portal:id}));
      return r;
    };
  }
  ['mkTab','ecTab'].forEach(function(fn){
    var o=window[fn]; if(typeof o!=='function') return;
    window[fn]=function(id){
      var r=o.apply(this,arguments);
      try{
        var cp=currentPortal;
        if(cp){
          var b=document.getElementById((fn==='mkTab'?'mkbtn-':'ecbtn-')+id);
          lsSet(KEY,JSON.stringify({portal:cp,fn:fn,tab:id,label:b?b.textContent.replace(/\s+/g,' ').trim():''}));
        }
      }catch(e){}
      return r;
    };
  });
  var _home=window.showHome;
  if(typeof _home==='function'){
    window.showHome=function(){
      var r=_home.apply(this,arguments);
      renderResume(); countUp();
      return r;
    };
  }

  /* 6) filtro rápido dos portais */
  var grid=document.getElementById('portais-grid');
  if(grid&&grid.parentNode){
    var wrap=document.createElement('div'); wrap.className='hm-filter';
    var inp=document.createElement('input'); inp.type='search'; inp.id='hm-filter-input'; inp.autocomplete='off';
    inp.placeholder='Filtrar portais por nome ou assunto…'; inp.setAttribute('aria-label','Filtrar portais');
    var cnt=document.createElement('span'); cnt.className='hm-filter-n'; cnt.id='hm-filter-n';
    wrap.appendChild(inp); wrap.appendChild(cnt); grid.parentNode.insertBefore(wrap,grid);
    function norm(t){ return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
    inp.addEventListener('input',function(){
      var q=norm(inp.value.trim()), cards=[].slice.call(grid.querySelectorAll('.portal-card')), shown=0;
      cards.forEach(function(c){
        var ok=!q||norm(c.textContent).indexOf(q)>-1;
        c.style.display=ok?'':'none'; if(ok) shown++;
      });
      cnt.textContent=q?(shown+' DE '+cards.length+' PORTAIS'):'';
    });
  }

  renderResume(); countUp();
}catch(err){ if(window.console) console.warn('home extras:',err); }
})();
