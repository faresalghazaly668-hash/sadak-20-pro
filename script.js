const $=id=>document.getElementById(id);
/* أحداث التطبيق: بقية الملفات تستمع لها بدل تعديل الدوال */
const emit=(n,d)=>document.dispatchEvent(new CustomEvent('sd:'+n,{detail:d}));
const SKILLS={
 conf:{n:'الثقة والتغلب على الرهبة',s:'ثقة',adv:'ابدأ بخطابات قصيرة أمام شخص واحد ثم زد العدد تدريجيًا، ونفّس 4-7-8 قبل كل تقديم مباشرة.'},
 body:{n:'لغة الجسد والحركة',s:'جسد',adv:'تدرّب أمام المرآة على وقفة مفتوحة (كتفان للخلف، قدمان بعرض الكتفين)، واربط كل فكرة بإيماءة يد هادفة بدل التململ.'},
 voice:{n:'نبرة الصوت والإيقاع',s:'صوت',adv:'اقرأ بصوت عالٍ يوميًا وسجّل نفسك، وتدرّب على الوقفات القصيرة وتغيير السرعة والنبرة بين الفكرة وأخرى.'},
 eye:{n:'التواصل البصري',s:'نظر',adv:'اختر ثلاث نقاط في القاعة (يمين، وسط، يسار) وتناوب نظرك بينها كل جملة أو جملتين كأنك تحدث أشخاصًا مختلفين.'},
 org:{n:'تنظيم المحتوى والهيكلة',s:'محتوى',adv:'استخدم هيكل PREP: نقطة واضحة، سبب، مثال واقعي، ثم أعد صياغة النقطة في جملة واحدة قوية.'}
};
const QUESTIONS=[
 {s:'conf',t:'أستطيع التحدث أمام جمهور دون توتر يربك كلامي'},
 {s:'conf',t:'أشعر بالسيطرة على أعصابي في اللحظات التي تسبق التقديم'},
 {s:'conf',t:'أتعامل بهدوء مع الأسئلة والمقاطعات أثناء الحديث'},
 {s:'body',t:'أقف وأتحرك بثبات دون تململ أو التفات متكرر'},
 {s:'body',t:'أستخدم يدي وإيماءاتي بشكل طبيعي يؤكد كلامي'},
 {s:'voice',t:'صوتي واضح ومسموع للجميع دون مجهود'},
 {s:'voice',t:'أتنوع في نبرتي وسرعتي وأتجنّب الرتابة'},
 {s:'eye',t:'أوزّع نظري على الجمهور كلهم لا على شخص واحد'},
 {s:'eye',t:'أحدّث وأنا ناظر للمستمعين لا للورقة أو الأرض'},
 {s:'org',t:'أخطط لنقاط واضحة قبل أن أبدأ الحديث'},
 {s:'org',t:'كلامي مرتب: مقدمة ثم محتوى ثم خاتمة'},
 {s:'org',t:'ألتزم بالوقت المحدد دون حشو أو حذف'}
];
const SCALE=['أبدًا','نادرًا','أحيانًا','غالبًا','دائمًا'];
const EXS=[
 {id:'e1',sk:'conf',t:'تنفّس 4-7-8 قبل التقديم',d:3,dsc:'تقنية تنفس علمية تخفض التوتر قبل الصعود مباشرة.',st:['اجلس واقفًا بظهر مستقيم','شهيق من الأنف 4 ثوانٍ','احبس النفس 7 ثوانٍ','زفير بطيء من الفم 8 ثوانٍ','كرّر الدورة 5 مرات']},
 {id:'e2',sk:'conf',t:'سلم الثقة المتدرج',d:10,dsc:'تعرض تدريجي يبني ثقتك خطوة خطوة.',st:['خطّط خطابًا دقيقة واحدة','قدّمه أمام شخص واحد','كرّره أمام 3 أشخاص','سجّل نفسك بالكاميرا وشاهد','لاحظ كيف تحسّن توترك بين المحاولات']},
 {id:'e3',sk:'conf',t:'وقفة القوة',d:2,dsc:'لغة جسد تعزز شعورك بالسيطرة قبل أي موقف.',st:['قف بصدر مفتوح ويدان على الخصر','ارفع رأسك وانظر للأمام بثبات','حافظ على الوقفة دقيقتين','تنفّس بعمق وأنت كذلك','ادخل موقف الحديث بنفس الوقفة']},
 {id:'e4',sk:'body',t:'تمرين المرآة',d:5,dsc:'راقب جسدك كما يراك الجمهور.',st:['قف أمام مرآة أو استخدم استوديو الكاميرا','خطب 3 دقائق عن أي موضوع','راقب يديك: هل تخفى وراء ظهرك؟','صحّح التململ والالتواء','أعد المحاولة بوقفة مفتوحة']},
 {id:'e5',sk:'body',t:'الإيماءة الهادفة',d:5,dsc:'كل فكرة لها حركة تدعمها.',st:['اختر خطابًا من 5 أفكار','أرفق كل فكرة بإيماءة يد مختلفة','اجعل الإيماءة واسعة وواضحة','توقف عن الإيماءة عند السكون','سجّل وقارن أول محاولة بالأخيرة']},
 {id:'e6',sk:'voice',t:'القراءة بتغيير النبرة',d:5,dsc:'طوّر مرونة صوتك وإيقاعك.',st:['اختر فقرة من كتاب','اقرأها بسرعتك العادية','أعد القراءة مبطئًا مع وقفات','ردد الجمل المهمة بنبرة أعلى','سجّل نفسك واسمع الفرق']},
 {id:'e7',sk:'voice',t:'تمرين الوقفات',d:4,dsc:'الصمت أقوى أداة في الخطاب.',st:['خطب فكرة ثم توقف ثانيتين تمامًا','قاوم رغبة ملء الصمت بكلمة حشو','استخدم الوقفة قبل النقطة المهمة','لاحظ كيف يرتفع انتباه المستمع','كرّر مع 5 أفكار مختلفة']},
 {id:'e8',sk:'eye',t:'قاعدة النقاط الثلاث',d:5,dsc:'وزّع نظرك كأن الجمهور ثلاث دوائر.',st:['تخيّل 3 مناطق: يمين، وسط، يسار','أكمل جملة كاملة مع كل منطقة','لا "تمشي" بعينيك بسرعة','ابقِ النظرة 3-5 ثوانٍ لكل نقطة','خطب دقيقتين بالتناوب']},
 {id:'e9',sk:'eye',t:'النظرة قبل الكلمة',d:3,dsc:'ابدأ بالتواصل قبل الصوت.',st:['اختر مكانًا وحدد "جمهورك" المتخيل','انظر لنقطة ثانية كاملة قبل أن تتكلم','ابدأ جملتك الأولى وأنت ناظر للأمام','لا تبدأ حديثك وناظر للأرض','كرّر 5 مرات']},
 {id:'e10',sk:'org',t:'هيكل PREP',d:5,dsc:'أقوى هيكل للإجابة عن أي سؤال أو فكرة.',st:['اذكر النقطة (Point) في جملة','اذكر السبب (Reason)','اعطِ مثالًا واقعيًا (Example)','أعد صياغة النقطة (Point)','طبّقه على 3 أفكار مختلفة']},
 {id:'e11',sk:'org',t:'خريطة الخطاب',d:6,dsc:'ابنِ خطابًا كاملًا في دقائق.',st:['اختر موضوعًا','اكتب جملة افتتاحية جذابة','ارسم 3 نقاط رئيسية','اختم بخاتمة تدعو لفعل','خطب الخطاب كاملًا دون ورقة']}
];
const TOPICS=['التعلم مدى الحياة','أثر التكنولوجيا على علاقاتنا','لماذا نقرأ؟','قوة العادات الصغيرة','السفر يغير الشخصية','أهمية الفشل في النجاح','إدارة الوقت حقيقة أم وهم؟','الذكاء الاصطناعي والمستقبل','العمل الجماعي','الإبداع في الحياة اليومية','البيئة ومسؤوليتنا','القيادة الحقيقية','قوة كلمة "لا"','الصديق الحقيقي','الطموح مقابل الرضا','الصحة النفسية للطلاب'];
const PLAN=[
 {w:1,t:'الأسبوع 1 · الأساس والثقة',ts:[
  {id:'w1a',s:'conf',t:'تنفّس 4-7-8 قبل كل جلسة تدريب'},
  {id:'w1b',s:'conf',t:'وقفة القوة دقيقتين كل صباح'},
  {id:'w1c',s:'body',t:'خطب أمام المرآة 3 دقائق'},
  {id:'w1d',s:'org',t:'سجّل مقدمة تعريف بنفسك 60 ثانية'}]},
 {w:2,t:'الأسبوع 2 · الصوت والإيقاع',ts:[
  {id:'w2a',s:'voice',t:'قراءة بصوت عالٍ مع تغيير النبرة (5 دقائق)'},
  {id:'w2b',s:'voice',t:'توقف ثانيتين بعد كل فكرة أثناء الحديث'},
  {id:'w2c',s:'voice',t:'سجّل نفسك وقارن النبرة بين تسجيلتين'},
  {id:'w2d',s:'org',t:'خطاب دقيقتين بهيكل PREP'}]},
 {w:3,t:'الأسبوع 3 · الجسد والتواصل البصري',ts:[
  {id:'w3a',s:'eye',t:'طبّق قاعدة النقاط الثلاث في حديث يومي'},
  {id:'w3b',s:'body',t:'اربط كل فكرة بإيماءة هادفة'},
  {id:'w3c',s:'eye',t:'حادث 3 أشخاص مع تواصل بصري واعٍ'},
  {id:'w3d',s:'conf',t:'خطب 3 دقائق أمام صديق أو فرد من العائلة'}]},
 {w:4,t:'الأسبوع 4 · التكامل والأداء الحقيقي',ts:[
  {id:'w4a',s:'org',t:'مرتجل 60 ثانية يوميًا (تحدي المنصة)'},
  {id:'w4b',s:'org',t:'خطاب 5 دقائق كامل مسجّل بالاستوديو'},
  {id:'w4c',s:'body',t:'راجع التسجيل ودوّن 3 ملاحظات للتحسين'},
  {id:'w4d',s:'conf',t:'قدّم خطابًا حقيقيًا أمام مجموعة'}]}
];
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

