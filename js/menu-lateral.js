// ══════════════════════════════════════════════════════════════════════════
// js/menu-lateral.js — menu lateral: gaveta no celular, recolher no desktop, filtro de páginas e destaque ao rolar
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o comportamento do menu. O HTML dele está em partes/menu-lateral.js.
// COMO: estilos em css/partes/menu-gaveta.css.
// ══════════════════════════════════════════════════════════════════════════

/* ===== NAVEGAÇÃO LATERAL (aditivo; falhas aqui não afetam o resto do portal) ===== */
(function(){
try{
  var sb=document.getElementById('sidebar'); if(!sb) return;
  var KEY='urd:sb:collapsed', body=document.body;
  var mq=window.matchMedia?window.matchMedia('(max-width:768px)'):{matches:false};
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function $(id){return document.getElementById(id);}
  function isMob(){return !!mq.matches;}
  function sync(){
    var open=isMob()&&sb.classList.contains('mob-open');
    body.classList.toggle('sb-drawer',open);
    var ob=$('sb-open'); if(ob) ob.setAttribute('aria-expanded',(isMob()?open:!body.classList.contains('sb-collapsed'))?'true':'false');
  }
  function openNav(focusSearch){
    sb.classList.add('mob-open'); sync();
    if(focusSearch) setTimeout(function(){var i=$('search-input'); if(i) i.focus();},240);
  }
  function closeNav(back){
    sb.classList.remove('mob-open'); sync();
    if(back){var o=$('sb-open'); if(o) o.focus();}
  }
  function setCollapsed(v){
    body.classList.toggle('sb-collapsed',v); lsSet(KEY,v?'1':'0'); sync();
    var o=$('sb-open'),c=$('sb-collapse');
    if(v&&o) o.focus(); else if(!v&&c) c.focus();
  }
  if(lsGet(KEY)==='1') body.classList.add('sb-collapsed');

  var ob=$('sb-open'), sbt=$('sb-sbtn'), col=$('sb-collapse'), bd=$('sb-backdrop');
  if(ob) ob.addEventListener('click',function(){ if(isMob()){ if(sb.classList.contains('mob-open')) closeNav(); else openNav(false); } else setCollapsed(false); });
  if(sbt) sbt.addEventListener('click',function(){openNav(true);});
  if(col) col.addEventListener('click',function(){setCollapsed(true);});
  if(bd) bd.addEventListener('click',function(){closeNav(true);});
  document.addEventListener('click',function(e){
    if(isMob()&&sb.classList.contains('mob-open')&&e.target.closest&&e.target.closest('#sb-nav .sb-link, .sb-logo')) closeNav();
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&isMob()&&sb.classList.contains('mob-open')){ e.preventDefault(); closeNav(true); }
  });
  if(window.MutationObserver) new MutationObserver(sync).observe(sb,{attributes:true,attributeFilter:['class']});
  var onMq=function(){ if(!isMob()) sb.classList.remove('mob-open'); sync(); };
  if(mq.addEventListener) mq.addEventListener('change',onMq); else if(mq.addListener) mq.addListener(onMq);
  sync();

  /* filtro de páginas: ignora acentos, esconde grupos vazios, avisa quando não acha nada */
  function plain(t){var s=String(t||'').toLowerCase(); try{s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}catch(e){} return s;}
  window.filterNav=function(q){
    var nav=$('sb-nav'); if(!nav) return;
    var v=plain(q).trim(), shown=0;
    [].forEach.call(nav.querySelectorAll('.sb-link'),function(l){
      var ok=!v||plain(l.textContent).indexOf(v)>-1; l.style.display=ok?'flex':'none'; if(ok) shown++;
    });
    [].forEach.call(nav.querySelectorAll('.sb-section-label'),function(lb){
      var any=!v, n=lb.nextElementSibling;
      while(n&&!n.classList.contains('sb-section-label')){ if(n.classList.contains('sb-link')&&n.style.display!=='none') any=true; n=n.nextElementSibling; }
      lb.style.display=any?'':'none';
    });
    var em=$('sb-empty');
    if(!em){ em=document.createElement('div'); em.id='sb-empty'; em.className='sb-empty'; nav.appendChild(em); }
    em.style.display=(v&&!shown)?'block':'none';
    if(v&&!shown) em.textContent='Nenhuma página encontrada para “'+String(q).trim()+'”.';
    var w=document.querySelector('.sb-search'); if(w) w.classList.toggle('has-q',!!String(q||'').length);
  };
  var si=$('search-input'), sw=document.querySelector('.sb-search');
  if(si&&sw){
    var cb=document.createElement('button'); cb.type='button'; cb.className='sb-clear'; cb.setAttribute('aria-label','Limpar busca'); cb.textContent='×';
    cb.addEventListener('click',function(){ si.value=''; window.filterNav(''); si.focus(); });
    sw.appendChild(cb);
    si.addEventListener('keydown',function(e){
      if(e.key==='Enter'){ var f=[].filter.call(document.querySelectorAll('#sb-nav .sb-link'),function(l){return l.style.display!=='none';})[0]; if(f){ e.preventDefault(); f.click(); } }
      else if(e.key==='Escape'&&si.value){ e.preventDefault(); e.stopPropagation(); si.value=''; window.filterNav(''); }
    });
  }
}catch(err){ if(window.console) console.warn('nav:',err); }
})();

// ── ACTIVE SIDEBAR ON SCROLL (home only) ──
window.addEventListener('scroll', () => {
  if (currentPortal) return;
  const sections = document.querySelectorAll('#view-home section[id]');
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) cur = s.id;
  });
  document.querySelectorAll('.sb-link:not([data-portal])').forEach(l => {
    const href = l.getAttribute('href');
    if (href) l.classList.toggle('active', href === '#'+cur);
  });
}, {passive:true});
