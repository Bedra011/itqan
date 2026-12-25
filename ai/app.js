{
const KEY='shams-ai-v1';
const TOP=n=>TOPICS.find(t=>t.n==n);const TL=n=>{const t=TOP(n);return t&&t.lab?t.lab:'شابتر '+n};
let S={done:{},days:[],wrong:{},exam:''};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const app=$('#app'),hero=$('#hero');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const L=id=>LESSONS.find(l=>l.id==id);
const allQ=[];
LESSONS.forEach(l=>l.quiz.forEach((q,i)=>allQ.push({...q,key:l.id+'-'+i,lid:l.id})));
EXTRA.forEach((q,i)=>allQ.push({...q,key:'x-'+i,lid:0}));
const qByKey=k=>allQ.find(q=>q.key==k);

function streak(){
  const set=new Set(S.days);let n=0;const d=new Date();
  if(!set.has(today()))d.setDate(d.getDate()-1);
  for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(set.has(k)){n++;d.setDate(d.getDate()-1)}else break}
  return n;
}
const nextLesson=()=>LESSONS.find(l=>!S.done[l.id])||LESSONS[0];

function stats(){
  const d=Object.keys(S.done).length;
  $('#stats').innerHTML=`<div><b>${d}/${LESSONS.length}</b><small>درس خلصتيه</small></div><div><b>${streak()}</b><small>يوم ستريك</small></div><div><b>${Object.keys(S.wrong).length}</b><small>سؤال للمراجعة</small></div>`;
  const hb=$('#board');if(hb&&hb.dataset.done)TOPICS.forEach((t,i)=>{const ls=LESSONS.filter(l=>l.tp===t.n);const s=hb.children[i]?.querySelector('small');if(s)s.textContent=ls.filter(l=>S.done[l.id]).length+'/'+ls.length});
  if(hb&&!hb.dataset.done){hb.dataset.done=1;const pal=[['var(--p)','#fff'],['var(--y)','var(--yk)'],['var(--card)','var(--ink)']];hb.innerHTML=TOPICS.map((t,i)=>{const ls=LESSONS.filter(l=>l.tp===t.n),dn=ls.filter(l=>S.done[l.id]).length,c=pal[i%3],r=((i*37)%7-3)*0.7,w=78+((i*53)%20),m=((i*29)%12);return `<a href="#l-${ls[0].id}" class="bk" style="--i:${i}"><span class="bki" style="--c:${c[0]};--tc:${c[1]};--r:${r}deg;--w:${w}%;--m:${m}%"><span class="bn">${t.n}</span><b>${t.t}</b><small>${dn}/${ls.length}</small></span></a>`}).join('');
    const sh=$('#shelf'),books=[...hb.children];if(sh&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const hero=$('#hero');hero.onmousemove=e=>{const r=sh.getBoundingClientRect(),mx=(e.clientX-(r.left+r.width/2))/r.width,my=(e.clientY-(r.top+r.height/2))/r.height;hb.style.transform=`rotateY(${mx*14}deg) rotateX(${-my*10}deg)`;books.forEach((b,k)=>b.style.transform=`translateX(${mx*(k+1)*4}px) translateZ(${k*3}px)`)};hero.onmouseleave=()=>{hb.style.transform='';books.forEach(b=>b.style.transform='')}}}
  $('#go').href='#l-'+nextLesson().id;
  $('#go').textContent=d?'كمّلي: '+nextLesson().t+' ←':'ابدأ أول درس ←';
}

function qHTML(q,i,label){
  const order=shuffle(q.o.map((t,k)=>({t,k})));
  return `<div class="q" data-key="${q.key}"><div class="qn">${label||('سؤال '+(i+1))}</div><div class="qt">${q.q}</div><div class="opts">${order.map(o=>`<button data-k="${o.k}">${o.t}</button>`).join('')}</div><div class="whybox"></div></div>`;
}
function wireQuiz(root,onDone){
  let answered=0,right=0;const total=root.querySelectorAll('.q').length;
  root.querySelectorAll('.q').forEach(box=>{
    const q=qByKey(box.dataset.key);
    box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{
      const k=+b.dataset.k,ok=k===q.a;
      box.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.k===q.a)x.classList.add('ok')});
      if(!ok){b.classList.add('no');shake(b)}else burstAt(b);
      box.querySelector('.whybox').innerHTML=`<div class="why"><b class="${ok?'ok':'no'}">${ok?'صح.':'مو هي.'}</b> ${q.w}</div>`;iso(box.querySelector('.whybox'));
      if(ok){right++;delete S.wrong[q.key]}else S.wrong[q.key]=1;
      answered++;save();
      if(answered===total&&onDone)onDone(right,total);
    });
  });
}


const EMBED=!window.claude&&(location.protocol==='https:'||/embed/.test(location.search));
let TTS=null;try{window.claude?.use?.('tts').then(t=>{TTS=t}).catch(()=>{})}catch(e){}
const SC=['التشبيه','الفكرة','المثال','الخلاصة'];
let P=null;
const YQ={2:'fundamentals of algorithmic problem solving levitin',3:'data structures arrays linked list stack queue graph representation',8:'fibonacci recursive vs iterative time complexity',10:'brute force string matching exhaustive search TSP knapsack',18:'change making problem dynamic programming',23:'topological sort source removal DFS'};
const ytLinks=l=>l.v.length?`<div class="ytl"><b>شرح المحاضرة على يوتيوب</b>${l.v.map(x=>`<a href="${YT(x[2])}" target="_blank" rel="noopener"><i></i><bdi dir="ltr">${x[0]}</bdi> <small>${x[1]==='ar'?'عربي':'English'}</small></a>`).join('')}</div>`:'';

