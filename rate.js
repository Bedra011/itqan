{
const FORM={url:'https://docs.google.com/forms/d/e/1FAIpQLScNBWz-w3vgP_bgEhdDhYdUltrBAemGqj9DlkrllRgJoWYBqg/formResponse',rating:'entry.85528195',name:'entry.1922967199',text:'entry.2048378697',page:'entry.2007277492'};
const BASE=new URL('.',document.currentScript.src).href;
const UNIT=location.pathname.includes('/ai/')?['ai','الذكاء الاصطناعي']:location.pathname.includes('/css451/')?['css451','هندسة البرمجيات']:/algo/.test(location.pathname)?['algo','الخوارزميات']:['main','الصفحة الرئيسية'];
const WORDS=['','ما عجبني','يحتاج شغل','زين','حلو','مرة حلو'];
const css=document.createElement('style');
css.textContent=`
.rt{padding-block:10px 46px}
.rt-c{background:var(--card);color:var(--ink);border:3px solid var(--ink);border-radius:20px;box-shadow:6px 6px 0 var(--ink);padding:24px;display:grid;gap:14px;max-width:680px;margin:0 auto}
.rt h2{font:700 24px/1.4 "Readex Pro",sans-serif;margin:0}
.rt p{margin:0;color:var(--mute);font-size:14.5px}
.rt fieldset{border:0;margin:0;padding:0;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.rt-w{flex-basis:auto}
@media(max-width:600px){.rt-c{padding:20px 14px}.rt fieldset{gap:2px}.rt-w{flex-basis:100%;margin:0}.rt-w:empty{display:none}}
.rt legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.rt-s{position:relative;width:clamp(40px,12.5vw,52px);aspect-ratio:1;cursor:pointer;border-radius:12px}
.rt-s input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.rt-s i{position:absolute;inset:2px;background:var(--mute);opacity:.4;-webkit-mask:url("${BASE}sun.png") center/contain no-repeat;mask:url("${BASE}sun.png") center/contain no-repeat;transition:transform .15s,opacity .15s;pointer-events:none}
.rt-s.on i{background:light-dark(#f2b400,#ffd23f);opacity:1;transform:scale(1.08) rotate(12deg)}
.rt-s:has(:focus-visible){outline:3px solid var(--p);outline-offset:1px}
.rt-w{font-weight:700}
@media(min-width:601px){.rt-w{margin-inline-start:10px}}
.rt label.rt-l{font-weight:700;font-size:15px}
.rt textarea,.rt input[type=text]{display:block;width:100%;margin-top:6px;min-height:48px;font:inherit;font-weight:400;font-size:16px;color:var(--ink);background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:12px 14px}
.rt textarea{min-height:96px;resize:vertical}
.rt textarea:focus,.rt input[type=text]:focus{outline:none;border-color:var(--p)}
.rt-b{justify-self:start;min-height:46px;padding:10px 24px;border-radius:12px;border:2px solid var(--ink);background:var(--y);color:var(--yk);font:inherit;font-weight:700;box-shadow:3px 3px 0 var(--ink);cursor:pointer}
.rt-b:disabled{opacity:.55;cursor:default}
.rt .rt-m{color:var(--ink);font-weight:700}
.rt-m:empty{display:none}
.rt-o{max-width:680px;margin:26px auto 0;border:2px dashed var(--line);border-radius:16px;background:var(--card);padding:14px 20px}
.rt-o summary{cursor:pointer;font-weight:700;min-height:32px}
.rt-o article{border-top:2px solid var(--line);padding:12px 0}
.rt-o article p{color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere}
.rt-o small{color:var(--mute)}`;
document.head.append(css);
const sec=document.createElement('section');
sec.className='wrap rt';sec.hidden=true;
sec.innerHTML=`<form class="rt-c"><h2>كيف كانت هذي الصفحة؟</h2><p>تقييمك يوصل لبيدرا وما يظهر للزوار.</p>
<fieldset><legend>التقييم من 5 شموس</legend>${[1,2,3,4,5].map(n=>`<label class="rt-s"><input type="radio" name="rt" id="rt-${n}" value="${n}" aria-label="${n} من 5"><i></i></label>`).join('')}<span class="rt-w"></span></fieldset>
<label class="rt-l" for="rt-n">الاسم (اختياري)<input type="text" id="rt-n" maxlength="60" autocomplete="name" placeholder="اسمك"></label>
<label class="rt-l" for="rt-t">اكتبي رأيك (اختياري)<textarea id="rt-t" maxlength="1000" placeholder="وش عجبك؟ وش نعدّل؟"></textarea></label>
<button class="rt-b" type="submit">أرسلي التقييم</button><p class="rt-m" role="status"></p></form>`;
document.querySelector('body > footer').before(sec);
const q=s=>sec.querySelector(s),form=q('form'),suns=[...sec.querySelectorAll('.rt-s')],text=q('textarea'),name=q('#rt-n'),btn=q('.rt-b'),msg=q('.rt-m');
let n=0,db=null,uid=null,sending=false;
const hash=()=>{const h=location.hash.slice(1);return /^[a-z0-9-]+$/i.test(h)?h:'home'};
let page=hash();
const paint=k=>{suns.forEach((s,i)=>s.classList.toggle('on',i<k));q('.rt-w').textContent=WORDS[k]};
const pick=k=>{n=k;suns.forEach((s,i)=>s.firstChild.checked=i+1===k);paint(k)};
const clear=()=>{pick(0);text.value=''};
suns.forEach((s,i)=>{s.onpointerenter=e=>{if(e.pointerType==='mouse')paint(i+1)};s.onpointerleave=()=>paint(n);s.firstChild.onchange=()=>{pick(i+1);msg.textContent='';snap()}});
text.oninput=name.oninput=()=>snap();
const snap=()=>{try{window.claude?.hot?.snapshot(()=>({rate:{n,t:text.value,w:name.value,page}}))}catch(e){}};
const label=()=>{if(page==='home')return UNIT[1];const h=document.querySelector('#app h1:not(#hero h1),#app h2');return UNIT[1]+' · '+(h?h.textContent.trim().slice(0,120):page)};
const send=async r=>{
  if(db){
    const ref=db.doc('ratings/'+uid),s=await ref.get(),d=s.exists?s.data():{};
    await ref.set({pages:{...(d.pages||{}),[r.key]:{n:r.n,w:r.w,t:r.t,p:r.p,at:Date.now()}}});
  }else await fetch(FORM.url,{method:'POST',mode:'no-cors',body:new URLSearchParams({[FORM.rating]:r.n,[FORM.name]:r.w,[FORM.text]:r.t,[FORM.page]:r.p})});
};
form.onsubmit=async e=>{
  e.preventDefault();
  if(sending)return;
  if(!n){msg.textContent='اختاري عدد الشموس أول.';return}
  sending=btn.disabled=true;msg.textContent='يرسل…';
  const from=page;
  try{
    await send({key:UNIT[0]+'_'+page,n,w:name.value.trim(),t:text.value.trim(),p:label()});
    if(from===page){clear();snap();msg.textContent='وصل تقييمك، شكرًا لك.'}
    owner();
  }catch(x){if(from===page)msg.textContent='ما انرسل التقييم. جربي مرة ثانية.'}
  sending=btn.disabled=false;
};
addEventListener('hashchange',()=>{const h=hash();if(h===page)return;page=h;clear();msg.textContent='';snap()});
let isOwner=false;
const owner=async()=>{
  if(!isOwner||UNIT[0]!=='main')return;
  const all=(await db.collection('ratings').get()).docs.flatMap(d=>Object.values(d.data().pages||{})).sort((a,b)=>b.at-a.at);
  let o=q('.rt-o');if(!o){o=document.createElement('details');o.className='rt-o';sec.append(o)}
  const el=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
  const avg=all.length?(all.reduce((a,r)=>a+(+r.n||0),0)/all.length).toFixed(1):0;
  o.replaceChildren(el('summary',all.length?`التقييمات الواصلة لك: ${all.length} · المتوسط ${avg} من 5`:'التقييمات الواصلة لك: 0'),el('p','هذا الجزء يظهر لك أنتِ بس.'),...all.map(r=>{const a=document.createElement('article');a.append(el('b',`${r.w||'بدون اسم'} · ${r.n} من 5 · ${r.p}`),el('p',r.t||''),el('small',new Date(r.at).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn')));return a}));
};
(async()=>{
  if(window.claude?.use){
    const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!d||!u)return;
    uid=await u.id();if(!uid)return;
    if(await u.can?.('data.write')===false)return;
    db=d;isOwner=await u.isOwner();
  }else if(!FORM.url)return;
  sec.hidden=false;
  window.claude?.hot?.ready?.(d=>{const r=d?.rate;if(r&&r.page===page){pick(r.n);text.value=r.t;name.value=r.w||''}});
  owner().catch(()=>{});
})().catch(()=>{});
}
