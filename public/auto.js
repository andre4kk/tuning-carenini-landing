const MAX=10, dl=document.querySelector('dialog');
const prova=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(src);i.onerror=()=>ok(null);i.src=src});
document.querySelectorAll('[data-auto]').forEach(async g=>{
  const {auto,nome}=g.dataset;
  const foto=(await Promise.all(Array.from({length:MAX},(_,i)=>prova(`/foto/auto/${auto}-${i+1}.jpg`)))).filter(Boolean);
  const t=document.createElement('div');t.className='track';g.append(t);
  if(!foto.length){t.innerHTML='<div class="slide ok" style="display:grid;place-items:center">Foto in arrivo</div>';return}
  foto.forEach((src,i)=>{
    const b=document.createElement('button');b.type='button';b.className='slide';
    b.style.background=`url(${src}) center/cover`;b.setAttribute('aria-label',`Ingrandisci ${nome}, foto ${i+1}`);
    b.onclick=()=>{dl.firstElementChild.style.backgroundImage=`url(${src})`;dl.showModal()};
    t.append(b);
  });
  if(foto.length<2)return;
  const c=document.createElement('div');c.className='ctl';
  c.innerHTML='<button type="button" aria-label="Foto precedente">‹</button><button type="button" aria-label="Foto successiva">›</button>';
  [...c.children].forEach((x,i)=>x.onclick=()=>{
    const d=i?1:-1,max=t.scrollWidth-t.clientWidth,p=t.children[1].offsetLeft-t.children[0].offsetLeft;
    let a=t.scrollLeft+d*p;
    if(d>0&&t.scrollLeft>=max-5)a=0;else if(d<0&&t.scrollLeft<=5)a=max;
    t.scrollTo({left:a,behavior:'smooth'});
  });
  g.append(c);
});