function stopPlayer(){if(!P)return;P.gen++;P.playing=false;try{TTS&&TTS.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}clearTimeout(P.t);P.timers.forEach(clearTimeout);P.timers=[]}
function player(l,root,onEnd){
  const say=SAY[l.id];
  const lines=(l.ex||'').split('\n');
  root.innerHTML=`<div class="player"><div class="stage"><div class="sbar"><span>${l.lec} · ${TL(l.tp)}</span><div class="segs">${SC.map((s,i)=>`<i data-i="${i}"><u></u></i>`).join('')}</div></div><div class="scene" id="scene"></div><button class="bigplay" id="bp" aria-label="شغّلي الفيديو"><span></span></button><div class="endov" id="endov" hidden><b>خلصتي الفيديو ✓</b><div><button class="btn" data-go="ex">اقرئي الشرح</button><button class="btn" data-go="qz">3 أسئلة سريعة</button><a class="btn y" href="#pq-${l.id}">اختبار الجزئية · 10 أسئلة ←</a></div><button class="replay" id="rp">أعيدي من البداية</button></div></div>
  <div class="cap" id="cap">${say[0]}</div>
  <div class="ctrl"><button id="pv" aria-label="الجزء السابق">⏮</button><button id="pp" aria-label="تشغيل">▶</button><button id="nx" aria-label="الجزء الجاي">⏭</button><select id="rt" aria-label="السرعة"><option value="0.85">0.85×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option><option value="1.4">1.4×</option></select><label class="snd"><input type="checkbox" id="snd" checked> صوت</label><span class="sc" id="scn">1 / 4</span></div>
  <details class="trans"><summary>نص الفيديو · اضغطي أي جزء وينقلك له</summary>${SC.map((s,i)=>`<button data-j="${i}"><b>${i+1}. ${s}</b> ${say[i]}</button>`).join('')}</details></div>`;
  stopPlayer();
  P={idx:0,gen:0,playing:false,t:0,timers:[],rate:1};
  const $r=s=>root.querySelector(s);
  const scene=i=>{
    if(i===0)return `<h2>${l.t}</h2><div class="sa">${l.an}</div>`;
    if(i===1)return `<div class="sk">الزبدة</div><div class="si">${l.one}</div>`;
    if(i===2)return `<div class="sk">مثال محلول</div><pre class="sp">${lines.map(x=>`<span>${x.replace(/&/g,'&amp;').replace(/</g,'&lt;')||' '}</span>`).join('\n')}</pre>`;
    return `<div class="sk">احفظي هذي</div><ul class="sl">${l.keys.map(k=>`<li>${k}</li>`).join('')}</ul>`;
  };
  const segs=()=>root.querySelectorAll('.segs i').forEach((s,k)=>{s.className=k<P.idx?'d':k===P.idx?'a':''});
  const show=i=>{P.idx=i;$r('#scene').innerHTML=scene(i);iso($r('#scene'));$r('#cap').textContent=say[i];iso($r('#cap'));$r('#scn').textContent=(i+1)+' / 4';$r('#scn').dir='ltr';segs();root.querySelectorAll('.trans button').forEach((b,k)=>b.classList.toggle('on',k===i))};
  const reveal=(dur)=>{const items=[...root.querySelectorAll('#scene .sp span, #scene .sl li')];if(!items.length)return;items.forEach(x=>x.classList.add('hid'));const step=dur/(items.length+1);items.forEach((x,k)=>P.timers.push(setTimeout(()=>x.classList.remove('hid'),step*(k+1)*0.9)))};
  const est=txt=>Math.max(4500,txt.length*68/P.rate);
  const speak=async(txt,g)=>{
    if($r('#snd').checked&&TTS){try{await TTS.speak([{text:txt,language:'ar',rate:P.rate}]);return}catch(e){if(g!==P.gen)throw 0}}
    if($r('#snd').checked&&!TTS&&'speechSynthesis' in window){const v=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));if(v){await new Promise(res=>{const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang=v.lang;u.rate=P.rate;u.onend=res;u.onerror=res;speechSynthesis.speak(u)});return}}
    await new Promise(res=>{P.t=setTimeout(res,est(txt))});
  };
  const run=async()=>{
    const g=++P.gen;P.playing=true;$r('#pp').textContent='❚❚';$r('#bp').hidden=true;$r('#endov').hidden=true;
    while(P.idx<4&&g===P.gen){
      show(P.idx);reveal(est(say[P.idx]));
      const seg=root.querySelectorAll('.segs i u')[P.idx];seg.style.transition='none';seg.style.width='0';seg.offsetWidth;seg.style.transition=`width ${est(say[P.idx])}ms linear`;seg.style.width='100%';
      try{await speak(say[P.idx],g)}catch(e){return}
      if(g!==P.gen)return;
      P.timers.forEach(clearTimeout);root.querySelectorAll('#scene .hid').forEach(x=>x.classList.remove('hid'));
      if(P.idx<3)P.idx++;else{P.playing=false;P.idx=4;segs();$r('#pp').textContent='▶';$r('#endov').hidden=false;onEnd&&onEnd();return}
    }
  };
  const pause=()=>{stopPlayer();$r('#pp').textContent='▶';root.querySelectorAll('#scene .hid').forEach(x=>x.classList.remove('hid'));root.querySelectorAll('.segs i u').forEach((u,k)=>{u.style.transition='none';u.style.width=k<P.idx?'100%':'0'})};
  const go=i=>{pause();P.idx=Math.max(0,Math.min(3,i));show(P.idx);run()};
  show(0);
  $r('#bp').onclick=()=>run();
  $r('#pp').onclick=()=>P.playing?pause():(P.idx>3&&(P.idx=0),run());
  $r('#pv').onclick=()=>go(P.idx-1);
  $r('#nx').onclick=()=>go(P.idx+1);
  $r('#rp').onclick=()=>go(0);
  $r('#rt').onchange=e=>{P.rate=+e.target.value;if(P.playing)go(P.idx)};
  root.querySelectorAll('.trans button').forEach(b=>b.onclick=()=>go(+b.dataset.j));
  root.querySelectorAll('.segs i').forEach(b=>b.onclick=()=>go(+b.dataset.i));
  return root;
}