/* ===== الحسابات وتسجيل الدخول (تخزين آمن + دخول فوري) ===== */
/* طبقة تخزين آمنة: تعمل حتى لو كان المتصفح/المعاينة يمنع localStorage */
const MEM={};
const stGet=k=>{try{return localStorage.getItem(k)}catch(e){return (k in MEM)?MEM[k]:null}};
const stSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){MEM[k]=v}};
const stDel=k=>{try{localStorage.removeItem(k)}catch(e){delete MEM[k]}};
const USR_KEY='spk_users',SES_KEY='spk_session';
const hashPw=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(((h<<5)+h)^s.charCodeAt(i))>>>0;return 'h'+h.toString(36)+'.'+s.length};
const slug=s=>(s||'').toLowerCase().replace(/\s+/g,'_').replace(/[^a-z0-9_\u0621-\u064A]/g,'').replace(/_+/g,'_').replace(/^_+|_+$/g,'').slice(0,20);
let S=null,UKEY=null,CUR=null;
const freshState=()=>({res:null,chk:{},ses:[],done:{},ai:null,exEvals:{}});
const loadUsers=()=>{try{return JSON.parse(stGet(USR_KEY))||{}}catch(e){return{}}};
const save=()=>{if(UKEY)stSet(UKEY,JSON.stringify(S))};
function normalize(){
 if(!S||typeof S!=='object')S=freshState();
 if(!Array.isArray(S.ses))S.ses=[];
 if(!S.chk||typeof S.chk!=='object')S.chk={};
 if(!S.done||typeof S.done!=='object')S.done={};
 if(!S.exEvals||typeof S.exEvals!=='object')S.exEvals={};
 S.ses=S.ses.filter(x=>x&&typeof x==='object').map(x=>({...x,min:+x.min||0,f:+x.f||0,ev:x.ev==null?null:+x.ev||0}));
 for(const o of [S.done,S.exEvals])for(const k in o)if(!/^[\w-]+$/.test(k))delete o[k];
 for(const k in S.done)S.done[k]=+S.done[k]||0;
 for(const k in S.exEvals)S.exEvals[k]=(Array.isArray(S.exEvals[k])?S.exEvals[k]:[]).map(x=>({...x,sc:+(x&&x.sc)||0}));
}
function boot(){
 let sess=null;try{sess=stGet(SES_KEY)}catch(e){sess=null}
 if(sess==='guest'){enterApp('guest');return}
 const users=loadUsers();
 if(sess&&users[sess]){enterApp(sess);return}
 $('authGate').classList.add('on');
}
function hashPwV2(pw, salt){
 let h1=0x811c9dc5, h2=0x01000193;
 const str=(salt||'')+'::'+pw+'::sadak_v25';
 for(let i=0;i<str.length;i++){
  const c=str.charCodeAt(i);
  h1^=c; h1=Math.imul(h1,0x01000193)>>>0;
  h2=(h2+Math.imul(c,131)+(i*17))>>>0;
 }
 return 'v2$'+h1.toString(36)+'$'+h2.toString(36)+'$'+pw.length;
}
function verifyPw(stored, pw, k){
 if(!stored)return true;
 if(stored.startsWith('v2$'))return stored===hashPwV2(pw, k);
 return stored===hashPw(pw+k);
}
function togglePw(id, btn){
 const el=$(id);if(!el)return;
 const isPw=el.type==='password';
 el.type=isPw?'text':'password';
 if(btn)btn.textContent=isPw?'🙈':'👁';
}
function updPwStrength(){
 const el=$('rgPass'), bar=$('pwBar'), hint=$('pwHint');
 if(!el||!bar||!hint)return;
 const v=el.value||'';
 let score=0;
 if(v.length>=6)score++;
 if(v.length>=9)score++;
 if(/[A-Za-zء-ي]/.test(v)&&/[0-9]/.test(v))score++;
 if(/[^A-Za-z0-9ء-ي]/.test(v))score++;
 const pct=[0,28,55,80,100][score]||0;
 const col=['transparent','#ff6b81','#ffb454','#36c8f4','#2dd4a7'][score]||'transparent';
 const lbl=['أدخل 6 أحرف فأكثر للأمان','ضعيفة — أضف أرقامًا أو طولًا أكبر','متوسطة — جيدة للحفظ المحلي','قوية — ممتاز','قوية جدًا — أمان عالٍ'][score]||'';
 bar.style.width=pct+'%';
 bar.style.background=col;
 hint.textContent=v.length?'قوة كلمة المرور: '+lbl:'قوة كلمة المرور: أدخل 6 أحرف فأكثر للأمان';
}
function renderSavedAccounts(){
 const box=$('savedAccBox');if(!box)return;
 const users=loadUsers();
 const keys=Object.keys(users).filter(k=>k!=='guest');
 if(!keys.length){box.style.display='none';return}
 box.style.display='block';
 box.innerHTML='<div class="saved-acc-title">الحسابات المحفوظة على هذا الجهاز:</div><div class="saved-acc-list">'+
  keys.slice(0,5).map(k=>`<button type="button" class="saved-acc-chip" onclick="quickPickAccount('${k.replace(/'/g,"\'")}')">${esc(users[k].n||k)}</button>`).join('')+'</div>';
}
function quickPickAccount(k){
 const users=loadUsers();
 if(!users[k])return;
 $('liUser').value=users[k].n||k;
 $('lErr').textContent='';
 $('liPass').focus();
}
function authTab(t){
 const l=t==='login';
 $('tabLogin').classList.toggle('act',l);
 $('tabReg').classList.toggle('act',!l);
 $('loginForm').style.display=l?'block':'none';
 $('regForm').style.display=l?'none':'block';
 $('authTitle').textContent=l?'تسجيل الدخول':'إنشاء حسابك';
 $('aErr').textContent='';$('lErr').textContent='';
 if(l)renderSavedAccounts();
}
function enterApp(u){
 CUR=u;UKEY='spk_v1_'+u;
 $('authGate').classList.remove('on');
 const users=loadUsers();
 const disp=u==='guest'?'زائر':((users[u]&&users[u].n)?users[u].n:u);
 $('uName').textContent=disp;
 $('uAv').textContent=((disp||'؟').trim().charAt(0))||'؟';
 $('uChip').style.display='flex';$('btnOut').style.display='';
 try{S=JSON.parse(stGet(UKEY))}catch(e){S=null}
 normalize();
 try{syncExerLockUI();renderEx();updateHome();syncAiCfgToUI()}catch(e){console.error(e)}
 emit('login');
}
function showPassHint(){
 const raw=($('liUser')?$('liUser').value.trim():'');
 const err=$('lErr');if(!err)return;
 if(!raw){err.textContent='اكتب اسمك أو اسم المستخدم أولًا لعرض التلميح';return}
 const users=loadUsers();
 let k=slug(raw);
 if(!users[k]){
  const byName=Object.keys(users).find(x=>{
   const uo=users[x]||{};
   return (uo.n||'').toLowerCase()===raw.toLowerCase()||(uo.u||'').toLowerCase()===raw.toLowerCase();
  });
  if(byName)k=byName;
 }
 if(!users[k]){err.textContent='لم يتم العثور على حساب بهذا الاسم';return}
 const h=(users[k].hint||'').trim();
 err.style.color=h?'var(--a2)':'#ffb9c3';
 err.textContent=h?('تلميح كلمة المرور: '+h):'لم يتم حفظ تلميح لهذا الحساب';
 setTimeout(()=>{if(err)err.style.color=''},4500);
}
function doReg(){
 const err=$('aErr');err.textContent='';
 try{
  const name=$('rgName').value.trim();
  const customUser=($('rgUser')?$('rgUser').value.trim():'');
  const role=($('rgRole')?$('rgRole').value:'تطوير الإلقاء والخطابة');
  const pass=$('rgPass').value;
  const pass2=($('rgPass2')?$('rgPass2').value:pass);
  const hint=($('rgHint')?$('rgHint').value.trim():'');
  if(name.length<2){err.textContent='اكتب اسمك الكامل أولًا (حرفان على الأقل)';$('rgName').focus();return}
  if(!pass||pass.length<6){err.textContent='اختر كلمة مرور من 6 أحرف على الأقل لحماية حسابك';$('rgPass').focus();return}
  if(pass!==pass2){err.textContent='كلمتا المرور غير متطابقتين';$('rgPass2').focus();return}
  const users=loadUsers();
  let k=slug(customUser||name)||('user'+Date.now().toString(36));
  if(users[k])k=k+'_'+Date.now().toString(36).slice(-4);
  users[k]={p:hashPwV2(pass, k),n:name,u:customUser||k,role,hint,createdAt:Date.now()};
  stSet(USR_KEY,JSON.stringify(users));
  stSet(SES_KEY,k);
  enterApp(k);
  toast('أهلاً '+name+'! تم إنشاء حسابك في صَدَاك بنجاح 🎉');
 }catch(e){
  enterApp('guest');
  toast('تم الدخول كزائر بسبب قيود التخزين في المتصفح','ok');
 }
}
function doLogin(){
 const raw=$('liUser').value.trim(),pass=$('liPass').value;
 const rem=$('liRemember')?$('liRemember').checked:true;
 const err=$('lErr');err.textContent='';
 if(!raw){err.textContent='اكتب اسمك أو اسم المستخدم';$('liUser').focus();return}
 const users=loadUsers();
 let k=slug(raw);
 if(!users[k]){
  const byName=Object.keys(users).find(x=>{
   const uo=users[x]||{};
   return (uo.n||'').toLowerCase()===raw.toLowerCase()||(uo.u||'').toLowerCase()===raw.toLowerCase();
  });
  if(byName)k=byName;
 }
 if(!users[k]){err.textContent='لا يوجد حساب بهذا الاسم — أنشئ حسابًا جديدًا أولًا';return}
 if(users[k].p){
  if(!pass){err.textContent='أدخل كلمة المرور الخاصة بحسابك';$('liPass').focus();return}
  if(!verifyPw(users[k].p, pass, k)){err.textContent='كلمة المرور غير صحيحة';$('liPass').focus();return}
 }
 if(rem)stSet(SES_KEY,k);
 else stDel(SES_KEY);
 enterApp(k);
 toast('أهلاً بعودتك '+(users[k].n||k)+' 👋 تقدمك محفوظ');
}
function guestMode(){
 stSet(SES_KEY,'guest');
 enterApp('guest');
 toast('دخلت كزائر');
}
function logout(){
 if(!confirm('تسجيل الخروج؟ تقدمك محفوظ في حسابك.'))return;
 stDel(SES_KEY);
 location.reload();
}
let toT;
function toast(m,k='ok'){const t=$('toast');t.textContent=m;t.className='toast on '+k;clearTimeout(toT);toT=setTimeout(()=>t.classList.remove('on'),3400)}
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
const esc=s=>(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ===== التنقل ===== */
function go(v){
 if(v==='exer'&&!hasResult()){
  toast('أكمل تقييمك أولًا لتظهر النتيجة وتُفتح صفحة التمارين 🔒','bad');
  v='aieval';
 }
 if(v!=='aieval'&&typeof aiActive!=='undefined'&&aiActive)aiFinish(true);
 if(v!=='cam'&&stream)camOff();
 document.querySelectorAll('.view').forEach(x=>x.classList.remove('on'));
 $('view-'+v).classList.add('on');
 document.querySelectorAll('.nv').forEach(b=>b.classList.toggle('act',b.dataset.view===v));
 window.scrollTo({top:0,behavior:'smooth'});
 if(v==='plan')renderPlan();
 if(v==='track')renderTrack();
 if(v==='exer')renderEx();
 if(v==='assess'&&S.res)renderResults();
 if(v==='home')updateHome();
 if(v==='mytrain')renderMy();
}

/* ===== بطاقات المهام بالرئيسية ===== */
(function(){
 $('skillCards').innerHTML=Object.entries(SKILLS).map(([k,v])=>
  `<div class="card"><h3>${v.n}</h3><p class="mut" style="margin-top:6px">${v.adv}</p></div>`).join('');
})();

/* ===== الاختبار ===== */
$('quiz').innerHTML=QUESTIONS.map((q,i)=>
 `<div class="q"><p>${i+1}. ${q.t}</p><div class="opts">${SCALE.map((l,vi)=>`<label class="opt"><input type="radio" name="q${i}" value="${vi+1}"><span>${l}</span></label>`).join('')}</div></div>`).join('');
document.addEventListener('change',e=>{
 if(e.target.matches('.opt input')){
  e.target.closest('.opts').querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));
  e.target.closest('.opt').classList.add('sel');
 }
 const n=QUESTIONS.filter((_,i)=>document.querySelector(`input[name="q${i}"]:checked`)).length;
 $('qProg').textContent=`أجبت ${n} من ${QUESTIONS.length} أسئلة`;
});

function grade(){
 const per={conf:[],body:[],voice:[],eye:[],org:[]};
 for(let i=0;i<QUESTIONS.length;i++){
  const el=document.querySelector(`input[name="q${i}"]:checked`);
  if(!el){toast('أجب عن جميع الأسئلة أولًا','bad');return}
  per[QUESTIONS[i].s].push(+el.value);
 }
 const scores={};let sum=0,cnt=0;
 for(const k in per){const v=per[k].reduce((a,b)=>a+b,0)/per[k].length*20;scores[k]=Math.round(v);sum+=v;cnt++}
 const overall=Math.round(sum/cnt);
 const sorted=Object.entries(scores).sort((a,b)=>a[1]-b[1]);
 const weak=sorted[0][1]<75?sorted.slice(0,2).map(x=>x[0]):[sorted[0][0]];
 S.res={scores,overall,weak,when:Date.now()};
 S.first=S.first||{scores};save();
 renderResults();
 document.getElementById('resArea').scrollIntoView({behavior:'smooth'});
 toast('تم تحليل إجاباتك — هذه نتائجك! ✨');
 emit('graded');
 if(typeof syncExerLockUI==='function')syncExerLockUI();if(typeof renderEx==='function')renderEx();
 if(typeof renderMy==='function')renderMy();
}
const lvl=s=>s>=80?['ممتاز','var(--ok)']:s>=60?['جيد','#a78bfa']:s>=40?['يحتاج تحسين','var(--warn)']:['أولوية قصوى','var(--bad)'];

function renderResults(){
 const r=S.res;if(!r){$('resArea').innerHTML='';return}
 const C=2*Math.PI*52;
 const lv=lvl(r.overall);
 const sorted=Object.entries(r.scores).sort((a,b)=>b[1]-a[1]);
 const best=sorted[0],worst=sorted[sorted.length-1];
 const weakTxt=r.weak.map(k=>`<li style="margin-bottom:6px"><b>${SKILLS[k].n}</b> (${r.scores[k]}/100): ${SKILLS[k].adv}</li>`).join('');
 const strengths=sorted.filter(x=>x[1]>=75).map(x=>x[0]);
 $('resArea').innerHTML=`
 <div class="card" style="border-color:rgba(124,92,255,.4)">
  <h2>🤖 تقرير التحليل الذكي</h2>
  <div class="g2" style="margin-top:16px;align-items:center">
   <div class="ringwrap">
    <svg class="ring" viewBox="0 0 120 120"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00d4ff"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs>
     <circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" cx="60" cy="60" r="52" style="stroke-dasharray:${C};stroke-dashoffset:${C*(1-r.overall/100)}"/></svg>
    <b>${r.overall}</b>
   </div>
   <div>
    <p>تقييمك العام: <b style="color:${lv[1]};font-size:18px">${r.overall}/100 — ${lv[0]}</b></p>
    <p class="mut" style="margin-top:8px">أقوى مهاراتك: <b style="color:var(--txt)">${SKILLS[best[0]].n} (${best[1]})</b></p>
    ${strengths.length?`<p class="mut">مهارات فوق 75: ${strengths.map(k=>SKILLS[k].n).join('، ')}</p>`:''}
    <p class="mut" style="margin-top:6px">هذا تقييم ذاتي — للحصول على درجات من أدائك الفعلي استخدم تقييم AI بالأسفل.</p>
   </div>
  </div>
  <div style="margin:20px 0 10px">${Object.entries(r.scores).map(([k,v])=>{
   const l=lvl(v);return `<div class="skrow"><span class="lbl">${SKILLS[k].n}</span><div class="bar"><i style="width:${v}%"></i></div><span class="pct" style="color:${l[1]}">${v}</span></div>`}).join('')}</div>
  <div class="card" style="background:rgba(124,92,255,.1);border-color:rgba(124,92,255,.35);margin-bottom:16px">
   <h3 style="margin-bottom:8px">💡 نصائح الذكاء الاصطناعي لك</h3>
   <ul class="steps">${weakTxt}</ul>
  </div>
  <div class="ctl">
   <button class="btn" onclick="goWeakEx()">تمارين نقاط ضعفي 🎯</button>
   <button class="btn" onclick="go('aieval')">تقييم AI الحقيقي 🧠</button>
   <button class="btn ghost" onclick="go('plan')">ابنِ خطتي التدريبية</button>
  </div>
 </div>`;
 updateHome();
}
function firstWeak(){
 if(S.ai&&Object.keys(S.ai.scores).length)return Object.entries(S.ai.scores).sort((a,b)=>a[1]-b[1])[0][0];
 if(S.res)return S.res.weak[0];
 return 'conf';
}
function goWeakEx(){go('mytrain')}

/* ===== التمارين ===== */
let curF='all';
function renderChips(){
 $('chips').innerHTML=`<button class="chip ${curF==='all'?'act':''}" onclick="setF('all')">الكل</button>`+
  Object.entries(SKILLS).map(([k,v])=>`<button class="chip ${curF===k?'act':''}" onclick="setF('${k}')">${v.n}</button>`).join('');
}
function setF(k){curF=k;renderEx()}
function hasResult(){
 return !!(S && (S.ai || S.res));
}
function getWeakSkills(){
 const weak=[];
 if(S && S.ai && Array.isArray(S.ai.weak))weak.push(...S.ai.weak);
 if(S && S.res && Array.isArray(S.res.weak))weak.push(...S.res.weak);
 return [...new Set(weak)];
}
function syncExerLockUI(){
 const gate=$('exerGate'),cont=$('exerContent');
 if(gate)gate.style.display='none';
 if(cont)cont.style.display='block';
 const navBtn=document.querySelector('.nv[data-view="exer"]');
 if(navBtn){
  navBtn.textContent=hasResult()?'التمارين':'🔒 التمارين';
  navBtn.classList.remove('locked-tab');
  navBtn.setAttribute('aria-disabled','false');
  navBtn.title='التمارين';
 }
 return false;
}

