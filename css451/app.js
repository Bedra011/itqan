{
const KEY='shams-se-v1';
let S={done:{},wrong:{},lang:'en'};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s),app=$('#app'),hero=$('#hero');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const QS=LESSONS.flatMap(l=>l.quiz.map((q,i)=>({...q,key:l.id+'-'+i,l})));
const byKey=k=>QS.find(q=>q.key===k);
const EN=()=>S.lang!=='ar';
const W=()=>EN()?{q:'Question',ok:'Correct.',no:'Not quite.',rm:'Remember'}:{q:'سؤال',ok:'صح.',no:'مو هي.',rm:'احفظي هذي'};
const side=()=>EN()?'class="lt" lang="en"':'class="rt" lang="ar"';
const loc=q=>EN()?q:{...q,...LESSONS[+q.key.split('-')[0]-1].ar.quiz[+q.key.split('-')[1]]};
const langBtn=()=>`<div class="lang" role="group" aria-label="لغة الشرح"><span>لغة الشرح</span><button data-l="en" aria-pressed="${EN()}">English</button><button data-l="ar" aria-pressed="${!EN()}">عربي</button></div>`;
const wireLang=(root,redraw)=>root.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{if(b.dataset.l===S.lang)return;S.lang=b.dataset.l;save();const y=scrollY;redraw();scrollTo(0,y);app.querySelector(`.lang [data-l=${S.lang}]`).focus({preventScroll:true})});
const COMICS=[
{f:'0-rihlat-daghta',n:'0',t:'رحلة ضغطة ورا الشاشة',e:'Sequence Diagram',p:12,z:'3.4 MB'},
{f:'Chapter_5_System_Modeling',n:'5',t:'الفصل 5: خريطة قبل البناء',e:'System Modeling',p:32,z:'2.2 MB'},
{f:'Chapter_6_Architectural_Design',n:'6',t:'الفصل 6: هيكل العمارة',e:'Architectural Design',p:30,z:'2.8 MB'},
{f:'Chapter_7_Design_and_Implementation',n:'7',t:'الفصل 7: من الرسمة إلى الكود',e:'Design and Implementation',p:20,z:'1.7 MB'},
{f:'Chapter_8_Software_Testing',n:'8',t:'الفصل 8: صيد الأخطاء',e:'Software Testing',p:16,z:'1 MB'},
{f:'Chapter_22_Project_Management',n:'22',t:'الفصل 22: سلمى تقود الفريق',e:'Project Management',p:17,z:'0.8 MB'}];
let DL=null;
try{window.claude?.use?.('downloads').then(d=>{DL=d}).catch(()=>{})}catch(e){}
const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>e.remove(),5000)};
document.addEventListener('click',async e=>{
  const a=e.target.closest('a[data-dl]');if(!a||!window.claude)return;
  e.preventDefault();
  if(!DL){toast('التحميل غير متاح هنا الآن. جربي بعد ثواني.');return}
  toast('يجهز الملف…');
  try{const r=await fetch(a.getAttribute('href'));if(!r.ok)throw 0;await DL.save({filename:a.dataset.dl,data:await r.blob()});toast('تم')}
  catch(x){toast(x&&x.code==='declined'?'ألغيتي التحميل.':'ما قدر يحمل الملف. جربي مرة ثانية.')}
});
const lib=()=>window.PDFLib?Promise.resolve():new Promise((ok,no)=>{const e=document.createElement('script');e.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';e.onload=ok;e.onerror=no;document.head.append(e)});
let ALL=null;
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-all]');if(!b||b.disabled)return;
  if(window.claude&&!DL){toast('التحميل غير متاح هنا الآن. جربي بعد ثواني.');return}
  b.disabled=true;
  try{
    if(!ALL){
      await lib();const out=await PDFLib.PDFDocument.create();out.setTitle('CSS-451 Comic');
      for(const [i,c] of COMICS.entries()){b.textContent=`يجمع ${i+1} من ${COMICS.length}`;const r=await fetch(c.f+'.pdf');if(!r.ok)throw 0;const d=await PDFLib.PDFDocument.load(await r.arrayBuffer());(await out.copyPages(d,d.getPageIndices())).forEach(p=>out.addPage(p))}
      ALL=new Blob([await out.save()],{type:'application/pdf'});
    }
    const name='CSS-451_Comic_All.pdf';
    if(window.claude)await DL.save({filename:name,data:ALL});
    else{const a=document.createElement('a');a.href=URL.createObjectURL(ALL);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
    toast('تم');
  }catch(x){toast(x&&x.code==='declined'?'ألغيتي التحميل.':'ما قدر يجمع الملفات. حمّلي كل فصل لحاله.')}
  b.disabled=false;b.textContent='تحميل الكل';
});
const dlBtn=(f,t)=>`<a class="btn y" href="${f}.pdf" download="${f}.pdf" data-dl="${f}.pdf">${t}</a>`;
const next=()=>LESSONS.find(l=>!S.done[l.id])||LESSONS[0];
function stats(){
  const d=Object.keys(S.done).length;
  $('#stats').innerHTML=`<div><b>${d}/${LESSONS.length}</b><small>درس خلصتيه</small></div><div><b>${QS.length}</b><small>سؤال</small></div><div><b>${Object.keys(S.wrong).length}</b><small>سؤال للمراجعة</small></div>`;
  const pal=[['var(--p)','#fff'],['var(--y)','var(--yk)'],['var(--card)','var(--ink)']];
  $('#board').innerHTML=TOPICS.map((t,i)=>{const ls=LESSONS.filter(l=>l.tp===t.n),c=pal[i%3];return `<a href="#l-${ls[0].id}" class="bk" style="--i:${i}"><span class="bki" style="--c:${c[0]};--tc:${c[1]};--r:${((i*37)%7-3)*.7}deg;--w:${80+((i*53)%18)}%;--m:${(i*29)%8}%"><span class="bn">${t.n}</span><b>${t.t}</b><small>${ls.filter(l=>S.done[l.id]).length}/${ls.length}</small></span></a>`}).join('');
  $('#go').href='#l-'+next().id;$('#go').textContent=d?'كمّلي: '+next().t+' ←':'ابدئي أول درس ←';
}
const comicHTML=()=>`<section class="wrap sec" id="comics"><h2>تحميل الكوميك</h2><p class="sub">المنهج قصة: سلمى تسأل وكريم يشرح. بالعربي مع المسميات الإنجليزية، وابدئي من الأول بالترتيب.</p>
<div class="all"><div><b>كل الكوميك في ملف واحد</b>6 قصص · 127 صفحة · 12 MB</div><button class="btn y" data-all>تحميل الكل</button></div>
<div class="cms">${COMICS.map((c,i)=>`<article class="cm"><img src="cover-${c.n}.jpg" alt="غلاف ${c.t}" loading="lazy"><div><h3>${i+1}. ${c.t}</h3><p dir="ltr" style="text-align:right">${c.e}</p><small>${c.p} صفحة · ${c.z}</small>${dlBtn(c.f,'تحميل PDF')}</div></article>`).join('')}</div></section>`;
function home(){
  hero.hidden=false;stats();
  app.innerHTML=`<section class="wrap sec"><h2>خريطة المقرر</h2><p class="sub">${LESSONS.length} درس بترتيب المحاضرات.</p>${TOPICS.map(t=>`<div class="topic"><h3><span class="n">Chapter ${t.n}</span>${t.t} <small>${t.en}</small></h3><ul class="ls">${LESSONS.filter(l=>l.tp===t.n).map(l=>`<li class="${S.done[l.id]?'done':''}"><a href="#l-${l.id}"><span class="dot">${S.done[l.id]?'✓':l.id}</span><span>${l.t}<small dir="ltr">${l.en}</small></span></a></li>`).join('')}</ul></div>`).join('')}</section>${comicHTML()}`;
}
const flip=t=>`<button class="flip" aria-label="${t[0]}"><span class="in"><span class="f"><b>${t[0]}</b><small>اضغطي للقلب</small></span><span class="bk"><b>${t[1]}</b><span>${t[2]}</span></span></span></button>`;
const wireFlip=r=>r.querySelectorAll('.flip').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
const qHTML=(z,i)=>{const q=loc(z);return `<div class="q ${EN()?'lt':'rt'}" data-key="${q.key}"><div class="qn">${W().q} ${i+1}</div><div class="qt" style="border:0">${q.q}</div><div class="opts">${shuffle(q.o.map((t,k)=>({t,k}))).map(o=>`<button data-k="${o.k}">${o.t}</button>`).join('')}</div><div class="whybox" aria-live="polite"></div></div>`};
function wire(root,onDone){
  let n=0,right=0;const bx=root.querySelectorAll('.q');
  bx.forEach(b=>{const q=loc(byKey(b.dataset.key));b.querySelectorAll('button').forEach(x=>x.onclick=()=>{
    const ok=+x.dataset.k===q.a;
    b.querySelectorAll('button').forEach(y=>{y.disabled=true;if(+y.dataset.k===q.a)y.classList.add('ok')});
    if(ok){right++;delete S.wrong[q.key]}else{x.classList.add('no');S.wrong[q.key]=1}
    b.querySelector('.whybox').innerHTML=`<div class="why"><b class="${ok?'ok':'no'}">${ok?W().ok:W().no}</b> ${q.w}</div>`;
    save();if(++n===bx.length)onDone(right,n);
  })});
}
function lesson(id,tab){
  const i=LESSONS.findIndex(l=>l.id===id),l=LESSONS[i];if(!l)return home();
  const x=EN()?l:l.ar,pv=LESSONS[i-1],nx=LESSONS[i+1],c=COMICS.find(c=>c.n===String(l.tp));
  app.innerHTML=`<div class="wrap"><div class="crumb"><a href="#home">→ الخريطة</a></div>
  <div class="lh"><small dir="ltr">Chapter ${l.tp} · Slides ${l.sl} · Lesson ${l.id} of ${LESSONS.length}</small><h1>${l.t}</h1><div class="en">${l.en}</div></div>
  <div class="oneline"><b>الزبدة</b> ${l.one}</div><div class="an"><b>تشبيه</b>${l.an}</div>
  ${langBtn()}
  <div class="tabs"><button class="on" data-t="ex">الشرح</button><button data-t="tm">المصطلحات (${l.terms.length})</button><button data-t="qz">تدرّبي</button></div>
  <div data-p="ex"><div ${side()}><div class="body">${x.body}</div><h3 style="margin-top:28px">${W().rm}</h3><ul class="keys">${x.keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>
  <div class="cbar"><button class="btn y" id="toq">تدرّبي على الدرس ←</button>${dlBtn(c.f,'كوميك الفصل '+l.tp).replace('btn y','btn')}</div></div>
  <div data-p="tm" hidden><div class="terms">${l.terms.map(flip).join('')||'<p>مصطلحات هذا الدرس داخل الشرح.</p>'}</div></div>
  <div data-p="qz" hidden>${l.quiz.map((q,k)=>qHTML({...q,key:l.id+'-'+k},k)).join('')}<div id="res" role="status"></div></div>
  <div class="foot">${pv?`<a class="btn" href="#l-${pv.id}">→ ${pv.t}</a>`:'<span></span>'}${nx?`<a class="btn y" href="#l-${nx.id}">الدرس الجاي: ${nx.t} ←</a>`:'<a class="btn y" href="#final">الاختبار التجريبي ←</a>'}</div></div>`;
  const tb=app.querySelectorAll('.tabs button'),open=t=>{tb.forEach(b=>b.classList.toggle('on',b.dataset.t===t));app.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!==t)};
  tb.forEach(b=>b.onclick=()=>open(b.dataset.t));
  $('#toq').onclick=()=>{open('qz');$('.tabs').scrollIntoView()};
  if(tab)open(tab);
  wireLang(app,()=>lesson(id,app.querySelector('.tabs .on').dataset.t));
  wireFlip(app);
  wire(app,(r,n)=>{const ok=r>=2;if(ok){S.done[l.id]=1;save()}$('#res').innerHTML=`<div class="card"><div class="score">${r} من ${n}</div><p>${ok?'ممتاز، انحسب الدرس.':'راجعي الشرح وأعيدي. ينحسب الدرس من 2 صح.'}</p>${ok?'':'<button class="btn" id="again">أعيدي</button>'}</div>`;const a=$('#again');if(a)a.onclick=()=>{lesson(id,'qz')}});
}
function terms(){
  let f=0;const draw=()=>{const ts=LESSONS.filter(l=>!f||l.tp===f).flatMap(l=>l.terms);
  app.innerHTML=`<section class="wrap sec"><h2>المصطلحات</h2><p class="sub">${ts.length} مصطلح. اضغطي البطاقة: المعنى بالعربي والتعريف بالإنجليزي.</p><div class="filt">${[{n:0},...TOPICS].map(t=>`<button data-f="${t.n}" class="${t.n===f?'on':''}">${t.n?'Chapter '+t.n:'الكل'}</button>`).join('')}</div><div class="terms">${ts.map(flip).join('')}</div></section>`;
  wireFlip(app);app.querySelectorAll('.filt button').forEach(b=>b.onclick=()=>{f=+b.dataset.f;draw()})};draw();
}
function quiz(title,sub,qs,again){
  app.innerHTML=`<section class="wrap sec"><h2>${title}</h2><p class="sub">${sub}</p>${qs.length?langBtn()+qs.map(qHTML).join('')+'<div id="res" role="status"></div>':'<div class="empty card">ما فيه أسئلة هنا. كل سؤال تغلطين فيه ينحفظ في هذي الصفحة.</div>'}</section>`;
  if(qs.length)wireLang(app,()=>quiz(title,sub,qs,again));
  if(qs.length)wire(app,(r,n)=>{const by=TOPICS.map(t=>{const k=[...app.querySelectorAll('.q')].filter(b=>byKey(b.dataset.key).l.tp===t.n);return k.length?`<div><span>Chapter ${t.n}</span><i><u style="width:${k.filter(b=>!b.querySelector('.no')).length/k.length*100}%"></u></i><span dir="ltr">${k.filter(b=>!b.querySelector('.no')).length}/${k.length}</span></div>`:''}).join('');$('#res').innerHTML=`<div class="card"><div class="score">${r} من ${n}</div><div class="res">${by}</div><button class="btn y" id="again">${again}</button></div>`;$('#again').onclick=()=>{route()}});
}
function route(){
  const h=location.hash.slice(1)||'home';hero.hidden=true;
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h));
  if(h.startsWith('l-'))lesson(+h.slice(2));
  else if(h==='comic')app.innerHTML=comicHTML();
  else if(h==='terms')terms();
  else if(h==='mistakes')quiz('مراجعة الأخطاء','جاوبي السؤال صح ويطلع من القائمة.',shuffle(Object.keys(S.wrong).map(byKey).filter(Boolean)).slice(0,20),'حدّثي القائمة');
  else if(h==='final')quiz('الاختبار التجريبي','25 سؤال: 5 من كل فصل، تتغير كل محاولة. الأسئلة من عندنا على السلايدات، مو من بنك الدكتورة.',TOPICS.flatMap(t=>shuffle(QS.filter(q=>q.l.tp===t.n)).slice(0,5)),'اختبار جديد');
  else home();
  scrollTo(0,0);
}
addEventListener('hashchange',route);route();
}