const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function confetti(x,y,n=24,spread=1){if(RM)return;const cols=['#ffd23f','#5b2bb5','#ff6b9d','#3ad17f','#4aa8ff'];for(let i=0;i<n;i++){const d=document.createElement('i');d.className='cf';d.style.background=cols[i%cols.length];d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);const ang=Math.random()*Math.PI*2,v=(80+Math.random()*160)*spread;d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(ang)*v}px,${Math.sin(ang)*v-60*spread}px) rotate(${Math.random()*720}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(ang)*v*1.2}px,${Math.sin(ang)*v+180*spread}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1100+Math.random()*600,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>d.remove()}}
const burstAt=el=>{const r=el.getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height/2,22,.8)};
const bigBurst=()=>{confetti(innerWidth*.25,innerHeight*.35,40,1.4);setTimeout(()=>confetti(innerWidth*.75,innerHeight*.35,40,1.4),180);setTimeout(()=>confetti(innerWidth*.5,innerHeight*.25,50,1.6),360)};
const shake=el=>{if(RM)return;el.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:380})};
const RMSRC='حسب كلام الدكتورة في مراجعة 21/12';
const RMP={1:'سلايدات 3 إلى 5 (Model Checking)، والقوانين ما عدا قانون التوزيع (سلايد 14)',2:'شابتر 7 «نفس تحديد المحاضرة» وفيه أشياء كثيرة محذوفة. ارجعي لتحديد المحاضرة',3:'شابتر 7 «نفس تحديد المحاضرة» وفيه أشياء كثيرة محذوفة',4:'الأمثلة',7:'سلايد 17 (Robotic Software Architecture)',11:'سلايدات 5، 8، 9، 11، 14، 15. وسلايد 7 تعداد بس',12:'سلايد 21 و 22',13:'الرسمات (سلايد 8 و 9 و 10) وأغلب الشابتر. ارجعي لتحديد محاضرة 12',14:'أغلب شابتر 12 محذوف. ارجعي لتحديد محاضرة 12',18:'سلايد 3 و 4 و 5',19:'النقطتين تحت Activation Rules (سلايد 18)، والكلام تحت العناوين في سلايد 13 و 14'};
const rmBox=l=>RMP[l.id]?`<div class="rmbox"><span class="rmt">محذوف</span><div><b>${l.x?'هذا الدرس كله مو داخل في الاختبار':'جزء من هذا الدرس مو داخل في الاختبار'}:</b> ${RMP[l.id]}.</div></div>`:'';
let BANK=null;
const LEC=[''].concat(LESSONS.map(l=>l.en));
const LTOP=n=>(L(n)||{}).tp;
const strip=h=>String(h).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&');
const loadBank=async()=>{if(BANK)return BANK;BANK=[];
  LESSONS.forEach(l=>{
    l.quiz.forEach((q,i)=>BANK.push({id:'L'+l.id+'-'+i,lec:l.id,kind:'choice',stem:strip(q.q),opts:[q.o[q.a]].concat(q.o.filter((_,k)=>k!==q.a)).map(strip),why:strip(q.w),srcShort:l.lec}));
    const pool=LESSONS.filter(x=>x.tp===l.tp).flatMap(x=>x.terms);const all=LESSONS.flatMap(x=>x.terms);
    l.terms.forEach((t,i)=>{let others=shuffle(pool.filter(x=>x[0]!==t[0]));if(others.length<3)others=others.concat(shuffle(all.filter(x=>x[0]!==t[0]&&!others.includes(x))));
      BANK.push({id:'L'+l.id+'-t'+i,lec:l.id,kind:'choice',stem:'«'+t[2]+'» وش المصطلح؟',opts:[t[0]].concat(others.slice(0,3).map(x=>x[0])),why:t[0]+' = '+t[1]+': '+t[2],srcShort:l.lec+' · مصطلحات'});
      BANK.push({id:'L'+l.id+'-m'+i,lec:l.id,kind:'choice',stem:'وش معنى '+t[0]+'؟',opts:[t[2]].concat(others.slice(0,3).map(x=>x[2])),why:t[0]+' = '+t[1]+': '+t[2],srcShort:l.lec+' · مصطلحات'})});
  });
  return BANK};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const norm=s=>String(s).toLowerCase().replace(/[−–]/g,'-').replace(/[×·*]/g,'x').replace(/\s+/g,'').replace(/[.,]$/,'');
