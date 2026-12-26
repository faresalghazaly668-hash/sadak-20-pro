/* شهادة تقدير محسّنة بتصميم راقٍ باسم المستخدم بعد كل إنجاز */
(()=>{
function certificate(title, onAfterClose){
 const evRes=document.getElementById('evResult');
 const aiRep=document.getElementById('aiReport');
 const sumOut=document.getElementById('sumOut');
 const hasAnyActivity=(typeof S!=='undefined'&&!!S&&((S.ses&&S.ses.length>0)||Object.keys(S.done||{}).length>0||!!S.ai||!!S.res));
 const hasVisibleResult=
  hasAnyActivity||
  (evRes&&evRes.offsetParent!==null&&evRes.innerHTML.trim().length>0)||
  (aiRep&&aiRep.offsetParent!==null&&aiRep.innerHTML.trim().length>0)||
  (sumOut&&sumOut.offsetParent!==null&&sumOut.innerHTML.trim().length>0);
 if(!hasVisibleResult){
  setTimeout(()=>certificate(title, onAfterClose),250);
  return;
 }
 const en=document.documentElement.lang==='en';
 const name=CUR==='guest'?(en?'Guest':'زائر'):((loadUsers()[CUR]||{}).n||CUR);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.getElementById('cert')?.remove();
 const m=document.createElement('div');m.id='cert';
 m.innerHTML=`<canvas width="1200" height="850" role="img"></canvas><div class="ctl"><button type="button" class="btn" disabled>${en?'Download':'تحميل الشهادة'}</button><button type="button" class="btn ghost">${en?'Close':'إغلاق'}</button></div>`;
 const c=m.querySelector('canvas'),x=c.getContext('2d'),[dl,cl]=m.querySelectorAll('button');
 c.setAttribute('aria-label',(en?'Certificate: ':'شهادة تقدير: ')+name+' — '+title);
 cl.onclick=()=>{m.remove();if(typeof onAfterClose==='function')onAfterClose();};
 dl.onclick=()=>{const a=document.createElement('a');a.download='sadak-certificate.png';a.href=c.toDataURL('image/png');a.click()};
 document.body.append(m);
 const ease=(t,s,d=.65)=>{const k=Math.max(0,Math.min(1,(t-s)/d));return 1-Math.pow(1-k,3)};
 const gold=x.createLinearGradient(160,80,1040,780);
 [[0,'#b5862c'],[.28,'#fae5a6'],[.52,'#d4a442'],[.78,'#fff2c2'],[1,'#b5862c']].forEach(s=>gold.addColorStop(...s));
 const cyan=x.createLinearGradient(300,0,900,0);
 [[0,'rgba(54,200,244,0)'],[.5,'rgba(54,200,244,.55)'],[1,'rgba(54,200,244,0)']].forEach(s=>cyan.addColorStop(...s));

 function text(t,y,size,color,k,w=700){
  x.globalAlpha=k;x.fillStyle=color;
  x.font=`${w} ${size}px "Amiri", "Traditional Arabic", Tahoma, serif`;
  x.fillText(t,600,y+(1-k)*20,960);
  x.globalAlpha=1;
 }
 function typeName(t){
  const k=Math.max(0,Math.min(1,(t-1.4)/1.4));if(!k)return;
  x.save();x.font='700 84px "Amiri", "Traditional Arabic", Tahoma, serif';
  const w=Math.min(x.measureText(name).width,920),shown=(w+28)*k,left=en?600-w/2-14:600+w/2+14-shown;
  x.beginPath();x.rect(left,325,shown,145);x.clip();
  x.fillStyle='#ffffff';x.shadowColor='rgba(250,229,166,.35)';x.shadowBlur=16;
  x.fillText(name,600,432,920);x.restore();
  if(k<1){x.fillStyle='#fae5a6';x.beginPath();x.arc(en?left+shown:left,432,6,0,7);x.fill()}
 }
 function draw(t){
  const bg=x.createRadialGradient(600,380,80,600,425,820);
  bg.addColorStop(0,'#1b2458');bg.addColorStop(.65,'#0e1330');bg.addColorStop(1,'#070a1b');
  x.fillStyle=bg;x.fillRect(0,0,1200,850);

  /* بطاقة داخلية راقية */
  x.fillStyle='rgba(255,255,255,.025)';
  x.fillRect(68,68,1064,714);

  x.direction=en?'ltr':'rtl';x.textAlign='center';x.textBaseline='alphabetic';
  const b=ease(t,0,1.2);
  x.strokeStyle=gold;
  x.lineWidth=7;x.setLineDash([2200*b,2200]);x.strokeRect(34,34,1132,782);
  x.lineWidth=2;x.strokeRect(54,54,1092,742);
  x.setLineDash([]);

  /* زخارف الزوايا */
  [[66,66,1,1],[1134,66,-1,1],[66,784,1,-1],[1134,784,-1,-1]].forEach(([px,py,sx,sy])=>{
   x.globalAlpha=b;x.strokeStyle=gold;x.lineWidth=3;
   [34,62,90].forEach(r=>{
    x.beginPath();
    x.moveTo(px+sx*r,py);
    x.quadraticCurveTo(px+sx*10,py+sy*10,px,py+sy*r);
    x.stroke();
   });
  });
  x.globalAlpha=1;

  /* شارة المنصة وخط فاصل */
  text(en?'SADAK ACADEMY · CERTIFICATE':'منصّة صَدَاك للتدريب الخطابي',132,34,'#9fe8ff',ease(t,.35),700);
  text(en?'Certificate of Excellence':'شهادة إتمام وتميّز',220,74,gold,ease(t,.65),700);

  const l=ease(t,.9,1.2)*260;
  x.fillStyle=cyan;x.fillRect(600-l,252,l*2,2);

  text(en?'This certificate is proudly awarded to':'تُمنح هذه الشهادة بكل تقدير إلى',315,30,'#c6d0f5',ease(t,1.1),400);
  typeName(t);

  const u=ease(t,2.6,.7)*310;
  x.fillStyle=gold;x.fillRect(600-u,462,u*2,3);

  text(en?'For successfully completing':'وذلك لإتمامه بنجاح',522,30,'#c6d0f5',ease(t,2.85),400);
  text(title,585,46,gold,ease(t,3.05),700);

  /* ختم ذهبي أنيق */
  const s=ease(t,3.4,.55);
  if(s){
   x.save();x.translate(600,702);x.scale(1.35-.35*s,1.35-.35*s);x.globalAlpha=s;
   x.fillStyle=gold;
   x.beginPath();x.moveTo(-36,28);x.lineTo(-50,96);x.lineTo(-26,82);x.lineTo(-8,98);x.lineTo(0,42);x.lineTo(8,98);x.lineTo(26,82);x.lineTo(50,96);x.lineTo(36,28);x.fill();
   x.beginPath();for(let i=0;i<40;i++){const a=i*Math.PI/20,r=i%2?50:57;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();
   x.fillStyle='#0e1436';x.beginPath();x.arc(0,0,41,0,7);x.fill();
   x.strokeStyle=gold;x.lineWidth=2;x.beginPath();x.arc(0,0,35,0,7);x.stroke();
   x.fillStyle=gold;x.font='46px serif';x.textBaseline='middle';x.fillText('★',0,2);
   x.restore();
  }
  x.textBaseline='alphabetic';

  const date=new Date().toLocaleDateString(en?'en-GB':'ar-EG',{year:'numeric',month:'long',day:'numeric'});
  x.fillStyle='#c6d0f5';x.globalAlpha=ease(t,3.6);x.font='26px Tahoma';
  x.fillText(date,245,732);
  x.fillText(en?'Sadak Training Team':'إدارة منصّة صَدَاك',955,732);
  x.globalAlpha=1;

  if(t>3.9&&t<5.0){
   const p=-280+(t-3.9)*1400,g=x.createLinearGradient(p,0,p+200,110);
   g.addColorStop(0,'rgba(255,255,255,0)');
   g.addColorStop(.5,'rgba(255,255,255,.16)');
   g.addColorStop(1,'rgba(255,255,255,0)');
   x.fillStyle=g;x.fillRect(0,0,1200,850);
  }
 }
 function confetti(){
  const colors=['#fae5a6','#8b5cf6','#36c8f4','#49ddb4'];
  for(let i=0;i<45;i++){
   const p=document.createElement('i');p.className='confetti-piece';
   p.style.left=Math.random()*100+'%';
   p.style.background=colors[i%colors.length];
   p.style.setProperty('--fall',1.7+Math.random()*1.3+'s');
   p.style.setProperty('--drift',((Math.random()-.5)*220)+'px');
   p.style.setProperty('--spin',(360+Math.random()*700)+'deg');
   m.append(p);setTimeout(()=>p.remove(),3200);
  }
 }
 const done=()=>{draw(5.5);dl.disabled=false};
 if(still){done();return}
 let t0,party=false;
 (function frame(now){
  if(!m.isConnected)return;
  t0??=now||performance.now();const t=((now||t0)-t0)/1000;
  draw(t);if(t>3.5&&!party){party=true;confetti()}
  t<5.1?requestAnimationFrame(frame):done();
 })();
}
document.addEventListener('sd:camDone',({detail:{bs,es,away}})=>{
 if(away||bs==null||es==null||(bs+es)/2<60)return;
 certificate(document.documentElement.lang==='en'?'the camera session':'تدريب الكاميرا');
});
document.addEventListener('sd:aiDone',({detail})=>{
 if(detail.silent||!S.ai||!S.ai.metrics)return;
 const m=S.ai.metrics;
 if(S.ai.overall<60||(!m.spoke&&m.src!=='تحليل نص مُدخل'))return;
 certificate(document.documentElement.lang==='en'?'the speech review':'تقييم الخطاب');
});
document.addEventListener('sd:afterLogoCert',({detail})=>{
 if(!detail)return;
 const doneMsg=detail.msg||(`تم إتمام المهمة: ${detail.title||'تمرين تدريبي'}${detail.sc!=null?' ('+detail.sc+'/100)':''}`);
 if(detail.sc!=null && detail.sc<60){
  document.dispatchEvent(new CustomEvent('sd:afterLogoDoneMsg',{detail:{...detail,msg:doneMsg}}));
  return;
 }
 certificate((detail.title||'تمرين تدريبي')+' ('+(detail.sc??90)+'/100)', ()=>{
  document.dispatchEvent(new CustomEvent('sd:afterLogoDoneMsg',{detail:{...detail,msg:doneMsg}}));
 });
});
window.openExCert=function(title){
 certificate(title||'تمرين تدريبي');
};
})();
