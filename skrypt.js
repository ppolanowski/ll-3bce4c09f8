const burger=document.querySelector('.burger'),nav=document.querySelector('nav'),mobile=matchMedia('(max-width:740px)');
function menu(open){
 document.body.classList.toggle('open',open);
 burger.setAttribute('aria-expanded',open);
 burger.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');
 for(const el of document.querySelectorAll('main,footer'))el.inert=open;
}
burger.onclick=()=>menu(!document.body.classList.contains('open'));
document.querySelector('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('open')){menu(false);burger.focus()}});
mobile.addEventListener('change',()=>menu(false));

// Na telefonie przycisk w nagłówku pojawia się dopiero, gdy ten z pierwszego ekranu zniknie.
const cta=document.querySelector('.hero .btn');
if(cta)new IntersectionObserver(([e])=>document.body.classList.toggle('na-wejsciu',e.isIntersecting)).observe(cta);

const waskie=matchMedia('(max-width:660px)'),bio=()=>document.querySelectorAll('.person details').forEach(d=>d.open=!waskie.matches);
bio();waskie.addEventListener('change',bio);

const form=document.querySelector('#formularz');
if(form){
 const W=['wiktoria-portret','570 841 456','+48570841456'],E=['ewa','537 084 072','+48537084072'];
 const tematy={
  prawo:{kto:'Wiktoria Szachta',opis:'Umowy, prawo AI, start‑upy i optymalizacja.',tel:W,twarze:[W],koszt:'Pierwsza konsultacja: 60 min, 246 zł brutto.'},
  'księgowość':{kto:'Ewa Szachta',opis:'Podatki, rozliczenia, kadry i płace.',tel:E,twarze:[E],koszt:'Pierwsza konsultacja: 60 min, 246 zł brutto.'},
  'oba tematy':{kto:'Wiktoria i Ewa',opis:'Prawo i podatki.',tel:W,twarze:[W,E],koszt:'Wspólna konsultacja: 60 min, 430,50 zł brutto.'}
 };
 const $=s=>form.querySelector(s),kopiuj=$('.kopiuj');
 const tresc=(termin,forma)=>`Dzień dobry,\nchcę umówić konsultację.\nProponowany termin: ${termin}\nForma spotkania: ${forma}\nProszę o potwierdzenie dostępności.`;
 function odswiez(){
  const temat=form.elements.temat.value,t=tematy[temat];
  const list=tresc(form.elements.termin.value.trim(),form.elements.forma.value);
  $('.adresat h3').textContent=t.kto;
  $('.adresat p').textContent=t.opis;
  $('.twarze').replaceChildren(...t.twarze.map(([n])=>Object.assign(new Image(),{src:`img/${n}.webp`,alt:'',className:'luk'})));
  $('.tresc').textContent=list;
  $('.koszt').textContent=t.koszt;
  $('.napisz').href=`mailto:kontakt.prolog@proton.me?subject=${encodeURIComponent('Konsultacja: '+temat)}&body=${encodeURIComponent(list.replace(/\n/g,'\r\n'))}`;
  $('.zadzwon').href='tel:'+t.tel[2];
  $('.zadzwon').textContent='Zadzwoń: '+t.tel[1];
  kopiuj.textContent='Skopiuj wiadomość';
 }
 form.addEventListener('input',odswiez);
 form.addEventListener('submit',e=>e.preventDefault());
 kopiuj.hidden=false;
 kopiuj.onclick=async()=>{
  try{await navigator.clipboard.writeText('kontakt.prolog@proton.me\n\n'+$('.tresc').textContent);kopiuj.textContent='Skopiowano z adresem e-mail'}
  catch{kopiuj.textContent='Nie udało się skopiować. Zaznacz tekst powyżej.'}
 };
 // Link przy usłudze od razu ustawia właściwy temat.
 document.addEventListener('click',e=>{const a=e.target.closest('[data-temat]');if(a){form.elements.temat.value=a.dataset.temat;odswiez()}});
 odswiez();
}

// Wejście z linku prosto do sekcji: czcionki wczytane później przesuwają stronę, więc wyrównujemy ją raz.
if(location.hash.length>1&&document.fonts){
 let ruszone=false;
 for(const z of['wheel','touchstart','keydown','pointerdown'])addEventListener(z,()=>ruszone=true,{once:true,passive:true});
 document.fonts.ready.then(()=>requestAnimationFrame(()=>{
  const cel=document.getElementById(location.hash.slice(1));
  if(cel&&!ruszone)cel.scrollIntoView({behavior:'instant'});
 }));
}
