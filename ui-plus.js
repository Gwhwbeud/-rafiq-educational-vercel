/* رفيق — طبقة التحسينات المشتركة: أيقونات، شارات، احتفال، استماع، نسخ، مشاركة، مساعد */
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const ld=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(_){return f}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const day=d=>new Date(d||Date.now()).toLocaleDateString('sv');

/* ---------- 1) الأيقونات ---------- */
const P={
sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
book:'<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13C17 4 14 4.5 12 6z"/><path d="M12 6v13"/>',
pen:'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
type:'<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
puzzle:'<path d="M10 4a2 2 0 114 0v2h4v4h-2a2 2 0 100 4h2v4h-4v-2a2 2 0 10-4 0v2H6v-4h2a2 2 0 100-4H6V6h4z"/>',
bank:'<path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
timer:'<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M9.5 3h5"/>',
flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2 1-3.2 2-4.2.2 1.2.8 2 1.6 2.4C10.4 8 10.8 5.2 12 3z"/>',
trophy:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4v1a3 3 0 003 3M16 6h4v1a3 3 0 01-3 3M12 13v4M8.5 20h7M10 17h4"/>',
rocket:'<path d="M12 3c3 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 2-7 5-9z"/><circle cx="12" cy="10" r="1.6"/><path d="M9.5 15L8 19M14.5 15L16 19"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
bolt:'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
brain:'<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 003 3h1V4zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-3 3h-1V4z"/>',
bug:'<rect x="7" y="8" width="10" height="11" rx="5"/><path d="M9 8a3 3 0 016 0M7 13H4M17 13h3M7 9L5 7M17 9l2-2M7 17l-2 2M17 17l2 2"/>',
toolbox:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
wrench:'<path d="M14.5 6a4 4 0 005 5L10 20.5a2.1 2.1 0 01-3-3L16.5 8A4 4 0 0014.5 6z"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
medal:'<circle cx="12" cy="14" r="5"/><path d="M9 3l3 6 3-6M12 12v4"/>',
robot:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9.5 13v1M14.5 13v1M9 17h6"/>',
home:'<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
volume:'<path d="M4 10v4h4l5 4V6l-5 4zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>',
stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
box:'<path d="M12 3l8 4v10l-8 4-8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
repeat:'<path d="M4 11V9a3 3 0 013-3h11l-3-3M20 13v2a3 3 0 01-3 3H6l3 3"/>',
branch:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 4-6 3-12 7"/>',
target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
func:'<path d="M14 4h-2a3 3 0 00-3 3v10a3 3 0 01-3 3H5M7 11h8"/>',
file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
tree:'<circle cx="12" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 7v5M12 12H6v5M12 12h6v5"/>',
keyboard:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M18 10h.01M7 14h10"/>',
cards:'<rect x="4" y="6" width="11" height="14" rx="2"/><path d="M9 6V5a2 2 0 012-2h7a2 2 0 012 2v10a2 2 0 01-2 2h-3"/>',
play:'<path d="M8 5l11 7-11 7z"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>'};
const ic=(n,c)=>'<svg class="'+(c||'ic')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(P[n]||P.star)+'</svg>';
const EM={'✦':'sparkle','☰':'menu','✕':'close','✓':'check','✅':'check','📖':'book','📚':'book','✍':'pen','📝':'pen','🔤':'type','🧩':'puzzle','🏛':'bank','💻':'code','⏱':'timer','🔥':'flame','🏆':'trophy','🚀':'rocket','🏗':'layers','⚡':'bolt','🧠':'brain','🐞':'bug','🧰':'toolbox','🛠':'wrench','🔒':'lock','🏅':'medal','🤖':'robot','⌂':'home','▦':'grid','⌨':'keyboard','🃏':'cards','▶':'play'};
const RX=new RegExp('('+Object.keys(EM).join('|')+')\\uFE0F?|\\uFE0F','g');
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE|PRE|CODE|SELECT)$/;
function iconize(root){
  if(!root||root.nodeType!==1&&root.nodeType!==9)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(!n.parentNode||SKIP.test(n.parentNode.nodeName))return NodeFilter.FILTER_REJECT;RX.lastIndex=0;const hit=RX.test(n.nodeValue);RX.lastIndex=0;return hit?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
  const list=[];let n;while((n=w.nextNode()))list.push(n);
  list.forEach(t=>{
    const html=t.nodeValue.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(RX,(m,e)=>e?ic(EM[e]):'');
    const sp=document.createElement('span');sp.className='rf-i';sp.innerHTML=html;t.replaceWith(sp);
  });
}
const TOP=[['pen','كتاب|إنشاء|انشاء|تعبير|مقال'],['type','إملاء|املاء|همزة|ترقيم|التاء|الألف'],['book','قراءة|قراءه|نص|أدب|ادب|شعر'],['bank','نحو|إعراب|اعراب|صرف|بلاغة|اللغة'],['box','متغير|ثوابت|أنواع|انواع|البيانات'],['repeat','حلق|تكرار'],['branch','شرط|التحكم|القرار|switch'],['target','مؤشر|المراجع|مرجع'],['func','دالة|دوال|الدوال'],['layers','مصفوف|هياكل|بنية'],['tree','وراثة|فئات|فئة|كائن|أصناف|صنف'],['file','ملف|ملفات|تدفق|الإدخال|الإخراج'],['bolt','قوالب|قالب|استثناء|استثناءات'],['code','برنامج|ترجمة|المترجم|C\\+\\+']].map(x=>[x[0],new RegExp(x[1],'i')]);
function topicIcons(root){
  (root.querySelectorAll?root:document).querySelectorAll('.lesson-title,.drawer-item,.unit-pill,#app h3').forEach(el=>{
    if(el.dataset.ti||el.querySelector('.ic'))return;el.dataset.ti='1';
    const t=TOP.find(x=>x[1].test(el.textContent));if(t)el.insertAdjacentHTML('afterbegin',ic(t[0],'ic ti'));
  });
}