/* ===== مولّد تمارين غير محدود + إضافة تمرين مخصص + ترشيح حسب النتيجة ===== */
const GEN_TEMPLATES={
 conf:[
  {t:'تحدي الثبات أمام الجمهور',d:4,dsc:'تمرين متجدد لبناء الطمأنينة والسيطرة قبل وبعد الحديث.',st:['خذ 3 أنفاس عميقة بهدوء','ابدأ جملتك بنبرة واثقة واضحة','تجنّب التسرع في أول 15 ثانية','راجع شعورك بعد الانتهاء','سجّل ملاحظة واحدة للتحسين']},
  {t:'مواجهة الأسئلة المفاجئة',d:5,dsc:'درّب نفسك على استقبال أي سؤال بهدوء وثبات.',st:['اطلب من صديق أو تخيّل سؤالًا مفاجئًا','توقف ثانيتين قبل الإجابة','ابدأ بنقطة مباشرة دون ارتباك','اختم بوضوح وهدوء','كرّر مع 3 أسئلة مختلفة']},
  {t:'التحدث بثقة في موقف جديد',d:4,dsc:'كسر حاجز الرهبة في سياقات حديث متغيرة.',st:['اختر موقفًا لم تتدرب عليه من قبل','حدّد هدفك في جملة واحدة','تحدث لمدة دقيقتين دون توقف دفاعي','لاحظ نقاط القوة في أدائك','أعد المحاولة بثقة أعلى']}
 ],
 body:[
  {t:'تناسق الوقفة مع الفكرة',d:5,dsc:'اربط ثبات قدميك ووضعية كتفيك برسالتك الأساسية.',st:['قف بوضعية متزنة ومريحة','تحرّك خطوة هادئة عند الانتقال لفكرة جديدة','تجنّب الأرجحة العشوائية أو تشبيك الذراعين','راقب مظهرك عبر الكاميرا أو المرآة','أعد المقطع بتركيز أكبر على الاتزان']},
  {t:'الإيماءات التوضيحية المحددة',d:4,dsc:'استخدم حركة اليد لتوضيح الأرقام والمقارنات والاتجاهات.',st:['اختر فكرة تتضمن مقارنة أو خطوات','استخدم حركة يد واضحة لكل عنصر','أعد اليد لوضع الراحة بعد الإيماءة','تجنّب تكرار نفس الحركة آليًا','قيّم وضوح الرسالة البصرية']},
  {t:'الحضور الجسدي الهادئ',d:5,dsc:'تقليل التوتر الجسدي الظاهر أثناء الشرح.',st:['أرخِ الكتفين والفك قبل البدء','تحدث بمعدل هادئ يوافق حركتك','اجعل حركتك داعمة لا مشتتة','سجّل دقيقة واحدة ولاحظ الفارق','كرّر المحاولة بتركيز أعلى']}
 ],
 voice:[
  {t:'تدرّج النبرة بين التأكيد والهدوء',d:5,dsc:'تنويع طبقة الصوت وشدته لإبقاء المستمع منتبهًا.',st:['اختر فقرة من 4 جمل','اقرأ الجملة الأولى بنبرة هادئة','ارفع نبرة التأكيد في الجملة الأهم','اخفض النبرة تدريجيًا في الختام','استمع للتسجيل وقارن التنوع']},
  {t:'التحكم في السرعة والوضوح',d:4,dsc:'ضبط سرعة الإلقاء بحيث تكون كل كلمة مفهومة بوضوح.',st:['تحدث لمدة دقيقتين بموضوع مألوف','راقب تسرّعك عند الحماس','أبطئ قليلًا عند المصطلحات أو الأرقام','خذ وقفة قصيرة بين الجمل','أعد التمرين بإيقاع متزن']},
  {t:'إبراز الكلمات المفتاحية بالصوت',d:4,dsc:'التركيز الصوتي على الكلمات المحورية في كل جملة.',st:['حدّد 3 كلمات مفتاحية في فكرتك','اضغط بنبرة واضحة على كل كلمة مفتاحية','حافظ على وضوح مخارج الحروف','تجنّب خفض الصوت في نهاية الجملة','كرّر التمرين على فقرة جديدة']}
 ],
 eye:[
  {t:'التنقل البصري الهادئ بين الحضور',d:4,dsc:'بناء اتصال بصري طبيعي دون تشتت أو تجنب.',st:['قسّم مجال نظرك إلى 4 نقاط واضحة','ثبّت نظرك ثانيتين إلى 3 ثوانٍ في كل نقطة','أكمل الفكرة قبل الانتقال للنقطة التالية','تجنّب النظر للأسفل لفترات طويلة','كرّر لمدة دقيقتين بتركيز']},
  {t:'الثبات البصري عند بداية الكلام',d:3,dsc:'تأسيس تواصل بصري قوي منذ الثانية الأولى.',st:['قف واستعد قبل نطق أول كلمة','ثبّت نظرك نحو الجمهور ثانية كاملة','انطق الجملة الافتتاحية وأنت محافظ على النظر','تنفّس بهدوء واستمر في التواصل','كرّر البداية 4 مرات']},
  {t:'الربط البصري أثناء الانتقال بين الأفكار',d:5,dsc:'استخدام النظرة لربط الانتقال بين نقطة وأخرى.',st:['انتقل بنظرك إلى نقطة جديدة مع بداية فكرة جديدة','حافظ على هدوء حركة الرأس','تجنّب النظرات السريعة العشوائية','راجع ثبات نظرك بعد المحاولة','طبّقه على 3 أفكار متتابعة']}
 ],
 org:[
  {t:'بناء مقدمة خاطفة وخاتمة مركّزة',d:5,dsc:'إتقان بداية تجذب الانتباه ونهاية تترك أثرًا واضحًا.',st:['اكتب افتتاحية من جملتين تبرز أهمية الموضوع','اعرض فكرتين أساسيتين باختصار','صغ خاتمة تلخص الرسالة ودعوة واضحة','ألقِ العرض كاملًا في دقيقتين','راجع وضوح البداية والنهاية']},
  {t:'الانتقال السلس بين المحاور',d:5,dsc:'ربط الفقرات بعبارات انتقالية واضحة ومنطقية.',st:['حدّد 3 نقاط لموضوع واحد','اكتب جملة ربط بين النقطة الأولى والثانية','اكتب جملة ربط بين الثانية والثالثة','ألقِ المحاور بالترتيب دون قفز مفاجئ','أعد الإلقاء بسلاسة أكبر']},
  {t:'تلخيص فكرة معقدة في 60 ثانية',d:4,dsc:'تبسيط فكرة غنية وإيصالها بوضوح واختصار.',st:['اختر مفهومًا أو تجربة تعرفها جيدًا','استبعد التفاصيل الجانبية غير الضرورية','ركّز على الفكرة الجوهرية ومثال واحد','ألقِ الملخص خلال 60 ثانية','قيّم وضوح الفكرة واختصارها']}
 ]
};

const cleanTxt=v=>String(v||'').replace(/[<>"'`&\\]/g,'');
function cleanDrill(e){
 if(!e||!/^[\w-]+$/.test(e.id)||!SKILLS[e.sk])return null;
 return {id:e.id,sk:e.sk,t:cleanTxt(e.t),d:Math.max(1,Math.min(30,+e.d||4)),dsc:cleanTxt(e.dsc),st:(Array.isArray(e.st)?e.st:[]).map(cleanTxt),custom:true};
}
function getCustomDrills(){
 try{
  const raw=stGet((UKEY||'spk_guest')+'_custom_exs');
  const arr=raw?JSON.parse(raw):[];
  return Array.isArray(arr)?arr.map(cleanDrill).filter(Boolean):[];
 }catch(e){return []}
}
function saveCustomDrills(arr){
 try{stSet((UKEY||'spk_guest')+'_custom_exs',JSON.stringify(arr))}catch(e){}
}
const MORE_DRILLS={"conf": [{"t": "قصة نجاح شخصية", "d": 4, "dsc": "احكِ موقفًا نجحت فيه لتستدعي إحساس الثقة.", "st": ["اختر موقفًا تفتخر به", "احكِ ما كان صعبًا", "صف ما فعلته أنت", "اختم بما تعلمته"]}, {"t": "تسخين ما قبل الصعود", "d": 3, "dsc": "فرّغ التوتر من جسمك قبل الكلام.", "st": ["ارفع كتفيك 5 ثوانٍ ثم أرخِهما", "افتح فمك وحرّك فكك", "انفض يديك 10 ثوانٍ", "قل جملتك الأولى بصوت مسموع"]}, {"t": "الخطأ المقصود", "d": 5, "dsc": "تعلّم تكمل بعد الغلط بدون ارتباك.", "st": ["ابدأ الحديث في موضوع سهل", "توقف فجأة كأنك نسيت", "خذ نفسًا وقل: خلوني أرجع للنقطة", "أكمل بدون اعتذار", "كرّر 3 مرات"]}, {"t": "افتتاحية محفوظة", "d": 4, "dsc": "أول 20 ثانية مضمونة تقلل الرهبة.", "st": ["اكتب جملتين للبداية", "كرّرهما حتى تحفظهما", "قلهما واقفًا", "قلهما ثم أكمل ارتجالًا"]}], "body": [{"t": "خريطة المسرح", "d": 5, "dsc": "لكل فكرة مكان تقف فيه.", "st": ["حدّد 3 أماكن على الأرض", "قل كل فكرة من مكان", "تحرك بين الأفكار فقط", "اثبت أثناء الجملة"]}, {"t": "اليدان في منطقة الراحة", "d": 3, "dsc": "اعرف أين تضع يديك.", "st": ["قف ويداك عند مستوى الخصر", "تكلم دقيقة وارجع لنفس الوضع بعد كل إيماءة", "تجنّب الجيوب وتشبيك الذراعين"]}, {"t": "تعبيرات الوجه", "d": 4, "dsc": "طابق وجهك مع معنى كلامك.", "st": ["اختر جملة واحدة", "قلها بحماس ثم بجدية ثم بدهشة", "صوّر نفسك", "اختر أنسب تعبير"]}, {"t": "حركة بدون صوت", "d": 4, "dsc": "اختبر هل جسدك يوصل المعنى.", "st": ["اختر قصة قصيرة", "مثّلها بالإيماءات فقط", "صوّر المحاولة", "أعدها بالكلام مع أهم 3 حركات"]}], "voice": [{"t": "إحماء المخارج", "d": 3, "dsc": "وضوح الحروف قبل الإلقاء.", "st": ["دندن دقيقة بشفاه مغلقة", "كرّر: با تا ثا بسرعة متزايدة", "اقرأ جملة بفم مفتوح ومبالغة", "أعدها طبيعية"]}, {"t": "صوت لآخر القاعة", "d": 4, "dsc": "ارفع صوتك من النفَس لا من الحنجرة.", "st": ["ضع يدك على بطنك", "شهيق ينفخ البطن", "عدّ حتى 10 بنفَس واحد", "قل جملة لشخص في آخر الغرفة"]}, {"t": "جملة بخمس نبرات", "d": 4, "dsc": "غيّر المعنى بتغيير الضغط.", "st": ["اختر جملة من 5 كلمات", "اضغط كل مرة على كلمة مختلفة", "سجّل المحاولات", "لاحظ تغير المعنى"]}, {"t": "نشرة الأخبار", "d": 5, "dsc": "إيقاع ثابت ونهايات واضحة.", "st": ["اختر خبرًا قصيرًا", "اقرأه بهدوء كمذيع", "أكمل آخر كلمة في كل جملة بوضوح", "سجّل واسمع"]}], "eye": [{"t": "العدسة صديقك", "d": 3, "dsc": "التعود على النظر للكاميرا.", "st": ["ضع الهاتف في مستوى عينيك", "انظر للعدسة لا للشاشة", "عرّف بنفسك دقيقة", "راجع كم مرة هربت عيناك"]}, {"t": "نظرة لكل جملة", "d": 4, "dsc": "اربط كل جملة بشخص.", "st": ["ضع 3 أشياء تمثل أشخاصًا", "قل جملة كاملة لكل واحد", "لا تنتقل قبل النقطة", "استمر دقيقتين"]}, {"t": "الورقة السريعة", "d": 4, "dsc": "الرجوع للملاحظات بدون فقدان الجمهور.", "st": ["اكتب 3 كلمات مفتاحية", "انظر للورقة في صمت", "ارفع عينيك ثم تكلم", "كرّر مع كل نقطة"]}, {"t": "حوار مع مستمع", "d": 5, "dsc": "تواصل طبيعي مع شخص حقيقي.", "st": ["اطلب من شخص يسمعك", "انظر إليه 3 إلى 5 ثوانٍ ثم استرح", "اسأله هل بدا طبيعيًا", "عدّل وأعد"]}], "org": [{"t": "قاعدة الثلاثة", "d": 4, "dsc": "كل موضوع في ثلاث نقاط.", "st": ["اختر موضوعًا", "استخرج 3 نقاط فقط", "أعلنها في البداية", "اشرحها بالترتيب", "لخصها"]}, {"t": "مشكلة وحل", "d": 5, "dsc": "قالب إقناع بسيط.", "st": ["صف مشكلة تعرفها", "وضّح أثرها", "اقترح حلًا", "اطلب خطوة محددة من المستمع"]}, {"t": "ماضٍ وحاضر ومستقبل", "d": 5, "dsc": "رتّب فكرتك زمنيًا.", "st": ["كيف كان الوضع", "كيف هو الآن", "إلى أين يتجه", "جملة ختام"]}, {"t": "الخطاب المضغوط", "d": 6, "dsc": "اعرف رسالتك الأساسية.", "st": ["قل خطابًا في دقيقتين", "أعده في دقيقة", "أعده في 30 ثانية", "اكتب الجملة التي بقيت في كل مرة"]}]};
function buildGeneratedDrills(){
 return Object.keys(SKILLS).flatMap(sk=>[
  ...GEN_TEMPLATES[sk].map((e,i)=>({...e,id:`gen_${sk}_${i+1}`,sk,generated:true})),
  ...MORE_DRILLS[sk].map((e,i)=>({...e,id:`more_${sk}_${i+1}`,sk,generated:true}))
 ]);
}
const CHALLENGES=['بدون أي كلمة حشو','في 60 ثانية فقط','أمام الكاميرا','وأنت واقف','بوقفة بعد كل فكرة','كأنك تشرح لطفل','بمثال من حياتك','بافتتاحية على شكل سؤال','أمام شخص يقاطعك','بخاتمة من جملة واحدة'];
/* التمرين رقم n ثابت دائمًا: قالب + موضوع + تحدٍّ */
function infDrill(sk,n){
 const bases=[...GEN_TEMPLATES[sk],...MORE_DRILLS[sk]],B=bases.length,r=n%B,q=Math.floor(n/B),m=Math.floor(q/16),t=q%16;
 const base=bases[r],topic=TOPICS[(t+r)%TOPICS.length],ch=CHALLENGES[(17*m+t+r)%10],round=Math.floor(m/10);
 return {...base,id:`inf_${sk}_${n}`,sk,generated:true,
  t:`${base.t}: ${topic} (${ch})${round?' · جولة '+(round+1):''}`,
  st:[`الموضوع: ${topic}`,...base.st,`التحدي الإضافي: نفّذه ${ch}`]};
}
function infCount(){
 let n=(window._exLimit||6)+12;
 for(const id in (S&&S.done)||{}){const m=id.match(/^inf_[a-z]+_(\d{1,4})$/);if(m)n=Math.max(n,+m[1]+1)}
 return n;
}
let _drillsCache=null,_drillsCustomLen='';
function getAllDrills(){
 const cust=getCustomDrills();
 const N=infCount(),key=cust.length+'|'+N;
 if(_drillsCache && _drillsCustomLen===key)return _drillsCache;
 _drillsCustomLen=key;
 _drillsCache=[...EXS, ...cust, ...buildGeneratedDrills()];
 for(let n=0;n<N;n++)for(const sk in SKILLS)_drillsCache.push(infDrill(sk,n));
 return _drillsCache;
}
function addCustomDrill(){
 const tEl=$('newExTitle'),skEl=$('newExSkill'),dEl=$('newExDur'),dscEl=$('newExDesc'),stEl=$('newExSteps');
 if(!tEl||!skEl)return;
 const title=tEl.value.trim();
 if(title.length<3){toast('اكتب عنوان التمرين أولًا','bad');return}
 const sk=SKILLS[skEl.value]?skEl.value:'conf';
 const dur=Math.max(1,Math.min(30,+((dEl&&dEl.value)||4)));
 const dsc=((dscEl&&dscEl.value)||'تمرين مخصص أضفته لتطوير هذه المهارة.').trim();
 const rawSteps=((stEl&&stEl.value)||'استعد وركّز على الهدف|نفّذ التمرين بوضوح وهدوء|راجع أداءك وسجّل ملاحظاتك').split('|').map(s=>s.trim()).filter(Boolean);
 const custom=getCustomDrills();
 custom.unshift({
  id:'cus_'+Date.now().toString(36),
  sk,
  t:title,
  d:dur,
  dsc,
  st:rawSteps.length?rawSteps:['نفّذ التمرين بوضوح','راجع أداءك'],
  custom:true
 });
 saveCustomDrills(custom);_drillsCache=null;
 tEl.value='';if(dscEl)dscEl.value='';if(stEl)stEl.value='';
 renderEx();
 if(typeof renderMy==='function')renderMy();
 toast('تمت إضافة التمرين الجديد إلى بنك التمارين ✓');
}

function renderEx(){
 syncExerLockUI();
 renderChips();
 const allDrills=getAllDrills();
 const weak=getWeakSkills();
 const recIds=new Set();
 weak.forEach(sk=>{
  allDrills.filter(e=>e.sk===sk).slice(0,3).forEach(e=>recIds.add(e.id));
 });
 const rawList=allDrills.filter(e=>curF==='all'||e.sk===curF);
 const qEl=$('exSearch');
 const q=(qEl&&qEl.value?qEl.value.trim().toLowerCase():'');
 const filtered=!q?rawList:rawList.filter(e=>(e.t||'').toLowerCase().includes(q)||(e.dsc||'').toLowerCase().includes(q)||((SKILLS[e.sk]&&SKILLS[e.sk].n)||'').toLowerCase().includes(q));
 const recKey=[...recIds].join(',');
 const cacheKey=curF+'|'+q+'|'+recKey+'|'+allDrills.length;
 if(!window._exSortedCache || window._exSortedCache.key!==cacheKey){
  window._exSortedCache={
   key:cacheKey,
   list:[...filtered].sort((a,b)=>(recIds.has(b.id)?1:0)-(recIds.has(a.id)?1:0))
  };
 }
 const list=window._exSortedCache.list;
 const limit=window._exLimit||6;
 const visible=list.slice(0,limit);
 const remaining=list.length-visible.length;
  if($('exCountLbl'))$('exCountLbl').textContent='معروض '+visible.length+' تمرين · والمزيد بلا حدود';
 $('exGrid').innerHTML=visible.map(e=>{
  const dn=S.done[e.id]||0;
  const evs=S.exEvals[e.id]||[];
  const lastEv=evs.length?evs[evs.length-1].sc:null;
  const evAvg=evs.length?Math.round(avg(evs.map(x=>x.sc))):null;
  const isRec=recIds.has(e.id);
  return `<div class="card excard" style="${isRec?'border-color:rgba(0,212,255,.45)':''}"><div class="row"><span class="tag">${SKILLS[e.sk].s}</span><span class="tag ok">${e.d} دقائق</span>${isRec?'<span class="tag pri">مرشّح لك ★</span>':''}</div>
  <h3 style="margin-top:10px">${e.t}</h3><p class="mut">${e.dsc}</p>
  <div class="row" style="margin-top:auto;padding-top:12px"><button class="btn sm" onclick="openEx('${e.id}')">ابدأ التمرين ▶</button>${e.custom?`<button type="button" class="btn sm ghost" onclick="deleteCustomDrill('${e.id}')">حذف</button>`:''}${dn?`<span class="tag ok">أكملته ${dn}× ✓</span>`:''}${lastEv!=null?`<span class="tag pri">آخر تقييم ${lastEv}/100${evs.length>1?` · متوسط ${evAvg}`:''}</span>`:''}</div></div>`}).join('')
  +(remaining>0?`<div style="grid-column:1/-1;text-align:center;margin-top:8px"><button class="btn ghost sm" type="button" onclick="window._exLimit=(window._exLimit||6)+12;renderEx()">عرض تمارين جديدة ➕</button></div>`:'');
}
/* مؤقّت التمرين */
let tI=null,tLeft=0,curEx=null,exOpened=0;
function openEx(id){
 curEx=(typeof getAllDrills==='function'?getAllDrills():EXS).find(e=>e.id===id)||EXS.find(e=>e.id===id);
 clearInterval(tI);tI=null;tLeft=curEx.d*60;exOpened=Date.now();
 $('mTag').textContent=SKILLS[curEx.sk].n;
 $('mTitle').textContent=curEx.t;
 $('mDesc').textContent=curEx.dsc;
 $('mSteps').innerHTML=curEx.st.map(s=>`<li>${s}</li>`).join('');
 $('tTime').textContent=fmt(tLeft);
 $('tBtn').textContent='ابدأ المؤقت';
 $('modal').classList.add('on');
}
function tStart(){
 if(tI){clearInterval(tI);tI=null;$('tBtn').textContent='استئناف'}
 else{tI=setInterval(()=>{tLeft--;$('tTime').textContent=fmt(Math.max(0,tLeft));if(tLeft<=0){clearInterval(tI);tI=null;completeEx()}},1000);$('tBtn').textContent='إيقاف مؤقت'}
}
function completeEx(){
 clearInterval(tI);tI=null;
 if(curEx){
  S.done[curEx.id]=(S.done[curEx.id]||0)+1;
  const ses={d:Date.now(),min:Math.round(Math.min(curEx.d,(Date.now()-exOpened)/60000)*10)/10,f:0,src:'تمرين: '+curEx.t};
  S.ses.push(ses);save();updateHome();
  const t={id:curEx.id,sk:curEx.sk,title:curEx.t,sub:SKILLS[curEx.sk].n+' · '+curEx.d+' دقائق',ses};
  curEx=null;
  $('modal').classList.remove('on');
  openEval(t);
 }else $('modal').classList.remove('on');
}
function closeModal(){clearInterval(tI);tI=null;$('modal').classList.remove('on')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeEval()}});

