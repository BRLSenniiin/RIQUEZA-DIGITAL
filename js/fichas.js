// ══════════════════════════════════════════════════════════════════════════
// js/fichas.js — interações das fichas longas dos livros (seções que abrem/fecham, progresso, marcar, imagens)
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar o comportamento das fichas (classes hg-*).
// COMO: funciona por delegação de eventos: vale para qualquer ficha que entrar na página, inclusive abas baixadas depois.
// ══════════════════════════════════════════════════════════════════════════

/* ===== HG: interações das fichas (delegação de eventos; sem libs) ===== */
window.HG_IMAGES = window.HG_IMAGES || {
  /* Para fixar uma imagem: 'ID-DO-PONTO': 'caminho/da/imagem.webp'  (ex.: 'hg03-1': 'Images/HG/ciclo.webp') */
};
(function(){
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function setImg(fig,src){
    var slot=fig.querySelector('.hg-slot'); if(!slot) return;
    slot.innerHTML=''; var im=document.createElement('img');
    im.src=src; im.alt=fig.getAttribute('data-alt')||''; im.loading='lazy';
    slot.appendChild(im); fig.classList.add('has-img');
  }
  function updProg(card){
    var secs=card.querySelectorAll('.hg-sec'), n=0, seen=[];
    secs.forEach(function(s,i){ if(s.getAttribute('data-seen')==='1'){n++;seen.push(i);} });
    var bar=card.querySelector('.hg-prog i'), txt=card.querySelector('.hg-prog-txt');
    if(bar) bar.style.width=(secs.length?Math.round(100*n/secs.length):0)+'%';
    if(txt) txt.textContent=n+'/'+secs.length+' seções lidas';
    lsSet('hg:seen:'+card.id, seen.join(','));
  }
  function initCard(card){
    if(card.getAttribute('data-init')==='1') return;
    card.setAttribute('data-init','1');
    var seen=(lsGet('hg:seen:'+card.id)||'').split(',').filter(function(x){return x!=='';});
    var secs=card.querySelectorAll('.hg-sec');
    seen.forEach(function(i){ if(secs[+i]) secs[+i].setAttribute('data-seen','1'); });
    secs.forEach(function(s){ if(s.open) s.setAttribute('data-seen','1'); });
    var chk=(lsGet('hg:chk:'+card.id)||'').split(',');
    card.querySelectorAll('.hg-check input').forEach(function(c,i){ if(chk.indexOf(String(i))>-1) c.checked=true; });
    card.querySelectorAll('.hg-fig').forEach(function(fig){
      var src=(window.HG_IMAGES||{})[fig.getAttribute('data-id')]; if(src) setImg(fig,src);
    });
    updProg(card);
  }
  function scan(root){
    (root.querySelectorAll?root.querySelectorAll('.hg-card'):[]).forEach(initCard);
    if(root.classList&&root.classList.contains('hg-card')) initCard(root);
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-hg]'); if(!b) return;
    var card=b.closest('.hg-card'); if(!card) return;
    var a=b.getAttribute('data-hg');
    if(a==='all'||a==='none'){
      card.querySelectorAll('.hg-sec').forEach(function(s){ s.open=(a==='all'); if(a==='all') s.setAttribute('data-seen','1'); });
      updProg(card);
    } else if(a==='hl'){
      card.classList.toggle('hg-off'); b.classList.toggle('on',!card.classList.contains('hg-off'));
    } else if(a==='go'){
      var s=card.querySelectorAll('.hg-sec')[+b.getAttribute('data-i')];
      if(s){ s.open=true; s.setAttribute('data-seen','1'); updProg(card); if(s.scrollIntoView) s.scrollIntoView({behavior:'smooth',block:'start'}); }
    } else if(a==='slot'){
      var fig=b.closest('.hg-fig'); if(!fig) return;
      var inp=document.createElement('input'); inp.type='file'; inp.accept='image/*';
      inp.onchange=function(){ if(inp.files&&inp.files[0]) setImg(fig,URL.createObjectURL(inp.files[0])); };
      inp.click();
    }
  });
  document.addEventListener('change',function(e){
    var c=e.target; if(!c.matches||!c.matches('.hg-check input')) return;
    var card=c.closest('.hg-card'), out=[];
    card.querySelectorAll('.hg-check input').forEach(function(x,i){ if(x.checked) out.push(i); });
    lsSet('hg:chk:'+card.id,out.join(','));
  });
  document.addEventListener('toggle',function(e){
    var s=e.target; if(!s.classList||!s.classList.contains('hg-sec')) return;
    var card=s.closest('.hg-card'); if(!card) return;
    if(s.open) s.setAttribute('data-seen','1');
    updProg(card);
  },true);
  function boot(){
    scan(document);
    new MutationObserver(function(ms){
      ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if(n.nodeType===1) scan(n); }); });
    }).observe(document.body,{childList:true,subtree:true});
  }
  if(document.body) boot(); else document.addEventListener('DOMContentLoaded',boot);
})();