function figHTML(f){
  if(f.type==='table')return `<div class="scroll"><table class="qt"><thead><tr>${f.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${f.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${f.caption?`<div class="cap2">${esc(f.caption)}</div>`:''}`;
  const W=360,H=220,P=22,X=x=>P+x/100*(W-2*P),Y=y=>P+y/100*(H-2*P),N={};f.nodes.forEach(n=>N[n.id]=n);
  const ed=f.edges.map(e=>{const a=N[e[0]],b=N[e[1]];let x1=X(a.x),y1=Y(a.y),x2=X(b.x),y2=Y(b.y);const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,r=15;if(f.directed){x2-=dx/L*r;y2-=dy/L*r}x1+=dx/L*(f.directed?r:0);y1+=dy/L*(f.directed?r:0);const mx=(X(a.x)+X(b.x))/2,my=(Y(a.y)+Y(b.y))/2;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${f.directed?'marker-end="url(#ah)"':''}/>${e[2]!=null?`<g class="w"><circle cx="${mx}" cy="${my}" r="11"/><text x="${mx}" y="${my+4}">${esc(e[2])}</text></g>`:''}`}).join('');
  return `<svg class="qg" viewBox="0 0 ${W} ${H}" role="img" aria-label="graph"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>${ed}${f.nodes.map(n=>`<g class="n"><circle cx="${X(n.x)}" cy="${Y(n.y)}" r="14"/><text x="${X(n.x)}" y="${Y(n.y)+5}">${esc(n.id)}</text></g>`).join('')}</svg>`;
}
function runSet(root,qs,title,after){
  let i=0,right=0;const wrong=[];
  const draw=()=>{
    if(i>=qs.length){
      const pct=Math.round(right/qs.length*100);
      if(right>=Math.ceil(qs.length*0.7)){setTimeout(bigBurst,150);if(!S.days.includes(today())){S.days.push(today());save()}}
      root.innerHTML=`<div class="card pqend"><div class="score">${right} من ${qs.length}</div><div class="res"><div><span>${title}</span><i><u style="width:${pct}%"></u></i><span>${pct}%</span></div></div><p>${right===qs.length?'كاملة! 👏':right>=qs.length*0.7?'ممتاز، الجزئية ثابتة عندك.':'راجعي الدرس وأعيدي. الغلط انحفظ في أخطائي.'}</p>${wrong.length?`<details><summary>الأسئلة اللي غلطتي فيها (${wrong.length})</summary>${wrong.map(q=>`<div class="wq"><b>${esc(q.stem)}</b><div class="why2">${esc(q.why)}</div></div>`).join('')}</details>`:''}<div class="fbtns">${after}</div></div>`;
      iso(root);root.querySelectorAll('[data-again]').forEach(b=>b.onclick=()=>route());return;
    }
    const q=qs[i];
    const opts=q.kind==='choice'?shuffle(q.opts.map((t,k)=>({t,k}))):null;
    root.innerHTML=`<div class="pq"><div class="pqh"><span>${title}</span><bdi dir="ltr">${i+1} / ${qs.length}</bdi></div><div class="pbar"><u style="width:${i/qs.length*100}%"></u></div>
    <div class="pqc" dir="rtl"><div class="src">${esc(q.srcShort||'')}${q.dif?' · '+q.dif:''}</div>${q.nf?`<div class="rmq" dir="rtl"><span class="rmt">محذوف</span> هذا السؤال عن <bdi dir="ltr">${esc(q.nfWhat||'')}</bdi>، والدكتورة قالت ما بيجي في الفاينل.</div>`:''}<div class="stem">${esc(q.stem)}</div>
    ${q.code?`<pre>${esc(q.code)}</pre>`:''}${q.fig?figHTML(q.fig):''}${(q.img||[]).map(s=>`<img src="${s}" alt="${esc(q.imgAlt||'')}" loading="lazy">`).join('')}
    ${opts?`<div class="opts">${opts.map(o=>`<button data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>`:`<form class="typed"><input id="ta" autocomplete="off" placeholder="Type your answer"><button class="btn y">Check</button></form>`}
    <div class="why3"></div></div></div>`;
    const done=(ok,extra)=>{
      if(ok){right++;delete S.wrong['b-'+q.id]}else{wrong.push(q);S.wrong['b-'+q.id]=1}save();
      root.querySelector('.why3').innerHTML=`<div class="why"><b class="${ok?'ok':'no'}">${ok?'صح.':'مو هي.'}</b>${extra?`<div class="wo">${esc(extra)}</div>`:''}<div class="why2">${esc(q.why)}</div></div><div class="nxt"><button class="btn y" id="nq">${i+1<qs.length?'السؤال الجاي ←':'شوفي النتيجة ←'}</button></div>`;
      root.querySelector('#nq').onclick=()=>{i++;draw();root.scrollIntoView({behavior:'smooth',block:'start'})};
    };
    if(opts)root.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;root.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.k==='0')x.classList.add('ok')});if(k){b.classList.add('no');shake(b)}else burstAt(b);done(k===0,k&&q.wo?q.wo[k-1]:'')});
    else root.querySelector('form').onsubmit=e=>{e.preventDefault();const v=root.querySelector('#ta').value;if(!v.trim())return;root.querySelector('#ta').disabled=true;e.target.querySelector('button').disabled=true;const ok=(q.acc||[]).some(a=>norm(a)===norm(v));ok?burstAt(e.target):shake(e.target);done(ok,ok?'':'Accepted: '+(q.acc||[]).join(' / '))};
  };
  draw();
}
async function partQuiz(n){
  const v=document.createElement('div');v.className='wrap sec';app.appendChild(v);
  v.innerHTML='<p class="empty">يحمّل بنك الأسئلة…</p>';
  const B=await loadBank();
  const pool=B.filter(q=>q.lec===n);
  const qs=shuffle(pool).slice(0,10);
  const l=LESSONS.find(x=>x.id===n);
  v.innerHTML=`<div class="crumb"><a href="${l?'#l-'+n:'#home'}">→ ${l?l.t:'الخريطة'}</a></div><h1 style="font-size:clamp(26px,4vw,38px);margin-top:10px">اختبار الجزئية: ${l?l.t:''}</h1><p class="sub"><bdi dir="ltr">${LEC[n]}</bdi> · ${qs.length} أسئلة من ${pool.length} (من الدرس ومصطلحاته). تتغير كل مرة.</p>${l?rmBox(l):''}<div id="pqr"></div>`;
  runSet(v.querySelector('#pqr'),qs,l?l.t:'',`<button class="btn" data-again>أسئلة جديدة</button>${l?`<a class="btn" href="#l-${n}">ارجعي للدرس</a>`:''}${n<LESSONS.length?`<a class="btn y" href="#pq-${n+1}">اختبار الجزئية الجاية ←</a>`:''}`);
}
async function bankMistakes(){
  const v=document.createElement('div');v.className='wrap sec';app.appendChild(v);
  const B=await loadBank();const qs=B.filter(q=>S.wrong['b-'+q.id]);
  v.innerHTML=`<div class="crumb"><a href="#mistakes">→ مراجعة الأخطاء</a></div><h2 style="margin-top:10px">أخطاء اختبارات الجزئيات</h2><div id="pqr"></div>`;
  if(!qs.length){v.querySelector('#pqr').innerHTML='<div class="empty card">ما فيه أخطاء من اختبارات الجزئيات.</div>';return}
  runSet(v.querySelector('#pqr'),shuffle(qs).slice(0,10),'أخطائي',`<a class="btn y" href="#mistakes">رجوع</a>`);
}