/* ===== تقييم ما بعد التمرين ===== */
const EVDIMS=[
 {k:'conf',n:'الثقة والهدوء'},
 {k:'voice',n:'وضوح الصوت والنبرة'},
 {k:'body',n:'لغة الجسد والحركة'},
 {k:'org',n:'التنظيم والالتزام بالخطوات'}
];
const EVSCALE=['ضعيف','مقبول','جيد','جيد جدًا','ممتاز'];
const EVADV={
 conf:{lo:['التوتر ما زال يعترض أداءك — قبل المحاولة القادمة طبّق تنفّس 4-7-8 وابدأ بجمهور مصغّر (شخص واحد) ثم توسّع تدريجيًا.','e1'],
       md:['ثقتك على الطريق الصحيح — ارفع السقف قليلًا: جمهور أكبر أو مدة أطول في المحاولة القادمة.','e2'],
       hi:'ثقة وهدوء ممتازان — حافظ على روتين ما قبل التقديم الذي يوصلك لهذا المستوى.'},
 voice:{lo:['الصوت يحتاج تدريبًا أكثر — اقرأ بصوت عالٍ 5 دقائق يوميًا وسجّل نفسك لتسمع الفرق بنفسك.','e6'],
        md:['النبرة مقبولة — ركّز على الوقفات: ثانيتان من الصمت بعد كل فكرة ترفع وضوحك فورًا.','e7'],
        hi:'وضوح صوت ونبرة ممتازان — استمر على هذا المعدل.'},
 body:{lo:['جسدك احتاج حركة أكثر — جرّب تمرين المرآة واربط كل فكرة بإيماءة هادفة بدل التململ.','e4'],
       md:['لغة جسد جيدة — اصنع إيماءة واحدة مقصودة لكل فكرة كبرى وستبدو أكثر حضورًا.','e5'],
       hi:'حركة وإيماءات متوازنة — هذا مستوى المحترفين، حافظ عليه.'},
 org:{lo:['التنظيم كان نقطة ضعف هذه الجلسة — ابنِ خطابك دائمًا بهيكل PREP قبل أن تتكلم.','e10'],
      md:['تنظيمك جيد — خطّط 3 نقاط رئيسية مكتوبة قبل كل محاولة لترفع الالتزام بها.','e11'],
      hi:'التزام ممتاز بالخطوات والتنظيم — جاهز لتمارين أصعب.'}
};
const NOTEKW=[
 {re:/توتر|رهب|خوف|قلق|ارتباك/,k:'conf'},
 {re:/صوت|نبر|جُلي|جلّي|سرعة/,k:'voice'},
 {re:/يد|حرك|وقفة|وقفت|جسد|تململ|مرآة|مرايا/,k:'body'},
 {re:/نسيت|ترتيب|تنظيم|هيكل|فوض|خربط|ختلط/,k:'org'}
];
let evT=null,evSel={},evSesRef=null;
/* تقييم التمرين من محرك التحليل، وليس من المتدرب */
let pending=null;
function openInstantExEval(t){
 evT=t;evSel={};evSesRef=t.ses||null;
 $('evTitle').textContent=t.title;
 $('evSub').textContent=(t.sub||'تقييم فوري للتمرين')+' — قيّم أداءك الآن لتحصل على النتيجة والشهادة فورًا';
 $('evRows').innerHTML=EVDIMS.map(d=>`
  <div class="q" style="margin-bottom:10px">
   <p>${d.n}</p>
   <div class="opts">${EVSCALE.map((lbl,idx)=>`<button type="button" class="opt" data-k="${d.k}" data-v="${idx+1}" onclick="evSet(this)">${lbl} (${idx+1})</button>`).join('')}</div>
  </div>`).join('');
 $('evNote').value='';
 $('evForm').style.display='block';
 $('evResult').style.display='none';
 $('evalModal').classList.add('on');
}
function openEval(t){
 openInstantExEval(t);
}
document.addEventListener('sd:aiDone',({detail})=>{
 const t=pending,m=S.ai&&S.ai.metrics;
 if(!t||detail.silent||!m||(!m.spoke&&m.src!=='تحليل نص مُدخل'))return;
 pending=null;
 const sc=S.ai.overall;
 (S.exEvals[t.id]||(S.exEvals[t.id]=[])).push({sc,when:Date.now()});
 if(t.ses){
  t.ses.ev=sc;
  const idx=S.ses.indexOf(t.ses);
  if(idx>-1)S.ses.splice(idx,1);
 } /* لا تُحسب الدقائق مرتين */
 save();updateHome();renderEx();
 emit('evalSaved',{id:t.id,title:t.title,sc});
});
function evSet(el){
 const k=el.dataset.k;
 el.parentElement.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));
 el.classList.add('sel');evSel[k]=+el.dataset.v;
}
function closeEval(){$('evalModal').classList.remove('on');evT=null;evSesRef=null}
function evRecGo(id){closeEval();openEx(id)}
function saveEval(){
 if(!evT)return;
 const miss=EVDIMS.filter(d=>!evSel[d.k]);
 if(miss.length){toast('قيّم كل المحاور الأربعة أولًا','bad');return}
 const sc=Math.round(EVDIMS.reduce((a,d)=>a+evSel[d.k],0)/4*20);
 const note=$('evNote').value.trim();
 const arr=S.exEvals[evT.id]||(S.exEvals[evT.id]=[]);
 const prev=arr.length?arr[arr.length-1].sc:null;
 arr.push({r:{...evSel},note,sc,when:Date.now()});
 if(evSesRef)evSesRef.ev=sc;
 /* تحليل ذكي للإجابات */
 const fb=[];
 if(prev!=null){
  if(sc>prev)fb.push({t:`🎉 تحسّن ملحوظ: ارتفع تقييمك في هذا التمرين من ${prev} إلى ${sc}/100. الاستمرار هو سر التطور.`});
  else if(sc<prev)fb.push({t:`تقييمك ${sc} هذه المرة مقابل ${prev} سابقًا — تذبذب طبيعي في التدريب؛ ركّز على المحور الأضعف في محاولتك القادمة.`});
  else fb.push({t:`ثبات على ${sc}/100 كما في آخر محاولة — جرّب رفع مستوى التحدي (مدة أطول أو جمهور أكبر).`});
 }
 EVDIMS.forEach(d=>{
  const v=evSel[d.k],a=EVADV[d.k];
  if(v<=2)fb.push({t:a.lo[0],ex:a.lo[1]});
  else if(v===3)fb.push({t:a.md[0],ex:a.md[1]});
  else fb.push({t:a.hi});
 });
 if(note){
  NOTEKW.forEach(w=>{
   if(w.re.test(note)){
    const a=EVADV[w.k];
    fb.push({t:`📝 ملاحظتك ذكرت نقطة في «${EVDIMS.find(d=>d.k===w.k).n}» — ${a.md[0]}`,ex:a.md[1]});
   }
  });
 }
 const recEx=(fb.find(f=>f.ex)||{}).ex||null;
 const cnt=arr.length,mn=Math.round(avg(arr.map(x=>x.sc)));
 const C=2*Math.PI*52,lv=lvl(sc);
 $('evResult').innerHTML=`
  <div style="text-align:center">
   <div class="ringwrap">
    <svg class="ring" viewBox="0 0 120 120"><defs><linearGradient id="rg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00d4ff"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs>
     <circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" cx="60" cy="60" r="52" style="stroke:url(#rg3);stroke-dasharray:${C};stroke-dashoffset:${C*(1-sc/100)}"/></svg>
    <b>${sc}</b>
   </div>
   <p style="margin-top:10px">تقييم هذه المحاولة: <b style="color:${lv[1]};font-size:17px">${sc}/100 — ${lv[0]}</b></p>
   <p class="mut">${cnt>1?`محاولاتك على هذا التمرين: ${cnt} · متوسطك ${mn}/100`:'أول تقييم لك على هذا التمرين — التكرار سيكشف تطورك'}</p>
  </div>
  <div class="card" style="background:rgba(0,212,255,.07);border-color:rgba(0,212,255,.35);margin-top:14px">
   <h3 style="margin-bottom:8px">🧠 ملاحظات المحرك على أدائك</h3>
   <ul class="steps">${fb.map(f=>`<li style="margin-bottom:10px">${f.t}${f.ex?` <button class="btn sm" style="margin-inline-start:6px" onclick="evRecGo('${f.ex}')">تمرين مقترح ▶</button>`:''}</li>`).join('')}</ul>
  </div>
  <div class="ctl" style="margin-top:14px">
   ${sc>=60?`<button class="btn" onclick="if(window.openExCert)window.openExCert('${esc(evT.title)}')">عرض وتحميل الشهادة 🏆</button>`:''}
   ${recEx?`<button class="btn" onclick="evRecGo('${recEx}')">ابدأ التمرين الموصى به 🎯</button>`:''}
   <button class="btn ghost" onclick="closeEval()">تم — إغلاق</button>
  </div>`;
 $('evForm').style.display='none';
 $('evResult').style.display='block';
 save();renderEx();updateHome();renderTrack();
 setTimeout(()=>emit('evalSaved',{id:evT.id,title:evT.title,sc}),350);
 window._nextDoneToast=(ev)=>toast((ev.detail&&ev.detail.msg)||'تم إتمام المهمة وسُجّلت في متابعتك 🎯');
}

/* ===== تحدي المرتجل ===== */
let impI=null,impLeft=0,impPhase=0;
function impNew(){
 const t=TOPICS[Math.floor(Math.random()*TOPICS.length)];
 $('impTopic').textContent='💡 '+t;
 $('impGo').disabled=false;$('impGo').textContent='ابدأ التحضير (15ث)';
 clearInterval(impI);impI=null;$('impTime').textContent='—';impPhase=0;
}
function impStart(){
 if(impPhase===0){
  impPhase=1;impLeft=15;$('impGo').textContent='إيقاف';$('impTime').className='';
  impI=setInterval(()=>{impLeft--;
   if(impPhase===1){$('impTime').textContent='استعد خطتك… '+impLeft+'ث';
    if(impLeft<=0){impPhase=2;impLeft=60;$('impTopic').textContent='🎤 تحدث الآن!';}}
   else{$('impTime').textContent='تحدث! '+impLeft+'ث';
    if(impLeft<=0){clearInterval(impI);impI=null;impPhase=0;
     $('impTime').textContent='انتهى التحدي! 👏';
     const ses={d:Date.now(),min:2,f:0,src:'تحدّي المرتجل 60ث'};
     S.ses.push(ses);save();updateHome();
     toast('رائع! أكملت التحدي — قيّم أداءك الآن 🎯');
     $('impGo').disabled=true;$('impGo').textContent='موضوع جديد أولًا';
     openEval({id:'imp',title:'تحدّي المرتجل 60 ثانية',sub:'ارتجال فوري · دقيقة كاملة',ses});
    }}
  },1000);
 }else{clearInterval(impI);impI=null;impPhase=0;$('impGo').textContent='استئناف التحضير';$('impTime').textContent='—';$('impTopic').textContent='💡 أعد الضغط للبدء من جديد';$('impGo').textContent='ابدأ التحضير (15ث)'}
}

/* ===== استوديو الكاميرا + تقييم الصوت المتكامل ===== */
let gz=[],stream=null,anaI=null,sesI=null,sesT0=0,fill=0,mots=[],lastMv=0,prev=null,rec=null,chunks=[],recURL='',
    camRecog=null,camTranscript='',camAudioActive=false,camVoiceLevels=[];