/* ---------- 2) شارات وإنجازات واحتفال ---------- */
const D=()=>(ld('rafiq_ar_lessons_v1',[]).length)+(ld('r2_done',[]).length);
const ST=()=>{const s=ld('rafiq_ar_streak_v1',{});return(s.last===day()||s.last===day(Date.now()-864e5))?(s.streak||0):0};
const BG=[
['first','أول خطوة','أنهِ درسًا','book',()=>D()>=1],['five','متقدم','5 دروس','layers',()=>D()>=5],['twenty','مثابر','20 درسًا','trophy',()=>D()>=20],
['s3','شعلة','3 أيام متتالية','flame',()=>ST()>=3],['s7','أسبوع كامل','7 أيام متتالية','medal',()=>ST()>=7],
['ace','متفوق','نتيجة 85% فأكثر','star',()=>Object.values(ld('rafiq_ar_scores_v1',{})||{}).some(v=>v&&v.best>=85)],
['lab','مبرمج','شغّل كودًا في المختبر','code',()=>!!ld('rafiq_flags',{}).lab]];
function badges(announce){
  const have=new Set(ld('rafiq_badges_v1',[])),first=!localStorage.getItem('rafiq_badges_v1');
  BG.forEach(b=>{if(!have.has(b[0])&&b[4]()){have.add(b[0]);if(announce&&!first){toast('شارة جديدة: '+b[1]);confetti();}}});
  sv('rafiq_badges_v1',[...have]);return have;
}
function badgesHTML(){const h=badges(false);return '<h3 style="margin:16px 0 4px">شاراتي</h3><div class="badges">'+BG.map(b=>'<div class="badge'+(h.has(b[0])?'':' lock')+'">'+ic(b[3])+b[1]+'<small>'+b[2]+'</small></div>').join('')+'</div>';}
function toast(m){let t=$('#rfToast');if(!t){t=document.createElement('div');t.id='rfToast';document.body.appendChild(t);}t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',2600);}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['#e9a63b','#18b6a6','#17669b','#7655bd','#e5484d'];
  for(let i=0;i<28;i++){const d=document.createElement('i');d.className='conf';d.style.cssText='left:'+Math.random()*100+'%;background:'+c[i%5]+';animation-delay:'+Math.random()*.4+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),2400);}}
