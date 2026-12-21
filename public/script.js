const calma=matchMedia('(prefers-reduced-motion: reduce)').matches;
const dlg=document.querySelector('dialog');
document.querySelectorAll('.slide[data-img]').forEach(s=>{
  const i=new Image();
  i.onload=()=>{s.style.background=`url(${s.dataset.img}) center/cover`;s.classList.add('ok')};
  i.src=s.dataset.img;
  if(s.closest('.gal'))s.onclick=()=>{if(!s.classList.contains('ok'))return;
    dlg.firstElementChild.style.backgroundImage=`url(${s.dataset.img})`;dlg.showModal()};
});
document.querySelectorAll('.car').forEach(c=>{
  const t=c.querySelector('.track'),n=t.children.length,o=c.querySelector('output');
  const passo=()=>t.children[1].offsetLeft-t.children[0].offsetLeft;
  const cur=()=>Math.round(t.scrollLeft/passo());
  const vai=d=>{let x=t.scrollLeft+d*passo(),max=t.scrollWidth-t.clientWidth;
    if(d>0&&t.scrollLeft>=max-5)x=0;else if(d<0&&t.scrollLeft<=5)x=max;
    t.scrollTo({left:x,behavior:calma?'auto':'smooth'})};
  const [p,s]=c.querySelectorAll('.ctl button');p.onclick=()=>vai(-1);s.onclick=()=>vai(1);
  t.addEventListener('scroll',()=>o.value=`${cur()+1} / ${n}`);
  if(c.classList.contains('hero')&&!calma){
    let stop=false;['pointerdown','focusin'].forEach(e=>c.addEventListener(e,()=>stop=true));
    setInterval(()=>{if(!stop&&!c.matches(':hover'))vai(1)},6000);
  }
});
(()=>{
  const K='tc-avviso-cookie';
  const b=document.createElement('div');
  b.className='cookie';b.hidden=true;b.setAttribute('role','dialog');b.setAttribute('aria-label','Informazioni sui cookie');
  b.innerHTML='<button type="button" class="x" aria-label="Chiudi">×</button><p><strong>Cookie</strong><br>Questo sito usa solo strumenti tecnici: nessuna profilazione e nessuna statistica. <a href="/privacy#cookie">Leggi la cookie policy</a></p><button type="button" class="btn">Ho capito</button>';
  document.body.append(b);
  const chiudi=()=>{b.hidden=true;try{localStorage.setItem(K,'1')}catch(e){}};
  b.querySelectorAll('button').forEach(x=>x.onclick=chiudi);
  let visto=false;try{visto=localStorage.getItem(K)==='1'}catch(e){}
  b.hidden=visto;
  document.querySelectorAll('[data-cookie]').forEach(x=>x.onclick=()=>b.hidden=false);
})();