function startCamVoiceCapture(st){
 camTranscript='';
 camVoiceLevels=[];
 camAudioActive=false;
 const hasAudioTrack = !!(st && st.getAudioTracks && st.getAudioTracks().length);
 if(hasAudioTrack && typeof VoiceMeter!=='undefined' && VoiceMeter.start){
  try{VoiceMeter.start(st);camAudioActive=true;}catch(e){camAudioActive=false;}
 }
 if(SR && (hasAudioTrack||MIC_FOR_SR)){
  try{
   camRecog=new SR();
   camRecog.lang=($('aiLang')&&$('aiLang').value)||'ar-SA';
   camRecog.continuous=true;
   camRecog.interimResults=true;
   camRecog.onresult=ev=>{
    let fin='';
    for(let i=0;i<ev.results.length;i++){
     const r=ev.results[i];
     if(r.isFinal){
      const ch=r[0].transcript||'';
      camTranscript+=ch+' ';
      fill+=countFill(normA(ch));
      if($('fCnt'))$('fCnt').textContent=fill;
     }else{
      fin+=r[0].transcript||'';
     }
    }
    const box=$('camVoiceLive');
    if(box)box.textContent=(camTranscript+fin).trim()||'جاري الاستماع لصوتك...';
   };
   camRecog.onend=()=>{if(sesI){try{camRecog.start()}catch(e){}}};
   camRecog.onerror=e=>{if(srError(e.error)&&camRecog){camRecog.onend=null;if($('camVoiceLive'))$('camVoiceLive').textContent=srError(e.error)}};
   camRecog.start();
  }catch(e){camRecog=null;}
 }
}

function stopCamVoiceCapture(){
 camAudioActive=false;
 try{if(camRecog){camRecog.onend=null;camRecog.stop();}}catch(e){}
 camRecog=null;
 if(typeof VoiceMeter!=='undefined' && VoiceMeter.stop){
  try{return VoiceMeter.stop();}catch(e){return null;}
 }
 return null;
}

async function camToggle(){
 if(stream){camOff();return}
 CamScore.load();
 try{
  try{
   stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640}},audio:MIC_FOR_SR?false:{echoCancellation:true,noiseSuppression:true}});
  }catch(audErr){
   stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640}},audio:false});
   toast('الكاميرا تعمل بدون ميكروفون — اسمح بالميكروفون لتقييم الصوت أيضًا','bad');
  }
  const v=$('cam');v.srcObject=stream;await v.play();
  $('camOn').textContent='إيقاف الكاميرا';$('sesBtn').disabled=false;
  prev=null;lastMv=0;anaI=setInterval(ana,400);
  const hasAud=!!(stream.getAudioTracks&&stream.getAudioTracks().length);
  toast(hasAud?'الكاميرا والميكروفون جاهزان للتقييم 🎥🎙':'الكاميرا تعمل الآن 🎥');
 }catch(e){toast('تعذّر تشغيل الكاميرا — تأكد من منح الإذن للمتصفح','bad')}
}
function camOff(){
 clearInterval(anaI);anaI=null;
 if(sesI)endSes();
 stopCamVoiceCapture();
 if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
 $('cam').srcObject=null;$('camOn').textContent='تشغيل الكاميرا';$('sesBtn').disabled=true;
 setM(0,'—');
 if($('camVolLbl'))$('camVolLbl').textContent='—';
 if($('camVolBar'))$('camVolBar').style.width='0%';
}
function ana(){
 const v=$('cam');if(!v.videoWidth)return;
 const c=$('aac'),x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(v,0,0,80,60);
 const d=x.getImageData(0,0,80,60).data,n=80*60;
 if(prev){
  let s=0;
  for(let i=0;i<d.length;i+=4){
   const g=(d[i]+d[i+1]+d[i+2])/3,p=(prev[i]+prev[i+1]+prev[i+2])/3;
   s+=Math.abs(g-p);
  }
  const pct=s/(n*2.55);
  lastMv=lastMv*0.7+pct*0.3;
  mots.push(lastMv);
  setM(lastMv);
 }
 prev=new Uint8ClampedArray(d);
 if(sesI){const g=CamScore.look(v);if(g!==null)gz.push(g)}
}
function setM(v,label){
 $('mk').style.left=Math.min(96,Math.max(0,v*6))+'%';
 if(label!==undefined){$('mvLbl').textContent=label;return}
 let t,c;
 if(v<1.5){t='ثابت جدًا — أضف إيماءات وحركة بسيطة';c='var(--bad)'}
 else if(v<=9){t='حركة متوازنة 👌';c='var(--ok)'}
 else{t='حركة زائدة — تمالك نفسك قليلًا';c='var(--warn)'}
 $('mvLbl').textContent=t;$('mvLbl').style.color=c;
}
function addFill(){if(!sesI)return;fill++;$('fCnt').textContent=fill}
function sesToggle(){sesI?endSes():startSes()}
function startSes(){
 sesT0=Date.now();fill=0;mots=[];gz=[];$('fCnt').textContent='0';
 $('sumOut').style.display='none';
 $('fAdd').disabled=false;
 $('sesBtn').textContent='إنهاء الجلسة';
 if($('camVoiceBox'))$('camVoiceBox').style.display='block';
 if($('camVoiceLive'))$('camVoiceLive').textContent='جاري الاستماع لصوتك...';
 startCamVoiceCapture(stream);
 sesI=setInterval(()=>{
  const s=Math.floor((Date.now()-sesT0)/1000);
  $('sesTime').textContent=fmt(s);
  if(camAudioActive){
   try{
    let pct=0;
    const gain=(window.SadakExtras&&window.SadakExtras.micGain)||1;
    if(typeof VoiceMeter!=='undefined' && VoiceMeter._analyser){
     const buf=new Uint8Array(VoiceMeter._analyser.frequencyBinCount);
     VoiceMeter._analyser.getByteFrequencyData(buf);
     const avgV=buf.reduce((a,b)=>a+b,0)/(buf.length||1);
     pct=Math.min(100,Math.round(avgV*1.65*gain));
    }else if(typeof VoiceMeter!=='undefined' && typeof VoiceMeter.level==='function'){
     pct=Math.min(100,Math.max(0,Math.round(VoiceMeter.level()*100*gain)));
    }
    camVoiceLevels.push(pct);
    if($('camVolBar'))$('camVolBar').style.width=pct+'%';
    if($('camVolLbl')){
     if(pct<12){$('camVolLbl').textContent='صوت خافت أو صمت ('+pct+'%)';$('camVolLbl').style.color='var(--mut)';}
     else if(pct<=75){$('camVolLbl').textContent='وضوح صوت جيد ('+pct+'%)';$('camVolLbl').style.color='var(--ok)';}
     else{$('camVolLbl').textContent='صوت مرتفع جدًا ('+pct+'%)';$('camVolLbl').style.color='var(--warn)';}
    }
   }catch(e){}
  }
 },350);
 if(window.MediaRecorder&&stream){
  try{rec=new MediaRecorder(stream);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);rec.start()}catch(e){rec=null}
 }
 toast('بدأت الجلسة — الكاميرا والصوت قيد التقييم! 🎤🎥');
 emit('camStart');
}
function endSes(){
 clearInterval(sesI);sesI=null;
 const sec=Math.max(1,(Date.now()-sesT0)/1000),min=sec/60;
 const avgM=mots.length?mots.reduce((a,b)=>a+b,0)/mots.length:0;
 const au=stopCamVoiceCapture();
 $('fAdd').disabled=true;$('sesBtn').textContent='بدء الجلسة';
 const spokenWords=(camTranscript||'').trim().split(/\s+/).filter(Boolean).length;
 const wpm=(spokenWords&&min>=0.1)?Math.round(spokenWords/min):null;
 const voiceScore = au ? au.score : null;
 const tips=[];
 if(voiceScore!=null){
  if(voiceScore<55)tips.push(`تقييم الصوت (${voiceScore}/100): الصوت يحتاج قوة ووضوحًا أكبر أو تقليل السكتات الطويلة.`);
  else if(voiceScore<80)tips.push(`تقييم الصوت (${voiceScore}/100): صوت واضح ومقبول — أضف وقفات قصيرة لتعزيز النبرة.`);
  else tips.push(`تقييم الصوت (${voiceScore}/100): صوت واضح ومتوازن جدًا!`);
 }else{
  tips.push(MIC_FOR_SR?'على أندرويد بيتسجّل الكلام نصًا بس، من غير درجة صوت أو صوت في الفيديو.':'لم يتم التقاط صوت في هذه الجلسة — تأكد من تفعيل الميكروفون ومنحه الإذن.');
 }
 if(wpm!=null){
  if(wpm<105)tips.push(`سرعة الإلقاء (${wpm} كلمة/دقيقة) بطيئة نسبيًا — ارفع الإيقاع قليلًا بحيوية.`);
  else if(wpm>160)tips.push(`سرعة الإلقاء (${wpm} كلمة/دقيقة) سريعة — خذ نفسًا وهدّئ الإيقاع.`);
  else tips.push(`سرعة الإلقاء (${wpm} كلمة/دقيقة) متوازنة ومريحة للمستمع.`);
 }
 if(fill>=6)tips.push('كلمات الحشو مرتفعة — استبدلها بصمت قصير ثانيتين.');
 if(avgM&&avgM<1.5)tips.push('حركتك كانت شبه ثابتة — جرّب تمرين الإيماءة الهادفة.');
 if(avgM>9)tips.push('حركتك زائدة — ثبّت قدميك وقلّل الإيماءات غير الهادفة.');
 const mn=Math.round(min*10)/10;
 const bs=CamScore.body(mots),es=CamScore.eye(gz);
 const scoreParts=[bs,es,voiceScore].filter(x=>typeof x==='number');
 const overallSes=scoreParts.length?Math.round(avg(scoreParts)):null;

 // تحديث المهارات التي قيست فعلًا فقط
 const meas=Object.entries({voice:voiceScore,body:bs,eye:es}).filter(([,v])=>typeof v==='number');
 if(meas.length&&S){
  const scores={...((S.ai&&S.ai.scores)||{})};
  meas.forEach(([k,v])=>{scores[k]=typeof scores[k]==='number'?Math.round(scores[k]*0.6+v*0.4):v});
  const sorted=Object.entries(scores).sort((a,b)=>a[1]-b[1]);
  const weak=sorted.filter(x=>x[1]<75).slice(0,2).map(x=>x[0]);
  S.ai={...(S.ai||{}),scores,overall:Math.round(avg(sorted.map(x=>x[1]))),weak:weak.length?weak:[sorted[0][0]],when:Date.now()};
 }

 const html=()=>{
  let recHtml='';
  if(chunks.length){
   const b=new Blob(chunks,{type:(rec&&rec.mimeType)||'video/webm'});
   if(recURL)URL.revokeObjectURL(recURL);
   recURL=URL.createObjectURL(b);
   recHtml=`<h3 style="margin:14px 0 6px">🎬 تسجيل جلستك (صوت + صورة)</h3><video controls src="${recURL}"></video><a class="btn sm ghost" style="margin-top:8px" href="${recURL}" download="تدربي.webm">تحميل التسجيل ⬇</a>`;
  }
  const trHtml = (camTranscript||'').trim()
   ? `<div class="card" style="margin-top:12px;background:rgba(255,255,255,.03)"><b>النص المسموع أثناء الجلسة:</b><p class="mut" style="margin-top:6px">${esc(camTranscript.trim())}</p></div>`
   : '';
  $('sumOut').style.display='block';
  $('sumOut').innerHTML=`<h3>📋 ملخص الجلسة (الكاميرا + الصوت)</h3>
   <div class="g4" style="margin:12px 0">
    <div class="stat"><b>${mn}</b><span>دقيقة</span></div>
    <div class="stat"><b>${voiceScore!=null?voiceScore+'/100':'—'}</b><span>تقييم الصوت</span></div>
    <div class="stat"><b>${wpm!=null?wpm:'—'}</b><span>كلمة/دقيقة</span></div>
    <div class="stat"><b>${fill}</b><span>كلمة حشو</span></div>
    <div class="stat"><b>${bs??'—'}</b><span>درجة الجسد</span></div>
    <div class="stat"><b>${es??'—'}</b><span>درجة النظر</span></div>
    <div class="stat"><b>${overallSes!=null?overallSes+'/100':'✓'}</b><span>التقييم الإجمالي</span></div>
   </div>
   <ul class="steps">${tips.map(t=>`<li>${t}</li>`).join('')}</ul>${trHtml}${recHtml}`;
 };
 const fin=()=>{rec=null;html()};
 if(rec&&rec.state!=='inactive'){rec.onstop=fin;rec.stop()}else fin();
 S.ses.push({d:Date.now(),min:mn,f:fill,m:Math.round(avgM*10)/10,ev:overallSes??voiceScore,src:'استوديو الكاميرا والصوت'});
 save();
 updateHome();
 toast(voiceScore!=null?`تم تقييم الكاميرا والصوت (${voiceScore}/100) وحفظ الجلسة ✓`:'انتهت الجلسة وحُفظت في متابعتك 📈');
 setTimeout(()=>emit('camDone',{bs,es,voiceScore,away:!$('view-cam').classList.contains('on')}),350);
}


/* ===== محرك الذكاء الاصطناعي الحقيقي (Real AI Evaluation Engine) ===== */
const AI_CFG_KEY = 'sadak_ai_cfg_v1';
function loadAiCfg(){
 try{
  const raw = stGet((UKEY||'spk_guest')+'_'+AI_CFG_KEY) || stGet(AI_CFG_KEY);
  const cfg = raw ? JSON.parse(raw) : {};
  return {
   alwaysOn: cfg.alwaysOn !== false,
   livePulse: cfg.livePulse !== false,
   autoEvalEx: cfg.autoEvalEx !== false,
   provider: cfg.provider || 'gemini',
   model: cfg.model || 'gemini-2.5-flash',
   apiKey: cfg.apiKey || '',
   endpoint: cfg.endpoint || ''
  };
 }catch(e){
  return {alwaysOn:true, livePulse:true, autoEvalEx:true, provider:'gemini', model:'gemini-2.5-flash', apiKey:'', endpoint:''};
 }
}
function saveAiCfgFromUI(){
 const provEl=$('aiProv'), modEl=$('aiMod'), keyEl=$('aiKey'), epEl=$('aiEp'),
       aoEl=$('aiAlwaysOn'), lpEl=$('aiLivePulse'), aeEl=$('aiAutoEx');
 if(!provEl||!modEl||!keyEl)return;
 const cfg={
  alwaysOn: aoEl ? !!aoEl.checked : true,
  livePulse: lpEl ? !!lpEl.checked : true,
  autoEvalEx: aeEl ? !!aeEl.checked : true,
  provider: provEl.value || 'gemini',
  model: (modEl.value || '').trim() || (provEl.value === 'openai' ? 'gpt-4o-mini' : 'gemini-2.5-flash'),
  apiKey: (keyEl.value || '').trim(),
  endpoint: epEl ? (epEl.value || '').trim() : ''
 };
 try{
  stSet((UKEY||'spk_guest')+'_'+AI_CFG_KEY, JSON.stringify(cfg));
  stSet(AI_CFG_KEY, JSON.stringify(cfg));
 }catch(e){}
 syncAlwaysOnAI();
 updAiEngineStatus();
 toast('تم حفظ وتشغيل الذكاء الاصطناعي المستمر ✓');
}
function updAiEngineStatus(){
 const st=$('aiEngineBadge');
 const cfg=loadAiCfg();
 if(st){
  if(cfg.apiKey){
   st.textContent='AI يعمل على طول · متصل بـ ('+cfg.provider+' · '+cfg.model+')';
   st.className='tag ok';
  }else{
   st.textContent='تحليل محلي في المتصفح (بدون مفتاح API)';
   st.className='tag ok';
  }
 }
 const hdrBadge=$('aiHeaderLiveTag');
 if(hdrBadge){
  hdrBadge.textContent = cfg.alwaysOn ? (cfg.apiKey ? 'AI خارجي: '+cfg.model : 'تحليل محلي') : 'التوجيه متوقف';
  hdrBadge.style.borderColor = cfg.alwaysOn ? 'rgba(45,212,167,.5)' : 'rgba(255,255,255,.15)';
  hdrBadge.style.color = cfg.alwaysOn ? 'var(--ok)' : 'var(--mut)';
 }
}
function syncAiCfgToUI(){
 const cfg=loadAiCfg();
 if($('aiAlwaysOn'))$('aiAlwaysOn').checked=cfg.alwaysOn;
 if($('aiLivePulse'))$('aiLivePulse').checked=cfg.livePulse;
 if($('aiAutoEx'))$('aiAutoEx').checked=cfg.autoEvalEx;
 if($('aiProv'))$('aiProv').value=cfg.provider;
 if($('aiMod'))$('aiMod').value=cfg.model;
 if($('aiKey'))$('aiKey').value=cfg.apiKey;
 if($('aiEp'))$('aiEp').value=cfg.endpoint;
 updAiEngineStatus();
 syncAlwaysOnAI();
}