const dropBooks=()=>{const hb=$('#board');if(!hb||RM)return;hb.querySelectorAll('.bki').forEach(el=>{el.style.animation='none';void el.offsetWidth;el.style.animation=''})};
let bookIO=null;
function home(){
  hero.hidden=false;stats();
  if(!bookIO&&'IntersectionObserver' in window&&$('#shelf')){let seen=false;bookIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!seen){seen=true;dropBooks()}else if(!e.isIntersecting)seen=false}),{threshold:.35});bookIO.observe($('#shelf'))}else dropBooks();
  const terms=LESSONS.flatMap(l=>l.terms.map(t=>({t,l:l.id})));
  const pick=shuffle(terms).slice(0,16);
  const chips=pick.map((x,i)=>`<button data-i="${i}">${x.t[0]}</button>`).join('');
  const days=['سبت','أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة'];
  const set=new Set(S.days);const wk=[];const d=new Date();d.setDate(d.getDate()-((d.getDay()+1)%7));
  for(let i=0;i<7;i++){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');wk.push(`<span class="${set.has(k)?'on':''}">${days[i]}</span>`);d.setDate(d.getDate()+1)}
  const left=LESSONS.length-Object.keys(S.done).length;
  let plan='حطي تاريخ الفاينل وأوزع لك الدروس الباقية.';
  if(S.exam){const dd=Math.ceil((new Date(S.exam+'T00:00')-new Date(today()+'T00:00'))/864e5);plan=dd>0?`باقي <b class="big">${dd}</b> يوم و${left} درس: تقريبًا <b>${Math.ceil(left/dd)}</b> درس باليوم.`:'التاريخ عدى. حدّثيه.'}
  const sec=document.createElement('div');sec.id='homeMore';
  sec.innerHTML=`
  <section class="wrap"><div class="wod"><span class="wodk">مصطلح اليوم</span><b dir="ltr" id="wodt"></b><span id="wodd"></span><button class="btn" id="wodn">غيره ↻</button></div></section>
  <section class="wrap sec"><div class="card" style="border-color:var(--ink);box-shadow:5px 5px 0 var(--ink)">
   <h2>الاختبار التجريبي بشكل الفاينل</h2>
   <p class="sub">أسئلة تتسحب عشوائي كل محاولة، ولكل إجابة شرح. والغلط يروح لمراجعة الأخطاء.</p>
   <div class="exam"><div><b>Q1</b>اختيار من متعدد</div><div><b>Q2</b>صح وخطأ</div><div><b>Q3</b>التعريفات والمصطلحات</div><div><b>Q4</b>المقالي: الشبكات العصبية</div></div>
   <p style="margin-top:16px"><a class="btn y" href="#final">ابدئي الاختبار ←</a> <a class="btn" href="#essay">تدرّبي على المقالي ←</a></p></div></section>
  <section class="wrap sec"><div class="card" style="border-color:var(--p);box-shadow:5px 5px 0 var(--p)"><h2>نطاق الاختبار من كلام الدكتورة (21/12)</h2><p class="sub">اختيارات وصح وخطأ وتعريفات، وممكن تعداد. <b>المقالي من شابتر الشبكات العصبية بس.</b></p><ul class="keys"><li><b>NN (المقالي):</b> سلايد 12، 13 و 14 (العناوين البرتقالية)، 18 (البرتقالي بس)، 22، 23، 24، 26 (Feed-Forward و Recurrent). محذوف 3 و 4 و 5.</li><li><b>شابتر 6:</b> سلايد 6 + تمثيل الجمل بالرموز + قانون التوزيع (سلايد 14). باقي القوانين ما تنسأل.</li><li><b>شابتر 7:</b> نفس تحديد المحاضرة.</li><li><b>شابتر 8:</b> تقريبًا كامل، الأمثلة محذوفة.</li><li><b>شابتر 9:</b> كامل ما عدا سلايد 17.</li><li><b>شابتر 11:</b> محذوف 5، 8، 9، 11، 14، 15، 21، 22.</li><li><b>شابتر 12:</b> أغلبه محذوف (منها 8، 9، 10).</li></ul></div></section>
  <section class="wrap sec" id="paths"><h2>خريطة المقرر</h2><p class="sub">${LESSONS.length} درس بترتيب الشباترات.</p><div class="legend"><span><span class="tag">محذوف</span> الدرس كله مو داخل في الفاينل</span><span><span class="tag soft">جزء محذوف</span> جزء من الدرس بس مو داخل في الفاينل</span></div>
  ${TOPICS.map(t=>`<div class="topic"><h3><span class="n">${TL(t.n)}</span>${t.t} <small>${t.en}</small></h3><ul class="ls">${LESSONS.filter(l=>l.tp===t.n).map(l=>`<li class="${S.done[l.id]?'done':''}"><a href="#l-${l.id}"><span class="dot">${S.done[l.id]?'✓':l.id}</span><span>${l.t} ${l.x?'<span class="tag">محذوف</span>':RMP[l.id]?'<span class="tag soft">جزء محذوف</span>':''}<small>${l.lec} · ${l.en}</small></span></a></li>`).join('')}</ul></div>`).join('')}
  </section>
  <section class="wrap sec" id="parts"><h2>اختبار لكل جزئية</h2><p class="sub">10 أسئلة لكل درس، من أسئلة الدرس ومصطلحاته. تتسحب عشوائي كل مرة، ولكل سؤال شرح.</p>
  ${TOPICS.map(t=>`<div class="topic"><h3><span class="n">${TL(t.n)}</span>${t.t}</h3><div class="pqs">${LESSONS.filter(l=>l.tp===t.n).map(l=>`<a href="#pq-${l.id}"><b>${l.lec}</b><span>${l.t}</span></a>`).join('')}</div></div>`).join('')}
  </section>
  <section class="wrap sec"><h2>أدوات المذاكرة</h2><p class="sub">تساعدك تمسكين المادة وتعرفين وين واقفة.</p>
  <div class="tools">
   <div class="card"><h3>الستريك 🔥</h3><p>كل يوم تنجحين فيه في كويز درس (2 من 3) أو اختبار جزئية يزيد الستريك. ينحسب بالفهم مو بالدخول.</p><div class="week">${wk.join('')}</div></div>
   <div class="card"><h3>بنك المصطلحات</h3><p>${terms.length} مصطلح إنجليزي مشروح بالعربي كبطاقات تنقلب.</p><a class="btn" href="#terms">راجعيها</a></div>
   <div class="card"><h3>مراجعة الأخطاء</h3><p>كل سؤال غلطتي فيه يتجمع هنا. لين تجاوبينه صح يطلع.</p><a class="btn" href="#mistakes">${Object.keys(S.wrong).length} سؤال</a></div>
   <div class="card plan"><h3>جدول المراجعة</h3><label for="exd" style="font-size:14px;color:var(--mute)">تاريخ الفاينل</label><input type="date" id="exd" value="${S.exam||''}"><p id="pl">${plan}</p></div>
  </div></section>`;
  app.appendChild(sec);
  let wi=0;const wod=()=>{const x=pick[wi%pick.length];$('#wodt').textContent=x.t[0];$('#wodd').innerHTML=`<b>${x.t[1]}</b>: ${x.t[2]} <a href="#l-${x.l}">الدرس ←</a>`;wi++};wod();$('#wodn').onclick=wod;
  $('#exd').onchange=e=>{S.exam=e.target.value;save();route()};
}

