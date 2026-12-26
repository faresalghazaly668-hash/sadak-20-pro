/* صفحة «تماريني»: ترشيح ديناميكي + سجل التمارين المكتملة ودرجاتها + تمارين متجددة */
function renderMy(){
 const box=$('myList');if(!box||!S)return;
 const allDrills=(typeof getAllDrills==='function'?getAllDrills():EXS);
 const drillMap=Object.fromEntries(allDrills.map(e=>[e.id,e]));

 /* سجل التمارين المكتملة ودرجاتها */
 const completedEntries=Object.entries(S.done||{}).filter(([,cnt])=>cnt>0).map(([id,cnt])=>{
  const dr=drillMap[id]||drillMap[id.replace(/^(gen_[a-z]+_)(\d+)$/,(m,p,n)=>p+((n-1)%3+1))]||{t:id,sk:'conf',d:3};
  const evs=(S.exEvals&&S.exEvals[id])||[];
  const last=evs.length?evs[evs.length-1].sc:null;
  const best=evs.length?Math.max(...evs.map(x=>x.sc)):null;
  const avgSc=evs.length?Math.round(evs.reduce((a,b)=>a+b.sc,0)/evs.length):null;
  return {id,cnt,dr,last,best,avgSc};
 });

 const completedCard=`<div class="card" style="margin-bottom:14px;border-color:rgba(73,221,180,.4)">
  <div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
   <h3>✅ التمارين المنجزة ودرجاتها</h3>
   <span class="tag ok">${completedEntries.length} تمرين مكتمل</span>
  </div>
  ${completedEntries.length?`<div style="margin-top:10px">${completedEntries.map(item=>{
   const scoreTxt=item.last!=null
    ?`<span class="tag pri">الدرجة: ${item.last}/100${item.best!=null&&item.best!==item.last?` · الأعلى ${item.best}`:''}</span>`
    :`<span class="tag">مكتمل (${item.cnt}×)</span>`;
   const certBtn=item.last!=null&&item.last>=60
    ?`<button type="button" class="btn sm ghost" onclick="if(window.openExCert)window.openExCert('${esc(item.dr.t)} (${item.last}/100)')">الشهادة 🏆</button>`:'';
   return `<div class="srow">
    <div><b>${esc(item.dr.t)}</b> <span class="mut">(${SKILLS[item.dr.sk]?SKILLS[item.dr.sk].s:''} · ${item.cnt}×)</span></div>
    <div class="row" style="gap:6px;align-items:center">${scoreTxt}${certBtn}<button type="button" class="btn sm" onclick="openEx('${item.id}')">إعادة</button></div>
   </div>`;
  }).join('')}</div>`:`<p class="mut" style="margin-top:8px">لم تُكمل أي تمرين بعد — ابدأ أي تمرين بالأسفل وستظهر نتيجته ودرجته هنا فورًا.</p>`}
 </div>`;

 const src=[S.ai,S.res].filter(Boolean).sort((a,b)=>b.when-a.when);
 if(!src.length){
  const starter=Object.keys(SKILLS).map(k=>{
   const drs=allDrills.filter(e=>e.sk===k).slice(0,2);
   return `<div class="card" style="margin-bottom:14px">
    <h3>${SKILLS[k].n}</h3>
    <p class="mut" style="margin-top:4px">${SKILLS[k].adv}</p>
    ${drs.map(e=>{
     const evs=(S.exEvals&&S.exEvals[e.id])||[];
     const scTag=evs.length?`<span class="tag pri">${evs[evs.length-1].sc}/100</span>`:'';
     return `<div class="srow"><span>${esc(e.t)}${S.done[e.id]?' ✓':''}</span><div class="row" style="gap:6px;align-items:center">${scTag}<span>${e.d} دقائق</span><button class="btn sm" onclick="openEx('${e.id}')">ابدأ التمرين</button></div></div>`;
    }).join('')}
   </div>`;
  }).join('');
  box.innerHTML=completedCard+`<div class="card" style="margin-bottom:14px;border-color:rgba(0,212,255,.4)">
   <h3>🎯 ابدأ التقييم لتخصيص ترشيحاتك بدقة</h3>
   <p class="mut" style="margin-top:6px">يمكنك البدء بأي تمرين الآن، وعند إتمام التقييم سنرتب التمارين ونرشّح الأنسب لنقاط ضعفك تلقائيًا.</p>
   <div class="ctl" style="margin-top:12px">
    <button class="btn" onclick="go('aieval')">تقييم AI الآن 🧠</button>
    <button class="btn ghost" onclick="go('assess')">التقييم الذكي ✨</button>
   </div>
  </div>`+starter;
  return;
 }
 const sc={};src.slice().reverse().forEach(r=>Object.assign(sc,r.scores));
 const all=Object.entries(sc).sort((a,b)=>a[1]-b[1]);
 const avgScore=Math.round(all.reduce((acc,[,v])=>acc+v,0)/all.length);
 const weakCount=all.filter(([,v])=>v<75).length;
 const totalDrillsCount=allDrills.length;
 const summaryCard=`<div class="card" style="margin-bottom:14px;border-color:rgba(0,212,255,.45)">
  <div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
   <div>
    <h3>🎯 التمارين المرشّحة لك حسب نتيجتك</h3>
    <p class="mut" style="margin-top:4px">المهارات الأقل تأتي أولًا بعدد تمارين أكبر، مع إتاحة بنك تمارين متجدد بلا حدود وإضافة تمارينك الخاصة.</p>
   </div>
   <div class="row" style="gap:8px">
    <span class="tag pri">متوسط نتيجتك: ${avgScore}/100</span>
    <span class="tag ok">مهارات بحاجة لتطوير: ${weakCount}</span>
   </div>
  </div>
 </div>`;

 const cards=all.map(([k,v])=>{
  const count=v<40?4:v<75?3:2;
  const list=allDrills.filter(e=>e.sk===k).slice(0,count);
  const badgeTxt=v<75?'مرشّح بأولوية عالية ★':'مرشّح للتطوير';
  return `<div class="card" style="margin-bottom:14px">
   <div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
    <h3>${SKILLS[k].n}: <span style="color:${lvl(v)[1]}">${v}/100</span> <span class="tag pri">${badgeTxt}</span></h3>
    <button class="btn sm ghost" onclick="setF('${k}');go('exer')">كل تمارين المهارة ←</button>
   </div>
   <p class="mut" style="margin-top:6px">${SKILLS[k].adv}</p>
   <div style="margin-top:8px">${list.map(e=>{
    const evs=(S.exEvals&&S.exEvals[e.id])||[];
    const scTag=evs.length?`<span class="tag pri">${evs[evs.length-1].sc}/100</span>`:'';
    return `<div class="srow"><span>${esc(e.t)}${S.done[e.id]?' ✓':''}</span><div class="row" style="gap:6px;align-items:center">${scTag}<span>${e.d} دقائق</span><button class="btn sm" onclick="openEx('${e.id}')">ابدأ التمرين</button></div></div>`;
   }).join('')}</div>
  </div>`;
 }).join('');

 box.innerHTML=completedCard+summaryCard+cards;
}