/* ===== تشغيل الذكاء الاصطناعي طوال الوقت (Continuous Always-On AI Runner) ===== */
let _alwaysAiTimer=null, _lastLiveCoachAt=0;
function computeContinuousCoachInsight(){
 if(!S)return {score:null, tip:'ابدأ جلسة أو تمرينًا أو أدخل نصًا ليقوم الذكاء الاصطناعي بتحليله فورًا.', weakSkill:'conf'};
 const aiSc = (S.ai && S.ai.scores) ? S.ai.scores : null;
 const resSc = (S.res && S.res.scores) ? S.res.scores : null;
 const base = aiSc || resSc || {conf:65,body:65,voice:65,eye:65,org:65};
 const entries = Object.entries(base).filter(([,v])=>typeof v==='number');
 const avgScore = entries.length ? Math.round(entries.reduce((a,b)=>a+b[1],0)/entries.length) : 65;
 const sorted = [...entries].sort((a,b)=>a[1]-b[1]);
 const weakSkill = (sorted[0] && sorted[0][0]) || 'conf';
 const skInfo = SKILLS[weakSkill] || SKILLS.conf;
 const tip = `أولوية الآن: ${skInfo.n} (${sorted[0]?sorted[0][1]:avgScore}/100) — ${skInfo.adv}`;
 return {score:avgScore, tip, weakSkill, skName:skInfo.n};
}

function runAlwaysOnTick(){
 const cfg=loadAiCfg();
 if(!cfg.alwaysOn || !S)return;
 const ins=computeContinuousCoachInsight();
 const barTip=$('aiAlwaysTip');
 if(barTip)barTip.textContent=ins.tip;

 // أثناء جلسة الكاميرا أو تقييم AI الحية: قدّم نبضة توجيهية فورية كل 20 ثانية عند التفعيل
 if(cfg.livePulse && (aiActive || sesI)){
  const now=Date.now();
  if(now - _lastLiveCoachAt >= 20000){
   _lastLiveCoachAt=now;
   if(aiActive){
    const curW=(aiFinal+' '+aiInterim).trim().split(/\s+/).filter(Boolean).length;
    const mins=Math.max((now-aiT0)/60000, 0.05);
    const curWpm=Math.round(curW/mins);
    let liveMsg='';
    if(curWpm>160)liveMsg='نبضة AI: سرعتك مرتفعة قليلًا ('+curWpm+' ك/د) — خذ وقفة هادئة.';
    else if(aiFill>=4)liveMsg='نبضة AI: انتبه لكلمات الحشو ('+aiFill+') — استبدلها بصمت ثانيتين.';
    else if(aiGaze.length && avg(aiGaze)<0.5)liveMsg='نبضة AI: ثبّت نظرك أكثر تجاه الكاميرا/الجمهور.';
    else liveMsg='نبضة AI: إيقاعك جيد ('+curWpm+' ك/د) — واصل بنفس الوضوح.';
    if($('aiHint'))$('aiHint').textContent=liveMsg;
   }else if(sesI){
    if(mots.length){
     const lastM=mots[mots.length-1]||0;
     if(lastM<1.5)toast('نبضة AI: حركتك هادئة جدًا — أضف إيماءة يد بسيطة','ok');
     else if(lastM>9)toast('نبضة AI: حركتك زائدة — ثبّت وقفتك قليلًا','bad');
    }
   }
  }
 }
}

function syncAlwaysOnAI(){
 const cfg=loadAiCfg();
 if(_alwaysAiTimer){clearInterval(_alwaysAiTimer);_alwaysAiTimer=null;}
 if(cfg.alwaysOn){
  _alwaysAiTimer=setInterval(runAlwaysOnTick, 4000);
  runAlwaysOnTick();
 }
}

async function callRealAiSpeechJudge(payload){
 const cfg=loadAiCfg();
 if(!cfg.apiKey)return null;
 const prompt = [
  'أنت خبير تقييم خطاب وإلقاء عربي. قيّم الأداء التالي بموضوعية ودقة واقعية دون مجاملة أو أرقام ثابتة.',
  'أعد الإجابة بصيغة JSON فقط بدون أي نص إضافي أو علامات markdown بهذا الشكل:',
  '{"overall":0-100,"scores":{"conf":0-100,"body":0-100,"voice":0-100,"eye":0-100,"org":0-100},"notes":["ملاحظة عملية 1","ملاحظة عملية 2"],"summary":"ملخص قصير"}',
  'بيانات الأداء:',
  JSON.stringify(payload)
 ].join('\n');

 if(cfg.provider==='openai'){
  const url=(cfg.endpoint||'https://api.openai.com/v1/chat/completions');
  const res=await fetch(url,{
   method:'POST',
   headers:{'Content-Type':'application/json','Authorization':'Bearer '+cfg.apiKey},
   body:JSON.stringify({
    model:cfg.model||'gpt-4o-mini',
    temperature:0.25,
    response_format:{type:'json_object'},
    messages:[
     {role:'system',content:'أنت مقيم خطابات احترافي وصارم وموضوعي. أجب بـ JSON صالح فقط.'},
     {role:'user',content:prompt}
    ]
   })
  });
  if(!res.ok)throw new Error('HTTP '+res.status);
  const data=await res.json();
  const txt=data&&data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content||'';
  return JSON.parse(txt.replace(/```json|```/g,'').trim());
 }else{
  const mName=encodeURIComponent(cfg.model||'gemini-2.5-flash');
  const baseUrl=(cfg.endpoint||'https://generativelanguage.googleapis.com/v1beta/models/'+mName+':generateContent');
  const url=baseUrl+(baseUrl.includes('?')?'&':'?')+'key='+encodeURIComponent(cfg.apiKey);
  const res=await fetch(url,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({
    generationConfig:{temperature:0.25,responseMimeType:'application/json'},
    contents:[{parts:[{text:prompt}]}]
   })
  });
  if(!res.ok)throw new Error('HTTP '+res.status);
  const data=await res.json();
  const txt=data&&data.candidates&&data.candidates[0]&&data.candidates[0].content&&data.candidates[0].content.parts&&data.candidates[0].content.parts[0]&&data.candidates[0].content.parts[0].text||'';
  return JSON.parse(txt.replace(/```json|```/g,'').trim());
 }
}

/* ===== محرك تقييم AI (تحليل حقيقي داخل الجهاز) ===== */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* على أندرويد: لو الصفحة حجزت المايك، التعرف على الكلام ما يسمعش حاجة */
const MIC_FOR_SR=/Android/i.test(navigator.userAgent)&&!!SR;
function srError(code){
 const m={'not-allowed':'إذن المايك مرفوض — فعّله من إعدادات الموقع في المتصفح','service-not-allowed':'المتصفح مانع خدمة التعرف على الكلام — افتح الموقع في Chrome من رابط https','audio-capture':'مفيش مايك متاح، أو برنامج تاني مستخدمه','network':'التعرف على الكلام محتاج إنترنت (وبعض المتصفحات مش بتدعمه)','language-not-supported':'اللهجة المختارة غير مدعومة — جرّب غيرها'}[code];
 if(m)toast(m,'bad');
 return m;
}
function normA(t){return (t||'').replace(/[\u064B-\u0652\u0640\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')}
const FILL1=new Set(['يعني','اه','ايه','ايوه','بص','شوف','طب','طيب','ماشي','خلاص','كده']);
const FILLM=['زي كده','اللي هو','زي دي'];
const SEQ=['أولًا','أولا','ثانيًا','ثانيا','ثالثًا','ثالثا','رابعًا','أخيرًا','أخيرا','بعد كده','كذلك','في الختام','الخلاصة','باختصار','لنبدأ','في البداية','في النهاية','بالتالي','لذلك','مثلًا','على سبيل المثال','في البدايه','في النهايه'];
const SEQ_N=[...new Set(SEQ.map(normA))];
const STOP=new Set(['في','من','على','عن','الى','هذا','هذه','ذلك','التي','الذي','الذين','كان','كانت','يكون','مع','هو','هي','ما','لا','ثم','او','كل','بعد','بين','عند','قد','لن','حتى','لكن','اي','هناك','نحن','انا','انت','هم','هن','نعم','كذلك','ان','انه','انها','وهو','وهي','ولا','ولم','لقد','كما','حين','هنا','الان','فقط','جدا','كمان','مثلا','يعني','اه','ايه','ايوه','بص','شوف','طب','طيب','ماشي','خلاص','كده','واش','دي','دا','دة']);

function countFill(t){
 const toks=t.split(/[^ء-ي]+/).filter(Boolean);
 let c=0;
 for(const w of toks)if(FILL1.has(w))c++;
 for(const m of FILLM){let i=t.indexOf(m);while(i!==-1){c++;i=t.indexOf(m,i+m.length)}}
 return c;
}

let aiStream=null,aiRec=null,aiRecog=null,aiActive=false,aiMicDenied=false,
 aiT0=0,aiTimer=null,aiAnI=null,
 aiFinal='',aiInterim='',aiFill=0,aiPauses=0,aiLastSp=0,
 aiMotion=[],aiGaze=[],aiPrev=null,aiMv=0,aiChunks=[],aiURL='';

function aiSetM(v){
 $('aiMk').style.left=Math.min(96,Math.max(0,v*6))+'%';
 let t,c;
 if(v<1.5){t='ثابت جدًا — أضف إيماءات';c='var(--bad)'}
 else if(v<=9){t='حركة متوازنة 👌';c='var(--ok)'}
 else{t='حركة زائدة — تمالك نفسك';c='var(--warn)'}
 $('aiMvLbl').textContent=t;$('aiMvLbl').style.color=c;
}
function aiAnFrame(){
 const v=$('aiCam');if(!v.videoWidth)return;
 const c=$('aiCv'),x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(v,0,0,160,120);
 const d=x.getImageData(0,0,160,120).data,W=160,H=120,n=W*H;
 if(aiPrev){
  let s=0;
  for(let i=0;i<d.length;i+=4){
   const g=(d[i]+d[i+1]+d[i+2])/3,p=(aiPrev[i]+aiPrev[i+1]+aiPrev[i+2])/3;
   s+=Math.abs(g-p);
  }
  const pct=s/(n*2.55);
  aiMv=aiMv*0.7+pct*0.3;
  if(aiMotion.length<5000)aiMotion.push(aiMv);
  aiSetM(aiMv);
 }
 const g=CamScore.look(v);if(g!==null)aiGaze.push(g);
 aiPrev=new Uint8ClampedArray(d);
 if(aiGaze.length)$('aiGz').textContent=Math.round(avg(aiGaze)*100);
}

function updLive(){
 const t=(aiFinal+' '+aiInterim).trim();
 const w=t?t.split(/\s+/).length:0;
 const mins=(Date.now()-aiT0)/60000;
 $('aiWords').textContent=w;
 $('aiWpm').textContent=(w&&mins>0.03)?Math.round(w/mins):'—';
 $('aiFillL').textContent=aiFill;
 $('aiLive').innerHTML=esc(aiFinal)+'<span style="color:var(--a2)">'+esc(aiInterim)+'</span>';
 $('aiLive').scrollTop=$('aiLive').scrollHeight;
}

async function aiBegin(){
 if(aiActive)return;
 CamScore.load();
 let st;
 try{st=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640}},audio:!MIC_FOR_SR})}
 catch(e1){
  try{st=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640}},audio:false});toast('لم يُمنح إذن المايك — سيُحلل الكلام بصعوبة، اسمح بالمايك لأفضل نتيجة','bad')}
  catch(e2){toast('يحتاج التقييم إذن الكاميرا والمايك — تأكد من منحهما للمتصفح','bad');return}
 }
 aiStream=st;
 VoiceMeter.start(st);
 const v=$('aiCam');v.srcObject=aiStream;await v.play().catch(()=>{});
 aiActive=true;aiMicDenied=false;aiT0=Date.now();
 aiFinal='';aiInterim='';aiFill=0;aiPauses=0;aiLastSp=0;aiPrev=null;aiMv=0;aiMotion=[];aiGaze=[];aiChunks=[];
 $('aiLive').innerHTML='';$('aiReport').innerHTML='';$('aiPlay').innerHTML='';
 $('aiTransBox').style.display='block';
 $('aiStart').disabled=true;$('aiStop').disabled=false;
 aiTimer=setInterval(()=>{$('aiTime').textContent=fmt(Math.floor((Date.now()-aiT0)/1000));updLive()},500);
 aiAnI=setInterval(aiAnFrame,400);
 if(SR){
  aiRecog=new SR();
  aiRecog.lang=$('aiLang').value;
  aiRecog.continuous=true;aiRecog.interimResults=true;
  aiRecog.onresult=ev=>{
   let interim='';
   for(let i=ev.resultIndex;i<ev.results.length;i++){
    const r=ev.results[i];
    if(r.isFinal){const chunk=r[0].transcript;aiFinal+=chunk+' ';aiFill+=countFill(normA(chunk))}
    else interim+=r[0].transcript;
   }
   aiInterim=interim;
   const now=Date.now();
   if(aiLastSp&&now-aiLastSp>2600)aiPauses++;
   aiLastSp=now;
   updLive();
  };
  aiRecog.onend=()=>{if(aiActive&&!aiMicDenied)setTimeout(()=>{try{aiRecog.start()}catch(e){}},300)};
  aiRecog.onerror=e=>{
   const msg=srError(e.error);
   if(msg){aiMicDenied=true;$('aiHint').textContent=msg;}
  };
  try{aiRecog.start();$('aiHint').textContent='🎙 الاستماع جارٍ — ابدأ حديثك الآن، وسنحلل كل كلمة…'}catch(e){}
 }else{
  $('aiHint').textContent='متصفحك لا يدعم التعرف على الكلام — سيُحلل الأداء من الكاميرا والمدة، ويمكنك لصق النص في التحليل اليدوي بالأسفل بعد الجلسة.';
 }
 if(window.MediaRecorder){
  try{aiRec=new MediaRecorder(aiStream);aiChunks=[];aiRec.ondataavailable=e=>aiChunks.push(e.data);aiRec.start()}catch(e){aiRec=null}
 }
 toast('بدأ تقييم AI — تحدث بوضوح من دقيقة إلى دقيقتين 🎙');
}

