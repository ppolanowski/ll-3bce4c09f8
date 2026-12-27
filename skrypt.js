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
 // Kalendarz: dni robocze od jutra, bez świąt, początek spotkania między 10:00 a 17:00.
 const pole=form.elements.termin,otworz=Object.assign(document.createElement('button'),{type:'button',className:'wybierz'});
 otworz.setAttribute('aria-haspopup','dialog');pole.type='hidden';pole.after(otworz);
 const okno=document.createElement('dialog');okno.className='okno';okno.setAttribute('aria-labelledby','okno-tytul');
 okno.innerHTML=`<div class="kal"><h3 id="okno-tytul">Wybierz termin</h3>
<div class="miesiac"><button type="button" data-krok="-1" aria-label="Poprzedni miesiąc"></button><strong aria-live="polite"></strong><button type="button" data-krok="1" aria-label="Następny miesiąc"></button></div>
<div class="tydzien" aria-hidden="true"><span>pon.</span><span>wt.</span><span>śr.</span><span>czw.</span><span>pt.</span></div><div class="dni"></div>
<p id="okno-godzina">Godzina <span>(możesz pominąć)</span></p><div class="godziny" role="group" aria-labelledby="okno-godzina"></div>
<div class="acts"><button type="button" class="btn gotowe">Gotowe</button><button type="button" class="link wyczysc">Wyczyść</button></div></div>`;
 document.body.append(okno);
 const o=s=>okno.querySelector(s),data=(d,opcje)=>d.toLocaleDateString('pl-PL',opcje);
 const jutro=new Date();jutro.setHours(0,0,0,0);jutro.setDate(jutro.getDate()+1);
 function wolne(d){
  if(d<jutro||d.getDay()%6===0)return true;
  if(['1.1','6.1','1.5','3.5','15.8','1.11','11.11','24.12','25.12','26.12'].includes(d.getDate()+'.'+(d.getMonth()+1)))return true;
  const r=d.getFullYear(),a=r%19,b=Math.floor(r/100),c=r%100,h=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,
   l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;
  return [1,60].some(x=>+new Date(r,Math.floor(n/31)-1,n%31+1+x)===+d); // poniedziałek wielkanocny i Boże Ciało
 }
 const pierwszy=new Date(jutro);while(wolne(pierwszy))pierwszy.setDate(pierwszy.getDate()+1);
 let dzien=null,godzina='',miesiac;
 function rysuj(){
  const r=miesiac.getFullYear(),m=miesiac.getMonth(),dni=[];
  o('.miesiac strong').textContent=data(miesiac,{month:'long',year:'numeric'});
  o('[data-krok="-1"]').disabled=r===pierwszy.getFullYear()&&m===pierwszy.getMonth();
  for(let d=new Date(r,m,1);d.getMonth()===m;d.setDate(d.getDate()+1)){
   if(d.getDay()%6===0)continue;
   const b=Object.assign(document.createElement('button'),{type:'button',textContent:d.getDate(),disabled:wolne(d)});
   b.dataset.dzien=+d;b.setAttribute('aria-label',data(d,{weekday:'long',day:'numeric',month:'long'}));b.setAttribute('aria-pressed',+d===+dzien);
   if(!dni.length)b.style.gridColumn=d.getDay();
   dni.push(b);
  }
  o('.dni').replaceChildren(...dni);
  o('.godziny').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===godzina));
  o('.gotowe').disabled=!dzien;
 }
 function zapisz(){
  pole.value=dzien?data(dzien,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+(godzina&&`, godz. ${godzina}`):'';
  otworz.textContent=dzien?data(dzien,{weekday:'short',day:'numeric',month:'long'})+(godzina&&`, ${godzina}`):'Wybierz dzień i godzinę';
  otworz.classList.toggle('puste',!dzien);
  odswiez();
 }
 for(let g=10;g<18;g++)o('.godziny').append(Object.assign(document.createElement('button'),{type:'button',textContent:g+':00'}));
 otworz.onclick=()=>{
  const d=dzien||pierwszy;miesiac=new Date(d.getFullYear(),d.getMonth(),1);rysuj();okno.showModal();
  o(`[data-dzien="${+d}"]`).focus();
 };
 okno.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(e.target===okno)okno.close();
  if(!b)return;
  if(b.dataset.krok){miesiac.setMonth(miesiac.getMonth()+ +b.dataset.krok);rysuj()}
  else if(b.dataset.dzien){dzien=new Date(+b.dataset.dzien);rysuj();o(`[data-dzien="${+dzien}"]`).focus()}
  else if(b.closest('.godziny')){godzina=godzina===b.textContent?'':b.textContent;rysuj()}
  else{if(b.matches('.wyczysc')){dzien=null;godzina=''}okno.close()}
 });
 okno.addEventListener('close',zapisz);
 o('.dni').addEventListener('keydown',e=>{
  const krok={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.key];if(!krok)return;
  e.preventDefault();const b=[...o('.dni').children];let i=b.indexOf(e.target)+krok;
  while(b[i]?.disabled)i+=krok;
  b[i]?.focus();
 });
 zapisz();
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