function buildPlan(){
 const allDrills=(typeof getAllDrills==='function'?getAllDrills():EXS);
 const latest=S.ai||S.res||null;
 const refScores=(S.ai&&S.ai.scores)||(S.res&&S.res.scores)||(S.first&&S.first.scores)||null;
 if(!refScores)return PLAN;

 const order=Object.keys(SKILLS).sort((a,b)=>(refScores[a]??75)-(refScores[b]??75));
 const base=PLAN.flatMap(w=>w.ts);
 const tasksForSkill=(k,extraOffset=0)=>{
  const v=refScores[k]??75;
  const n=v<40?3:v<75?2:1;
  const d=v<40?2:v<75?1:1;
  const baseTasks=base.filter(t=>t.s===k).slice(0,n);
  const skillDrills=allDrills.filter(e=>e.sk===k);
  const picked=skillDrills.slice(extraOffset,extraOffset+d).map(e=>({
   id:'p_'+e.id,
   s:k,
   t:`تمرين عملي (${e.d} د): ${e.t}`
  }));
  return [...baseTasks, ...picked];
 };

 const w1=[...tasksForSkill(order[0],0), ...tasksForSkill(order[1],0).slice(0,2)];
 const w2=[...tasksForSkill(order[1],1), ...tasksForSkill(order[2],0).slice(0,2)];
 const w3=[...tasksForSkill(order[2],1), ...tasksForSkill(order[3],0).slice(0,2)];
 const w4=[...tasksForSkill(order[3],1), ...tasksForSkill(order[4],0)];
 if(!w4.some(t=>t.id==='w4d')){
  const fin=base.find(t=>t.id==='w4d');
  if(fin)w4.push(fin);
 }

 const weeks=[w1,w2,w3,w4];
 return weeks.map((ts,i)=>({
  ts,
  t:i<3
   ?`الأسبوع ${i+1} · تركيز على ${SKILLS[order[i]].n} (${refScores[order[i]]??75}/100)`
   :`الأسبوع ${i+1} · التكامل والأداء الحقيقي${latest?' (محدّث حسب نتيجتك)':''}`
 }));
}