function cmap(l){
  const m=MAP[l.id],say=SAY[l.id]||[];if(!m)return '';
  const br=m.b.map(x=>`<div class="cmb${x.x?' x':''}${x.e?' e':''}">${x.x?'<span class="cmt">محذوف</span>':x.e?`<span class="cmt">${l.tp===15?'★ مقالي':'★ مطلوب'}</span>`:''}<b>${x.t}</b>${x.d?`<p>${x.d}</p>`:''}${x.k.length?`<div class="cmk">${x.k.map(k=>`<span>${k}</span>`).join('')}</div>`:''}</div>`).join('');
  return `<div class="cmap"><div class="cmh">خريطة المفاهيم</div><div class="cmr"><b dir="ltr">${m.c}</b><span>${m.s}</span></div><div class="cmbs">${br}</div></div>
  <div class="steps">${SC.map((t,i)=>`<div class="st"><i>${i+1}</i><b>${t}</b><p>${say[i]||''}</p></div>`).join('')}</div>`;
}
function lesson(id){
  const l=L(id);if(!l)return home();
  const i=LESSONS.indexOf(l),nx=LESSONS[i+1],pv=LESSONS[i-1];
  const v=document.createElement('div');v.className='wrap';
  v.innerHTML=`<div class="crumb"><a href="#home">→ الخريطة</a></div>
  <div class="lh"><small>${TL(l.tp)} · ${l.lec} · الدرس ${l.id} من ${LESSONS.length}</small><h1>${l.t} ${l.x?'<span class="tag">محذوف</span>':''}</h1><div class="en">${l.en}</div></div>${rmBox(l)}
  <div id="pl"></div>
  <div class="tabs" role="tablist"><button class="on" data-t="ex">الشرح</button><button data-t="tm">المصطلحات</button><button data-t="qz">تدرّبي</button></div>
  <div data-p="ex"><div class="oneline"><b>الزبدة</b> ${l.one}</div><div class="an"><b>تشبيه</b>${l.an}</div><div class="body">${l.body}</div>${l.ex?`<h3 style="margin-top:22px">مثال محلول</h3><pre>${l.ex.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`:''}<h3 style="margin-top:22px">احفظي هذي</h3><ul class="keys">${l.keys.map(k=>`<li>${k}</li>`).join('')}</ul></div>
  <div data-p="tm" hidden><div class="terms">${l.terms.map(t=>flip(t)).join('')}</div></div>
  <div data-p="vd" hidden>${l.v.length?(EMBED?`<div class="vids emb">${l.v.map(x=>`<figure><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${x[2]}" title="${x[0]}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><figcaption><b>${x[0]}</b> · ${x[1]==='ar'?'عربي · Algorithmatics':'English · Abdul Bari'}</figcaption></figure>`).join('')}</div>`:`<div class="vids">${l.v.map(x=>`<a class="vid" href="${YT(x[2])}" target="_blank" rel="noopener"><i></i><span><b>${x[0]}</b><small>${x[1]==='ar'?'عربي · Algorithmatics':'English · Abdul Bari'} · youtu.be/${x[2]}</small></span></a>`).join('')}</div><p class="note">صفحات Claude ما تسمح بتشغيل يوتيوب داخلها، فهنا تفتح في يوتيوب. على نسخة GitHub Pages تشتغل داخل الصفحة.</p>`)+`<p class="note">من قائمة الفيديوهات اللي نزلتها الدكتورة على Teams. كلها اختيارية، ولو الفيديو اختلف عن المحاضرة فالمحاضرة والكتاب هم اللي يجي منهم الاختبار.</p>`:`<p class="empty">ما فيه فيديو لهذا الدرس في قائمة الدكتورة. فيديو الشرح فوق والسلايدات هم المرجع.</p>`}</div>
  <div data-p="qz" hidden><a class="pqbtn" href="#pq-${l.id}"><b>اختبار الجزئية كامل · 10 أسئلة</b><span>من أسئلة الدرس ومصطلحاته ←</span></a><h3 style="margin:18px 0 10px;font-size:18px">أو 3 أسئلة سريعة</h3><div id="qz">${l.quiz.map((q,k)=>qHTML(qByKey(l.id+'-'+k),k)).join('')}</div><div id="qres"></div></div>
  <div class="foot">${pv?`<a class="btn" href="#l-${pv.id}">→ ${pv.t}</a>`:'<span></span>'}${nx?`<a class="btn y" href="#l-${nx.id}">الدرس الجاي: ${nx.t} ←</a>`:`<a class="btn y" href="#final">الاختبار التجريبي ←</a>`}</div>`;
  app.appendChild(v);
  const tabs=v.querySelectorAll('.tabs button');
  tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.classList.toggle('on',x===b));v.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!==b.dataset.t)});
  const openTab=t=>{tabs.forEach(x=>x.classList.toggle('on',x.dataset.t===t));v.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!==t);v.querySelector('.tabs').scrollIntoView({behavior:'smooth',block:'start'})};
  v.querySelector('#pl').innerHTML=cmap(l);
  v.querySelectorAll('#endov [data-go], .ytafter [data-go]').forEach(b=>b.onclick=()=>openTab(b.dataset.go));
  wireFlips(v);
  wireQuiz(v.querySelector('#qz'),(r,t)=>{
    const pass=r>=2;
    if(pass){setTimeout(bigBurst,150);S.done[l.id]=1;if(!S.days.includes(today()))S.days.push(today());save()}
    v.querySelector('#qres').innerHTML=`<div class="card"><div class="score">${r} من ${t}</div><p>${pass?'ممتاز، الدرس انحسب وزاد الستريك.':'راجعي الشرح وجربي مرة ثانية. الأسئلة الغلط انحفظت في أخطائي.'}</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="again">عيدي الكويز</button>${pass&&nx?`<a class="btn y" href="#l-${nx.id}">الدرس الجاي: ${nx.t} ←</a>`:''}</div></div>`;
    v.querySelector('#again').onclick=()=>route();
  });
}