const WATCH=['rafiq_ar_done_v3','rafiq_ar_lessons_v1','r2_done','rafiq_ar_streak_v1','rafiq_ar_scores_v1','rafiq_flags'];
const _si=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){let o;try{o=this.getItem(k)}catch(_){}_si.call(this,k,v);
  if(this!==localStorage||!WATCH.includes(k))return;
  try{if(/done/.test(k)&&JSON.parse(v).length>JSON.parse(o||'[]').length){toast('أحسنت! أنجزت درسًا');confetti();}}catch(_){}
  setTimeout(()=>badges(true),50);};

/* ---------- 3) استماع ---------- */
let speaking=false;
function stopTTS(){speechSynthesis.cancel();speaking=false;const f=$('#ttsFab');if(f){f.classList.remove('on');f.innerHTML=ic('volume');}}
function tts(){
  if(!('speechSynthesis' in window)){toast('جهازك ما يدعم القراءة الصوتية');return;}
  if(speaking){stopTTS();return;}
  const root=$('.lesson-card,.lesson-article')||$('#app')||document.body,c=root.cloneNode(true);
  c.querySelectorAll('button,svg,textarea,select,script,style,pre,.quiz-box,.box-title').forEach(e=>e.remove());
  const txt=c.textContent.replace(/\s+/g,' ').trim();if(!txt){toast('ما فيه نص للقراءة');return;}
  const v=speechSynthesis.getVoices().find(x=>/^ar/i.test(x.lang));
  if(!v)toast('ما لقيت صوت عربي في جهازك، بحاول بالصوت الافتراضي');
  const parts=txt.match(/[^.!؟?؛:\n]{1,180}[.!؟?؛:]?/g)||[txt];
  speaking=true;const f=$('#ttsFab');f.classList.add('on');f.innerHTML=ic('stop');
  parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p.trim());u.lang='ar-SA';if(v)u.voice=v;u.rate=.95;if(i===parts.length-1)u.onend=stopTTS;speechSynthesis.speak(u);});
}
function hasReadableLesson(){return !document.querySelector('#testScreen:not([hidden]),#statsScreen:not([hidden]),#settingsScreen:not([hidden])')&&!!document.querySelector('.lesson-card [data-ldone],.lesson-article');}
function syncTTS(){const b=$('#ttsFab');if(b)b.hidden=!hasReadableLesson();}
function mkTTS(){if($('#ttsFab')){syncTTS();return;}const b=document.createElement('button');b.id='ttsFab';b.type='button';b.setAttribute('aria-label','استمع للدرس');b.innerHTML=ic('volume');b.onclick=tts;b.hidden=true;document.body.appendChild(b);syncTTS();}