function aiFinish(auto){
 if(!aiActive)return;
 aiActive=false;
 try{aiRecog&&aiRecog.stop()}catch(e){}
 clearInterval(aiTimer);aiTimer=null;clearInterval(aiAnI);aiAnI=null;
 if(aiRec&&aiRec.state!=='inactive'){
  const r=aiRec;aiRec=null;
  r.onstop=()=>{
   if(aiChunks.length){
    const b=new Blob(aiChunks,{type:r.mimeType||'video/webm'});
    if(aiURL)URL.revokeObjectURL(aiURL);
    aiURL=URL.createObjectURL(b);
    const p=$('aiPlay');
    if(p)p.innerHTML='<div class="card"><h3 style="margin-bottom:6px">🎬 تسجيل خطابك — شاهده وقارنه بالملاحظات</h3><video controls src="'+aiURL+'" style="width:100%;border-radius:12px"></video></div>';
   }
  };
  try{r.stop()}catch(e){}
 }else aiRec=null;
 if(aiStream){aiStream.getTracks().forEach(t=>t.stop());aiStream=null}
 $('aiCam').srcObject=null;
 $('aiStart').disabled=false;$('aiStop').disabled=true;
 const secs=(Date.now()-aiT0)/1000,audio=VoiceMeter.stop();
 if(!auto){
  $('aiHint').textContent='تم التحليل — في المرة القادمة تحدث من دقيقة إلى دقيقتين بوضوح لأدق نتيجة.';
  aiAnalyzeFrom(aiFinal,secs,aiPauses,aiMotion.length?avg(aiMotion):null,aiGaze.length?avg(aiGaze)*100:null,'استوديو تقييم AI',{motion:aiMotion,gaze:aiGaze,audio});
 }else{
  aiAnalyzeFrom(aiFinal,secs,aiPauses,aiMotion.length?avg(aiMotion):null,aiGaze.length?avg(aiGaze)*100:null,'استوديو تقييم AI',{noScroll:true,silent:true,motion:aiMotion,gaze:aiGaze,audio});
  toast('انتهى تقييم AI تلقائيًا عند خروجك من الصفحة — النتائج محفوظة');
 }
}

function aiManualGo(){
 const t=$('aiTxt').value.trim();
 if(t.length<20){toast('الصق نصًا أطول لتحليل دقيق','bad');return}
 const mins=Math.max(0.5,+$('aiDur').value||2);
 aiAnalyzeFrom(t,mins*60,0,null,null,'تحليل نص مُدخل',{noScroll:false});
 const rep=$('aiReport');
 if(rep)rep.scrollIntoView({behavior:'smooth',block:'start'});
}

async function aiAnalyzeFrom(rawTxt,secs,pauses,mAvg,gStab,label,opt){
 opt=opt||{};
 const txt=normA(rawTxt).trim();
 const tokens=txt.toLowerCase().split(/[^\p{L}\p{M}\p{N}']+/u).filter(Boolean);
 const words=tokens.length;
 const mins=Math.max(secs/60,0.1);
 const wpm=Math.round(words/mins);
 const fill=countFill(txt);
 const fr=fill/mins;
 const uniq=new Set(tokens).size;
 const tr=words?uniq/words:0;
 const freq={};
 tokens.forEach(w=>{if(w.length>2&&!STOP.has(w))freq[w]=(freq[w]||0)+1});
 let topW='—',topF=0;for(const w in freq)if(freq[w]>topF){topF=freq[w];topW=w}
 const rep=words?topF/words:0;
 const found=SEQ_N.filter(s=>txt.includes(s));
 const notes=[];
 const sc={};
 const warn=words<10;
 const isText=(label==='تحليل نص مُدخل');

 if(!warn){
  let pace;
  if(wpm>=110&&wpm<=155)pace=95;
  else if(wpm<110)pace=Math.max(30,Math.round(95-(110-wpm)*1.1));
  else pace=Math.max(30,Math.round(95-(wpm-155)*1.2));
  const flu=fr<=2?95:fr<=8?Math.max(30,Math.round(95-(fr-2)*7)):Math.max(20,Math.round(51-(fr-8)*4));
  const ppm=pauses/mins;
  const pau=ppm<=1?95:ppm<=4?Math.max(40,Math.round(95-(ppm-1)*12)):Math.max(35,Math.round(59-(ppm-4)*8));
  sc.voice=Math.round(pace*0.65+pau*0.35);
  sc.conf=Math.round(flu*0.7+pau*0.3);
  let base=55+found.length*8;if(base>95)base=95;
  if(rep>0.12)base-=Math.min(25,Math.round((rep-0.12)*180));
  if(words<45)base=Math.min(base,50);
  if(tr<0.32&&words>120)base-=8;
  sc.org=Math.max(20,Math.round(base));

  if(!isText){
  if(wpm<110)notes.push(`سرعتك <b>${wpm} كلمة/دقيقة</b> — أبطأ من النطاق المثالي (110–155). القراءة اليومية بصوت عالٍ ترفع سرعتك بلا مجهود. <button class="btn sm" onclick="openEx('e6')">تدرب الآن ▶</button>`);
  else if(wpm>155)notes.push(`سرعتك <b>${wpm} كلمة/دقيقة</b> — أسرع من النطاق المثالي (110–155). أضف وقفات قصيرة بين الأفكار لإتاحة استيعاب الجمهور. <button class="btn sm" onclick="openEx('e7')">تدرب الآن ▶</button>`);
  else notes.push(`سرعتك <b>${wpm} كلمة/دقيقة</b> — داخل النطاق المثالي 👌 استمر على هذا الإيقاع.`);
  }
  if(fr>3)notes.push(`كلمات الحشو: <b>${fill} مرة</b> (${fr.toFixed(1)}/دقيقة) — نسبة مرتفعة تُضعف إقناع الجمهور. بدّل كل حشوة بوقفة ثانيتين. <button class="btn sm" onclick="openEx('e7')">تدرب الآن ▶</button>`);
  else if(fill>0)notes.push(`كلمات الحشو: <b>${fill} مرة</b> فقط (${fr.toFixed(1)}/دقيقة) — معدل ممتاز، حافظ عليه.`);
  if(pauses>2)notes.push(`رصد المحرك <b>${pauses} وقفات طويلة</b> (صمت متقطع > 2.5 ثانية). الصمت المخطط له قوة، لكن الانقطاع العشوائي يقطع تسلسل الفكرة.`);
  if(found.length<3)notes.push(`أدوات التسلسل والهيكلة شبه غائبة (وجدنا ${found.length} فقط مثل: أولًا، الخلاصة…). استخدم هيكل PREP وكلمات الربط. <button class="btn sm" onclick="openEx('e10')">تدرب الآن ▶</button>`);
  else notes.push(`هيكلة جيدة: استخدمت ${found.length} أدوات تسلسل (${found.slice(0,3).join('، ')}) — هذا يرشد المستمع خلال خطابك.`);
  if(rep>0.14&&topF>2)notes.push(`كلمة «${esc(topW)}» تكررت <b>${topF} مرة</b> — نوّع مفرداتك وبدائلها. <button class="btn sm" onclick="openEx('e11')">تدرب الآن ▶</button>`);
  if(tr<0.35&&words>120)notes.push(`ثراء المفردات <b>${Math.round(tr*100)}%</b> — منخفض نسبيًا؛ القراءة الواسعة توسّع مخزونك اللغوي وتجعل خطابك أغنى.`);
 }
 if(mAvg!=null){
  if(mAvg<1.5)notes.push(`حركة جسدك شبه ثابتة (مؤشر ${Math.round(mAvg*10)/10}) — أضف إيماءة يد لكل فكرة كبرى. <button class="btn sm" onclick="openEx('e5')">تدرب الآن ▶</button>`);
  else if(mAvg<=9)notes.push(`حركة جسدك متوازنة (مؤشر ${Math.round(mAvg*10)/10}) 👌 — إيماءات تدعم الكلام دون مبالغة.`);
  else notes.push(`حركتك زائدة (مؤشر ${Math.round(mAvg*10)/10}) — ثبّت قدميك وقلّل الإيماءات غير الهادفة. <button class="btn sm" onclick="openEx('e4')">تدرب الآن ▶</button>`);
 }
 if(gStab!=null){
  const g=Math.round(gStab);
  if(g<50)notes.push(`ثبات النظر <b>${g}%</b> — رأسك يتشرّد كثيرًا خارج اتجاه الجمهور. طبّق قاعدة النقاط الثلاث. <button class="btn sm" onclick="openEx('e8')">تدرب الآن ▶</button>`);
  else notes.push(`ثبات النظر <b>${g}%</b> — جيد؛ حافظ على توزيع نظرك على كامل القاعة.`);
 }

 const au=opt.audio;
 if(au){
  sc.voice=sc.voice!=null?Math.round((sc.voice+au.score)/2):au.score;
  if(sc.conf!=null)sc.conf=Math.round(sc.conf*.6+au.flow*.4);
  notes.push(`من صوتك الفعلي: <b>${Math.round(au.seconds)} ثانية</b> كلام، و${au.pauses} سكتة طويلة، ودرجة الصوت ${au.score}/100.`);
 }
 if(!isText){
  if(typeof CamScore!=='undefined'){
   sc.body=CamScore.body(opt.motion||[]);
   sc.eye=CamScore.eye(opt.gaze||[]);
  }
 }
 if(isText){delete sc.voice;delete sc.conf}
 const scClean={};
 ['conf','body','voice','eye','org'].forEach(k=>{if(sc[k]!=null)scClean[k]=sc[k]});

 if(!Object.keys(scClean).length){
  $('aiReport').innerHTML=`<div class="card" style="border-color:rgba(255,107,129,.4)">
   <h2>🤔 لم نستطع تقييم خطابك</h2>
   <p class="mut" style="margin-top:8px">لم يصلنا صوت أو حركة كافية للتحليل. جرّب:</p>
   <ul class="steps" style="margin-top:8px">
    <li>استخدم متصفح Chrome أو Edge واسمح بالمايك والكاميرا.</li>
    <li>تحدث بصوت واضح على بُعد متر من المايك لمدة دقيقة على الأقل.</li>
    <li>أو الصق نص خطابك في «التحليل النصي اليدوي» بالأسفل.</li>
   </ul></div>`;
  if(!opt.silent)toast('لم نتمكن من التقاط كلام كافٍ','bad');
  return;
 }

 let finalScores={...scClean};
 let finalNotes=[...notes];
 const baseVals=Object.values(finalScores);
 let finalOverall=Math.round(baseVals.reduce((a,b)=>a+b,0)/baseVals.length);
 let aiSourceTag='تحليل صوتي/حركي/نصي مباشر';

 const cfg=loadAiCfg();
 if(cfg.apiKey && words>=5){
  try{
   const aiJudged=await callRealAiSpeechJudge({
    transcript: rawTxt.slice(0,2500),
    words, secs:Math.round(secs), wpm, fill, pauses,
    gazePercent: gStab!=null?Math.round(gStab):null,
    motionIndex: mAvg!=null?Math.round(mAvg*10)/10:null,
    localBaselineScores: scClean
   });
   if(aiJudged && typeof aiJudged==='object'){
    if(aiJudged.scores && typeof aiJudged.scores==='object'){
     ['conf','body','voice','eye','org'].forEach(k=>{
      if(k in scClean && typeof aiJudged.scores[k]==='number'){
       finalScores[k]=Math.max(5,Math.min(100,Math.round(aiJudged.scores[k])));
      }
     });
    }
    const nVals=Object.values(finalScores);
    finalOverall=typeof aiJudged.overall==='number'
     ? Math.max(5,Math.min(100,Math.round(aiJudged.overall)))
     : (nVals.length?Math.round(nVals.reduce((a,b)=>a+b,0)/nVals.length):finalOverall);
    if(Array.isArray(aiJudged.notes) && aiJudged.notes.length){
     finalNotes=[...aiJudged.notes.map(x=>'<span class="tag ok" style="margin-inline-end:6px">AI</span>'+esc(String(x))), ...finalNotes];
    }
    aiSourceTag='نموذج ذكاء اصطناعي حقيقي ('+cfg.model+')';
   }
  }catch(aiErr){
   finalNotes.unshift('تنبيه اتصال AI: تعذّر الوصول الفوري للنموذج الخارجي ('+esc(aiErr.message||'')+') — تم الاعتماد على القياسات المحلية المباشرة.');
  }
 }

 const sortedAll=Object.entries(finalScores).sort((a,b)=>a[1]-b[1]);
 const weak=sortedAll.filter(x=>x[1]<75).slice(0,2).map(x=>x[0]);
 if(!weak.length)weak.push(sortedAll[0][0]);

 S.ai={scores:{...((S.ai&&S.ai.scores)||{}),...finalScores},overall:finalOverall,weak,when:Date.now(),engine:aiSourceTag,
  metrics:{wpm,words,secs:Math.round(secs),fill,fr:+fr.toFixed(1),pauses,uniqPct:Math.round(tr*100),
   gaze:gStab!=null?Math.round(gStab):null,motion:mAvg!=null?Math.round(mAvg*10)/10:null,src:label+' · '+aiSourceTag,
   spoke:words>=10||!!au}};
 S.first=S.first||{scores:finalScores};
 S.ses.push({d:Date.now(),min:Math.max(1,Math.round(secs/60)),f:fill,src:'تقييم AI — '+label});
 save();updateHome();

 const m={wpm,fill,pauses,secs:Math.round(secs),words,uniqPct:Math.round(tr*100),
  gaze:gStab!=null?Math.round(gStab):null,motion:mAvg!=null?Math.round(mAvg*10)/10:null,label:label+' · '+aiSourceTag};
 $('aiReport').innerHTML=reportHTML(finalScores,finalOverall,weak,m,finalNotes,warn);
 if(!opt.silent)toast('تم تحليل خطابك ('+aiSourceTag+') 🧠');
 setTimeout(()=>emit('aiDone',{silent:opt.silent}),350);
 if(typeof syncExerLockUI==='function')syncExerLockUI();if(typeof renderEx==='function')renderEx();
 if(typeof renderMy==='function')renderMy();
 if(!opt.noScroll)$('aiReport').scrollIntoView({behavior:'smooth'});
}

function reportHTML(sc,overall,weak,m,notes,warn){
 const C=2*Math.PI*52,lv=lvl(overall);
 const keys=['conf','body','voice','eye','org'];
 const bars=keys.map(k=>{
  const v=sc[k];
  if(v==null)return `<div class="skrow"><span class="lbl">${SKILLS[k].n}</span><div class="bar"><i style="width:0%;background:rgba(255,255,255,.15)"></i></div><span class="pct mut">—</span></div>`;
  const l=lvl(v);
  return `<div class="skrow"><span class="lbl">${SKILLS[k].n}</span><div class="bar"><i style="width:${v}%"></i></div><span class="pct" style="color:${l[1]}">${v}</span></div>`;
 }).join('');
 return `<div class="card" style="border-color:rgba(0,212,255,.45)">
  <h2>🧠 تقرير تقييم AI الحقيقي</h2>
  <p class="mut" style="margin-top:4px">المصدر: ${m.label} · ${m.words} كلمة · ${m.secs} ثانية</p>
  ${warn?'<p><span class="tag pri" style="display:inline-block;margin-top:8px">تنبيه: الكلام المكتشف قليل — درجات الصوت والمحتوى أقل دقة</span></p>':''}
  <div class="g2" style="margin-top:14px;align-items:center">
   <div class="ringwrap">
    <svg class="ring" viewBox="0 0 120 120"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00d4ff"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs>
     <circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" cx="60" cy="60" r="52" style="stroke:url(#rg2);stroke-dasharray:${C};stroke-dashoffset:${C*(1-overall/100)}"/></svg>
    <b>${overall}</b>
   </div>
   <div>
    <p>تقييم AI لأدائك الفعلي: <b style="color:${lv[1]};font-size:18px">${overall}/100 — ${lv[0]}</b></p>
    <p class="mut" style="margin-top:6px">أضعف مهارة الآن: <b style="color:var(--txt)">${SKILLS[weak[0]]?SKILLS[weak[0]].n:'—'}</b> — خطة التدريب تحدثت تلقائيًا لأولوياتك الجديدة.</p>
   </div>
  </div>
  <div style="margin:18px 0 10px">${bars}</div>
  <div class="g4" style="margin-bottom:14px">
   <div class="stat"><b>${m.wpm||'—'}</b><span>كلمة/دقيقة</span></div>
   <div class="stat"><b>${m.fill}</b><span>كلمة حشو</span></div>
   <div class="stat"><b>${m.pauses}</b><span>وقفة طويلة</span></div>
   <div class="stat"><b>${m.words?m.uniqPct+'%':'—'}</b><span>ثراء المفردات</span></div>
   <div class="stat"><b>${m.gaze!=null?m.gaze+'%':'—'}</b><span>ثبات النظر</span></div>
   <div class="stat"><b>${m.motion!=null?m.motion:'—'}</b><span>مؤشر الحركة</span></div>
  </div>
  <div class="card" style="background:rgba(0,212,255,.07);border-color:rgba(0,212,255,.35)">
   <h3 style="margin-bottom:8px">🔬 ملاحظات المحلل — وكل ملاحظة لها تمرينها</h3>
   <ul class="steps">${notes.map(n=>`<li style="margin-bottom:10px">${n}</li>`).join('')}</ul>
  </div>
  <div class="ctl" style="margin-top:16px">
   <button class="btn" onclick="goWeakEx()">تمارين أضعف مهارة 🎯</button>
   <button class="btn ghost" onclick="go('plan')">حدّث خطتي</button>
   <button class="btn ghost" onclick="aiBegin()">إعادة التقييم 🔁</button>
  </div>
 </div>`;
}

/* تهيئة صفحة تقييم AI */
(function(){
 $('aiCap').textContent=SR?'التعرف الصوتي مدعوم في متصفحك ✓':'متصفحك بدون تعرف صوتي — استخدم التحليل النصي';
 if(!SR)$('aiLang').disabled=true;
})();

/* ===== الخطة ===== */
function renderPlan(){
 const weak=[...new Set([...(S.ai?S.ai.weak:[]),...(S.res?S.res.weak:[])])];
 const src=S.ai?'تقييم AI الحقيقي':(S.res?'التقييم الذكي':null);
 $('planNote').innerHTML=src
  ?`الخطة مُخصّصة لك حسب ${src}: تميّزنا مهام <span class="tag pri">أولوية لك</span> حسب أضعف مهاراتك (${weak.map(k=>SKILLS[k].n).join(' و')}).`
  :`هذه الخطة العامة — أجرِ <a href="#" onclick="go('aieval');return false">تقييم AI الحقيقي</a> ليتم تخصيص أولوياتك تلقائيًا.`;
 let tot=0,dn=0;
 $('planWrap').innerHTML=buildPlan().map(w=>{
  const rows=w.ts.map(t=>{
   tot++;const c=!!S.chk[t.id];if(c)dn++;
   const pri=weak.includes(t.s);
   return `<label class="task ${c?'done':''}"><input type="checkbox" data-id="${t.id}" ${c?'checked':''}><span>${t.t}</span><span class="tag" style="margin-inline-start:auto">${SKILLS[t.s].s}</span>${pri?'<span class="tag pri">أولوية لك</span>':''}</label>`;
  }).join('');
  return `<div class="card wk"><h3>${w.t}</h3>${rows}</div>`;
 }).join('');
 const p=tot?Math.round(dn/tot*100):0;
 $('planBar').style.width=p+'%';$('planPct').textContent=p+'%';
}
$('planWrap').addEventListener('change',e=>{
 if(e.target.matches('input[type=checkbox]')){
  S.chk[e.target.dataset.id]=e.target.checked;
  e.target.closest('.task').classList.toggle('done',e.target.checked);
  save();renderPlan();
 }
});

/* ===== المتابعة ===== */
function renderTrack(){
 const totMin=S.ses.reduce((a,b)=>a+b.min,0);
 const dn=Object.values(S.done).reduce((a,b)=>a+b,0);
 const gr=(S.ai?S.ai.overall:(S.res?S.res.overall:null));
 const allEv=Object.values(S.exEvals||{}).flat();
 const evAvg=allEv.length?Math.round(avg(allEv.map(x=>x.sc))):null;
 $('trackStats').innerHTML=`
  <div class="stat"><b>${S.ses.length}</b><span>جلسة تدريب</span></div>
  <div class="stat"><b>${Math.round(totMin)}</b><span>دقيقة إجمالية</span></div>
  <div class="stat"><b>${dn}</b><span>تمرين مكتمل</span></div>
  <div class="stat"><b>${evAvg!=null?evAvg+'/100':'—'}</b><span>متوسط تقييم التمارين</span></div>
  <div class="stat"><b>${gr!=null?gr+'/100':'—'}</b><span>تقييمك العام</span></div>`;
 const vals=[];
 let max=1;
 for(let i=6;i>=0;i--){
  const d=new Date();d.setDate(d.getDate()-i);
  const key=d.toDateString();
  const m=S.ses.filter(s=>new Date(s.d).toDateString()===key).reduce((a,b)=>a+b.min,0);
  vals.push({m,l:DAYS[d.getDay()]});if(m>max)max=m;
 }
 $('weekBars').innerHTML=vals.map(v=>
  `<div class="bcol" title="${v.m} دقيقة"><i style="height:${Math.max(3,Math.round(v.m/max*100))}%"></i><span>${v.l}</span></div>`).join('');
 $('sesList').innerHTML=S.ses.length?[...S.ses].reverse().slice(0,8).map(s=>{
  const d=new Date(s.d);
  return `<div class="srow"><span>${DAYS[d.getDay()]} ${d.getDate()}/${d.getMonth()+1}</span><span>${esc(s.src||'جلسة')}</span><span>${s.min} دقيقة${s.f?` · ${s.f} حشو`:''}${s.ev!=null?` · تقييم ${s.ev}/100`:''}</span></div>`;
 }).join(''):'<p class="mut" style="padding:14px 0">لا جلسات بعد — ابدأ من تقييم AI أو التمارين أو استوديو الكاميرا.</p>';
 const sbEl=$('skillBreakdownList');
 if(sbEl){
  const merged={};
  if(S.res&&S.res.scores)Object.assign(merged,S.res.scores);
  if(S.ai&&S.ai.scores)Object.assign(merged,S.ai.scores);
  sbEl.innerHTML=Object.entries(SKILLS).map(([k,v])=>{
   const val=typeof merged[k]==='number'?merged[k]:null;
   const l=val!=null?lvl(val):['غير مُقيّم','var(--mut)'];
   return `<div class="skrow"><span class="lbl">${v.n}</span><div class="bar"><i style="width:${val!=null?val:0}%"></i></div><span class="pct" style="color:${l[1]}">${val!=null?val+'/100':'—'}</span></div>`;
  }).join('');
 }
}
function resetAll(){
 if(!confirm('سيتم حذف كل تقدمك وتقييماتك في هذا الحساب. هل أنت متأكد؟'))return;
 stDel(UKEY);
 S=freshState();normalize();save();
 $('resArea').innerHTML='';$('aiReport').innerHTML='';renderTrack();renderEx();updateHome();
 emit('reset');
 toast('تم تصفير التقدم — بداية جديدة! 🌱');
}
function updateHome(){
 emit('home');
 if(typeof renderMy==='function')renderMy();
 $('hSes').textContent=S.ses.length;
 $('hMin').textContent=Math.round(S.ses.reduce((a,b)=>a+b.min,0));
 $('hDone').textContent=Object.values(S.done).reduce((a,b)=>a+b,0);
 $('hGr').textContent=(S.ai?S.ai.overall:(S.res?S.res.overall:'—'));
 updSmartNext();
}
function updSmartNext(){
 const tEl=$('smartNextTitle'), dEl=$('smartNextDesc'), bEl=$('smartNextBtn');
 if(!tEl||!dEl||!bEl||!S)return;
 const hasEval=!!(S.ai||S.res);
 if(!hasEval){
  tEl.textContent='ابدأ بتحليل خطابك الفعلي بالذكاء الاصطناعي';
  dEl.textContent='تحدّث لمدة دقيقة أو الصق نصًا لتحصل على درجات لكل مهارة وخطة مخصصة لك.';
  bEl.textContent='تحليل الخطاب الآن 🧠';
  bEl.onclick=()=>go('aieval');
  return;
 }
 const weakSk=firstWeak();
 const skObj=SKILLS[weakSk]||SKILLS.conf;
 const scMap=(S.ai&&S.ai.scores)||(S.res&&S.res.scores)||{};
 const scVal=typeof scMap[weakSk]==='number'?scMap[weakSk]+' / 100':'أولوية';
 const dr=((typeof getAllDrills==='function'?getAllDrills():EXS).find(e=>e.sk===weakSk))||EXS[0];
 tEl.textContent='تدرّب على «'+skObj.n+'» ('+scVal+')';
 dEl.textContent='الخطوة المقترحة: «'+dr.t+'» ('+dr.d+' دقائق) — '+skObj.adv;
 bEl.textContent='ابدأ التمرين المقترح ▶';
 bEl.onclick=()=>openEx(dr.id);
}

/* تشغيل أولي */
(function(){
 ['liUser','liPass'].forEach(id=>$(id).addEventListener('keydown',e=>{if(e.key==='Enter')doLogin()}));
 ['rgName','rgPass'].forEach(id=>$(id).addEventListener('keydown',e=>{if(e.key==='Enter')doReg()}));
 ['rgName','rgPass'].forEach(id=>$(id).addEventListener('input',()=>{$('aErr').textContent=''}));
 ['liUser','liPass'].forEach(id=>$(id).addEventListener('input',()=>{$('lErr').textContent=''}));
 boot();
})();
(function(){
 if(window._sadakDoneBound)return;
 window._sadakDoneBound=true;
 document.addEventListener('sd:afterLogoDoneMsg',function(ev){
  if(typeof window._nextDoneToast==='function'){
   const fn=window._nextDoneToast;
   window._nextDoneToast=null;
   fn(ev);
  }else if(ev.detail&&ev.detail.msg){
   toast(ev.detail.msg);
  }
 });
})();


function exportBackupJSON(){
 if(!S){toast('لا توجد بيانات للتصدير','bad');return}
 const payload={
  app:'sadak',
  version:'v36',
  exportedAt:new Date().toISOString(),
  user:CUR||'guest',
  state:S,
  customDrills:getCustomDrills()
 };
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');
 a.href=url;
 a.download='sadak-backup-'+(CUR||'guest')+'-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.appendChild(a);
 a.click();
 document.body.removeChild(a);
 setTimeout(()=>URL.revokeObjectURL(url),1000);
 toast('تم تحميل النسخة الاحتياطية بنجاح ✓');
}
function importBackupJSON(input){
 const file=input&&input.files&&input.files[0];
 if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const parsed=JSON.parse(String(reader.result||''));
   const st=parsed.state||parsed;
   if(!st||typeof st!=='object')throw new Error('صيغة غير صالحة');
   S=st;
   normalize();
   save();
   if(Array.isArray(parsed.customDrills)){
    saveCustomDrills(parsed.customDrills);
    _drillsCache=null;
   }
   updateHome();renderEx();renderTrack();renderPlan();
   if(typeof renderMy==='function')renderMy();
   toast('تمت استعادة النسخة الاحتياطية بنجاح ✓');
  }catch(e){
   toast('تعذّر قراءة ملف النسخة الاحتياطية','bad');
  }finally{
   input.value='';
  }
 };
 reader.readAsText(file,'utf-8');
}
function deleteCustomDrill(id){
 const cust=getCustomDrills().filter(x=>x.id!==id);
 saveCustomDrills(cust);
 _drillsCache=null;
 window._exSortedCache=null;
 renderEx();
 if(typeof renderMy==='function')renderMy();
 toast('تم حذف التمرين المخصص');
}