const flip=t=>`<button class="flip" aria-label="${t[0]}"><div class="in"><div class="f"><b>${t[0]}</b><small>اضغطي للمعنى</small></div><div class="bk"><b>${t[1]}</b><span>${t[2]}</span></div></div></button>`;
const wireFlips=r=>r.querySelectorAll('.flip').forEach(b=>b.onclick=()=>b.classList.toggle('on'));

function termsView(){
  const v=document.createElement('div');v.className='wrap sec';
  v.innerHTML=`<h2>بنك المصطلحات</h2><p class="sub">كل مصطلحات المقرر، مرتبة بالشابتر. اضغطي البطاقة تنقلب.</p>${TOPICS.map(t=>`<div class="topic"><h3><span class="n">${TL(t.n)}</span>${t.t}</h3><div class="terms">${LESSONS.filter(l=>l.tp===t.n).flatMap(l=>l.terms).map(flip).join('')}</div></div>`).join('')}`;
  app.appendChild(v);wireFlips(v);
}

function mistakes(){
  const v=document.createElement('div');v.className='wrap sec';
  const keys=Object.keys(S.wrong).filter(k=>!k.startsWith('b-')).filter(qByKey);
  v.innerHTML=`<h2>مراجعة الأخطاء</h2><p class="sub">كل سؤال جاوبتيه غلط موجود هنا. جاوبيه صح ويختفي.</p>${Object.keys(S.wrong).some(k=>k.startsWith('b-'))?`<a class="pqbtn" href="#bm"><b>أخطائي من بنك الدكتورة (${Object.keys(S.wrong).filter(k=>k.startsWith('b-')).length})</b><span>أعيديها ←</span></a>`:''}${keys.length?`<div id="mq">${keys.map((k,i)=>{const q=qByKey(k);const l=L(q.lid);return qHTML(q,i,l?`من: ${l.t} · <a href="#l-${l.id}">الدرس</a>`:'من الاختبار التجريبي')}).join('')}</div>`:'<div class="empty card">ما فيه أخطاء الحين. حلّي كويز أو الاختبار التجريبي.</div>'}`;
  app.appendChild(v);
  if(keys.length)wireQuiz(v.querySelector('#mq'));
}