/* ---------- 4) نسخ الأكواد + مشاركة النتيجة + مسح المحادثة ---------- */
function extras(root){
  root.querySelectorAll('pre.code,pre:not([data-cp])').forEach(p=>{
    if(p.dataset.cp||p.closest('#output'))return;p.dataset.cp='1';
    const b=document.createElement('button');b.type='button';b.className='cp';b.innerHTML=ic('copy')+' نسخ';b.setAttribute('aria-label','نسخ الكود');
    b.onclick=()=>{const t=p.cloneNode(true);t.querySelector('.cp').remove();(navigator.clipboard?navigator.clipboard.writeText(t.textContent):Promise.reject()).then(()=>toast('تم نسخ الكود'),()=>toast('تعذر النسخ'));};
    p.appendChild(b);});
  root.querySelectorAll('.test-result').forEach(r=>{
    if(r.dataset.sh)return;r.dataset.sh='1';const b=document.createElement('button');b.type='button';b.className='btn rf-share';b.innerHTML=ic('share')+' مشاركة نتيجتي';
    b.onclick=()=>{const m=(r.querySelector('h3')||r).textContent.trim()+' — منصة رفيق التعليمية';
      if(navigator.share)navigator.share({text:m}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(m).then(()=>toast('تم نسخ نتيجتك، الصقها وين تبي'));};
    r.appendChild(b);});
}
function chat(){
  const log=$('#chatLog'),head=$('.assistant-head');if(!log||!head||head.dataset.cl)return;head.dataset.cl='1';
  const KEY='rafiq_chat_v1',s=ld(KEY,null);
  try{if(s&&s.html){log.innerHTML=s.html;(s.hist||[]).forEach(h=>chatHistory.push(h));log.querySelectorAll('.msg').forEach(m=>{if(/جاري إعداد الإجابة/.test(m.textContent))m.remove();});}}catch(_){}
  const b=document.createElement('button');b.type='button';b.className='btn';b.innerHTML=ic('trash')+' مسح';b.setAttribute('aria-label','مسح المحادثة');
  b.onclick=()=>{log.innerHTML='';try{chatHistory.length=0}catch(_){}localStorage.removeItem(KEY);toast('تم مسح المحادثة');};
  head.insertBefore(b,$('#closeAssistantBtn'));
  let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{let h=[];try{h=chatHistory.slice(-6)}catch(_){}sv(KEY,{html:log.innerHTML,hist:h});},800);}).observe(log,{childList:true,subtree:true,characterData:true});
}

/* ---------- 5) الوضع الداكن التلقائي + استئناف التعلّم + ربط الدوال ---------- */
function autoDark(){
  if(typeof applyPrefs!=='function'||typeof prefs==='undefined'||localStorage.getItem('rafiq_ar_prefs_v2'))return;
  const mq=matchMedia('(prefers-color-scheme:dark)'),go=()=>{if(localStorage.getItem('rafiq_ar_prefs_v2'))return;prefs.dark=mq.matches;applyPrefs();};
  go();mq.addEventListener&&mq.addEventListener('change',go);
}
function hook(name,fn){try{const o=window[name];if(typeof o==='function')window[name]=fn(o);}catch(_){}}
function hooks(){
  hook('renderStats',o=>function(){o.apply(this,arguments);const b=$('#statsBody');if(b)b.insertAdjacentHTML('beforeend',badgesHTML());});
  hook('progressHTML',o=>function(){return o.apply(this,arguments)+badgesHTML();});
  hook('openChapter',o=>function(n){try{if(unlocked(n))sv('r2_last',n)}catch(_){}return o.apply(this,arguments);});
  hook('cppHomeHTML',o=>function(){let h=o.apply(this,arguments);const n=ld('r2_last',null);
    try{if(n!=null&&chapters[n])h=h.replace('<section class="course-banner">','<div class="card rf-resume"><div><b>كمّل من حيث وقفت</b><div class="muted-sm">'+String(chapters[n][0]).replace(/[<>&]/g,'')+'</div></div><button class="btn primary" onclick="openChapter('+n+')">تابع ←</button></div><section class="course-banner">');}catch(_){}return h;});
  hook('runCppCode',o=>function(){const f=ld('rafiq_flags',{});if(!f.lab){f.lab=1;sv('rafiq_flags',f);}return o.apply(this,arguments);});
}

/* ---------- تشغيل ---------- */
function pass(r){iconize(r);topicIcons(r);extras(r);}
function start(){
  hooks();autoDark();mkTTS();chat();badges(false);
  if(!$('#rfCredit')){const f=document.createElement('footer');f.id='rfCredit';f.innerHTML='إعداد المهندس عبد الرحمن فتاحي';const host=document.querySelector('main:not(#app)')||document.body;host.appendChild(f);}
  pass(document.body);
  let q=false;new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;pass(document.body);chat();syncTTS();});}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class']});
  const tc=document.querySelector('meta[name=theme-color]');
  if(!tc){const m=document.createElement('meta');m.name='theme-color';m.content='#102b49';document.head.appendChild(m);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