/* ===== قراءة الصوت (TTS) والترجمة الفورية ===== */
let aiLastTrSource = '', aiTrTimer = null, aiTrBusy = false;

function aiSpeakText(text, langCode){
 const clean = (text || '').trim();
 if(!clean || clean.includes('سيظهر كلامك') || clean.includes('ستظهر الترجمة')){
  toast('لا يوجد نص للقراءة الصوتية بعد', 'bad');
  return;
 }
 if(!('speechSynthesis' in window)){
  toast('متصفحك لا يدعم القراءة الصوتية', 'bad');
  return;
 }
 try{
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const mapLang = { ar: 'ar-SA', en: 'en-US', fr: 'fr-FR', es: 'es-ES', de: 'de-DE', tr: 'tr-TR' };
  u.lang = mapLang[langCode] || langCode || 'ar-SA';
  u.rate = 0.98;
  window.speechSynthesis.speak(u);
  toast('جاري قراءة النص صوتيًا 🔊', 'ok');
 }catch(e){
  toast('تعذّرت القراءة الصوتية في هذا المتصفح', 'bad');
 }
}

async function sadakTranslateText(text, sourceLang, targetLang){
 const q = (text || '').trim();
 if(!q) return '';
 const src = (sourceLang || 'ar').split('-')[0].toLowerCase();
 const tgt = (targetLang || 'en').split('-')[0].toLowerCase();
 if(src === tgt) return q;

 try{
  const cfg = typeof loadAiCfg === 'function' ? loadAiCfg() : null;
  if(cfg && cfg.apiKey && cfg.alwaysOn !== false){
   const prompt = `Translate the following text from ${src} to ${tgt}. Return ONLY the translated text without notes or quotes:\n${q}`;
   if(cfg.provider === 'openai'){
    const ep = (cfg.endpoint || 'https://api.openai.com/v1/chat/completions').trim();
    const r = await fetch(ep, {
     method: 'POST',
     headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.apiKey },
     body: JSON.stringify({ model: cfg.model || 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], temperature: 0.2 })
    });
    if(r.ok){
     const j = await r.json();
     const out = j?.choices?.[0]?.message?.content?.trim();
     if(out) return out;
    }
   }else{
    const mod = cfg.model || 'gemini-2.5-flash';
    const base = (cfg.endpoint || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/$/, '');
    const r = await fetch(`${base}/models/${encodeURIComponent(mod)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`, {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2 } })
    });
    if(r.ok){
     const j = await r.json();
     const out = j?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
     if(out) return out;
    }
   }
  }
 }catch(e){}

 try{
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(src + '|' + tgt)}`;
  const res = await fetch(url);
  if(res.ok){
   const data = await res.json();
   const tr = data?.responseData?.translatedText;
   if(tr && !/MYMEMORY WARNING/i.test(tr)) return tr;
  }
 }catch(e){}

 return q;
}

async function aiTranslateNow(force){
 const box = $('aiTranslated');
 if(!box) return;
 const srcText = ((typeof aiFinal !== 'undefined' ? aiFinal : '') + ' ' + (typeof aiInterim !== 'undefined' ? aiInterim : '')).trim();
 if(!srcText){
  if(force) toast('تحدّث أولًا ليظهر نص يتم ترجمته', 'bad');
  return;
 }
 if(!force && srcText === aiLastTrSource) return;
 aiTrBusy = true;
 const srcLang = ($('aiLang') && $('aiLang').value) || 'ar-SA';
 const tgtLang = ($('aiTrLang') && $('aiTrLang').value) || 'en';
 box.classList.remove('mut');
 box.textContent = 'جاري الترجمة…';
 box.textContent = await sadakTranslateText(srcText, srcLang, tgtLang);
 aiLastTrSource = srcText;
 aiTrBusy = false;
}

async function aiTranslateManual(){
 const txt = ($('aiTxt') && $('aiTxt').value || '').trim();
 const out = $('aiManTrOut');
 if(!txt){ toast('اكتب أو الصق نصًا أولًا لترجمته', 'bad'); return; }
 if(!out) return;
 out.style.display = 'block';
 out.textContent = 'جاري الترجمة…';
 const srcLang = ($('aiLang') && $('aiLang').value) || 'ar-SA';
 const tgtLang = ($('aiTrLang') && $('aiTrLang').value) || 'en';
 const tr = await sadakTranslateText(txt, srcLang, tgtLang);
 out.innerHTML = `<strong>🌐 الترجمة (${tgtLang.toUpperCase()}):</strong><div style="margin-top:6px;color:var(--txt)">${esc(tr)}</div>`;
}