const SECS=[
{n:'Q1',t:'اختيار من متعدد',k:10,from:q=>!q.s,s:0},
{n:'Q2',t:'صح وخطأ',k:6,from:q=>false,s:2},
{n:'Q3',t:'التعريفات والمصطلحات',k:6,from:q=>false,s:3}];
function final(){
  const v=document.createElement('div');v.className='wrap sec';
  const used=new Set();const parts=SECS.map(s=>{
    const pool=shuffle(allQ.filter(q=>!used.has(q.key)&&(s.from(q)||(s.s&&q.s===s.s))&&!(q.lid&&L(q.lid).x)&&!q.rm));
    const pick=pool.slice(0,s.k);pick.forEach(q=>used.add(q.key));return {...s,qs:pick};
  });
  let c=0;
  v.innerHTML=`<h2>الاختبار التجريبي</h2><p class="sub">22 سؤال: اختيارات وصح وخطأ وتعريفات. يتجدد كل مرة تفتحينه. والمقالي له صفحة خاصة.</p>
  ${parts.map(p=>`<div class="secbar"><span>${p.n}</span><b>${p.t}</b></div>`+p.qs.map(q=>qHTML(q,c++,`${p.n} · سؤال ${c}`)).join('')).join('')}
  <div id="fres"></div><div class="foot"><a class="btn" href="#home">→ الخريطة</a><a class="btn" href="#essay">Q4 المقالي ←</a><button class="btn y" id="new">أسئلة جديدة</button></div>`;
  app.appendChild(v);
  v.querySelector('#new').onclick=()=>route();
  wireQuiz(v,()=>{
    const rows=parts.map(p=>{let r=0;p.qs.forEach(q=>{const b=v.querySelector(`.q[data-key="${q.key}"] button.ok`);if(b&&!v.querySelector(`.q[data-key="${q.key}"] button.no`))r++});return {p,r}});
    const tot=rows.reduce((a,x)=>a+x.r,0);
    v.querySelector('#fres').innerHTML=`<div class="card"><div class="score">${tot} من ${c}</div><div class="res">${rows.map(x=>`<div><span>${x.p.n} ${x.p.t}</span><i><u style="width:${x.r/x.p.qs.length*100}%"></u></i><span>${x.r}/${x.p.qs.length}</span></div>`).join('')}</div><p>الغلط راح لأخطائي.</p></div>`;
    v.querySelector('#fres').scrollIntoView({behavior:'smooth'});
  });
}

const iso=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('code,pre,bdi,.f,.marq,.en,small,script,style')?2:(/[A-Za-z]/.test(n.data)?1:2)});const ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/([A-Za-z(][A-Za-z0-9 ()=+\-−×·,./'ᵈᵏⁿⁱ²³⁰¹⁴⁵⁶⁷⁸⁹₀₁₂ᵢ≤≥<>|]*[A-Za-z0-9)ᵈᵏⁿⁱ²³¹₀₁₂ᵢ]|[A-Za-z])/).forEach((p,i)=>{if(i%2){const b=document.createElement('bdi');b.textContent=p;f.appendChild(b)}else if(p)f.appendChild(document.createTextNode(p))});n.replaceWith(f)})};
function essay(){
  const v=document.createElement('div');v.className='wrap sec';
  v.innerHTML=`<h2>تدريب المقالي: الشبكات العصبية</h2><p class="sub">المقالي يجي من هذا الشابتر بس. اكتبي إجابتك بالإنجليزي، وبعدين افتحي الإجابة النموذجية من السلايد وقارني.</p>${ESSAY.map((e,i)=>`<div class="card es" style="margin:14px 0"><div class="qn">سؤال ${i+1} · ${e.src}</div><div class="qt" dir="ltr" style="text-align:left">${e.q}</div><textarea dir="ltr" rows="4" style="width:100%;margin:10px 0;font:inherit;padding:10px;border:2px solid var(--ink);border-radius:10px" placeholder="Write your answer here…"></textarea><button class="btn y" data-i="${i}">شوفي الإجابة النموذجية</button><pre hidden dir="ltr" style="white-space:pre-wrap;margin-top:12px">${esc(e.a)}</pre></div>`).join('')}`;
  app.appendChild(v);
  v.querySelectorAll('.es button').forEach(b=>b.onclick=()=>{const p=b.nextElementSibling;p.hidden=!p.hidden;b.textContent=p.hidden?'شوفي الإجابة النموذجية':'خبّي الإجابة'});
}
function route(){
  stopPlayer();
  const h=location.hash.slice(1)||'home';
  const more=$('#homeMore');if(more)more.remove();
  [...app.children].forEach(c=>{if(c!==hero)c.remove()});
  hero.hidden=h!=='home';
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h||(h.startsWith('l-')&&a.getAttribute('href')==='#home')));
  if(h.startsWith('l-'))lesson(+h.slice(2));
  else if(h==='terms')termsView();
  else if(h==='mistakes')mistakes();
  else if(h==='final')final();
  else if(h==='essay')essay();
  else if(h.startsWith('pq-'))partQuiz(+h.slice(3));
  else if(h==='bm')bankMistakes();
  else home();
  [...app.children].forEach(c=>{if(c!==hero)iso(c)});
  if(h!=='home')scrollTo(0,0);
}
addEventListener('hashchange',route);
route();
}
