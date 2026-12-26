/* ITQAN - Motion & Delight enhancement layer. No dependencies. */
(()=>{
 'use strict';
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const add=(tag,attrs={},parent=document.body)=>{const e=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>k==='text'?e.textContent=v:e.setAttribute(k,v));parent.appendChild(e);return e};
 const progress=add('div',{id:'scrollProgress'});
 const glow=add('div',{id:'pointerGlow'});
 const confettiLayer=add('div',{id:'celebration'});
 let scrollTick=false;
 const updateScroll=()=>{const d=document.documentElement;const max=d.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';scrollTick=false};
 addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(updateScroll);scrollTick=true}},{passive:true});
 updateScroll();
 if(!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches){
  let gx=innerWidth/2,gy=innerHeight/2,px=gx,py=gy;
  addEventListener('pointermove',e=>{gx=e.clientX;gy=e.clientY},{passive:true});
  const move=()=>{px+=(gx-px)*.12;py+=(gy-py)*.12;glow.style.left=px+'px';glow.style.top=py+'px';requestAnimationFrame(move)};move();
 }
 // Reveal elements progressively as they enter the viewport.
 const revealTargets=()=>$$('.view.on .hero,.view.on h2,.view.on .card,.view.on .stat,.view.on .excard,.view.on .wk,.view.on .q,.view.on .g3 > *, .view.on .g4 > *');
 let observer;
 const setupReveal=()=>{
  if(observer)observer.disconnect();
  document.body.classList.add('reveal-ready');
  const targets=revealTargets();
  targets.forEach((el,i)=>{if(!el.classList.contains('reveal'))el.classList.add('reveal');el.style.transitionDelay=Math.min(i%5,4)*65+'ms'});
  if(!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('visible'));return;}
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});
  targets.forEach(el=>observer.observe(el));
 };
 setupReveal();
 const views=$$('.view');
 const viewObserver=new MutationObserver(()=>{requestAnimationFrame(setupReveal);});
 views.forEach(v=>viewObserver.observe(v,{attributes:true,attributeFilter:['class']}));
 // Re-observe cards generated later by the app.
 const contentObserver=new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&(n.matches('.card,.stat,.q')||n.querySelector('.card,.stat,.q')))))requestAnimationFrame(setupReveal)});
 const main=$('main');if(main)contentObserver.observe(main,{childList:true,subtree:true});
 // Button ripple feedback.
 document.addEventListener('click',e=>{
  const b=e.target.closest('.btn,.nv,.chip,.opt');if(!b||reduce)return;
  const rect=b.getBoundingClientRect(),size=Math.max(rect.width,rect.height)*1.25;
  const dot=document.createElement('i');dot.className='ripple';dot.style.width=dot.style.height=size+'px';dot.style.left=(e.clientX-rect.left-size/2)+'px';dot.style.top=(e.clientY-rect.top-size/2)+'px';b.appendChild(dot);setTimeout(()=>dot.remove(),700);
 });
 // Gentle 3D tilt on larger screens only.
 if(!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.addEventListener('pointermove',e=>{
   const c=e.target.closest('.view.on .card,.view.on .stat,.view.on .excard');
   if(!c||c.dataset.tilt==='off')return;
   const r=c.getBoundingClientRect();if(r.width>innerWidth*.8)return;
   const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform=`perspective(900px) rotateX(${-y*2.1}deg) rotateY(${x*2.1}deg) translateY(-2px)`;
  },{passive:true});
  document.addEventListener('pointerout',e=>{const c=e.target.closest('.view .card,.view .stat,.view .excard');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
 }
 // Celebration and achievement toast.
 let lastCelebrate=0;
 window.itqanCelebrate=(message='إنجاز جديد! أحسنت، استمر في التقدم 🌟')=>{
  const now=Date.now();if(now-lastCelebrate<1200)return;lastCelebrate=now;
  if(!reduce){
   const colors=['#8b5cf6','#36c8f4','#f6c86b','#49ddb4','#f18bc7'];
   for(let i=0;i<75;i++){const p=document.createElement('i');p.className='confetti-piece';p.style.left=Math.random()*100+'%';p.style.background=colors[i%colors.length];p.style.setProperty('--fall',(1.7+Math.random()*1.7)+'s');p.style.setProperty('--drift',((Math.random()-.5)*260)+'px');p.style.setProperty('--spin',(360+Math.random()*900)+'deg');p.style.setProperty('--rot',Math.random()*180+'deg');confettiLayer.appendChild(p);setTimeout(()=>p.remove(),3800)}
  }
  const pop=document.createElement('div');pop.className='achievement-pop';pop.innerHTML='<span class="medal">🏆</span><span></span>';pop.lastElementChild.textContent=message;document.body.appendChild(pop);setTimeout(()=>{pop.style.transition='.4s';pop.style.opacity='0';pop.style.transform='translateY(15px)';setTimeout(()=>pop.remove(),450)},3200);
 };
 document.addEventListener('sd:evalSaved',()=>window.itqanCelebrate('تم تسجيل إنجازك! خطوة جديدة نحو خطابة أقوى 💜'));
 // Tiny UX polish: announce section change accessibly and reset scroll.
 const nav=$$('nav [data-view]');
 nav.forEach(n=>n.addEventListener('click',()=>{setTimeout(()=>{window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});setupReveal()},80)}));
 // Add a calm, rotating micro-motivation in footer without taking over the interface.
 const footer=$('footer .wrap');
 if(footer){const tip=add('div',{text:'كل دقيقة تدريب تقرّبك من نسخة أكثر ثقة وتأثيرًا منك.'},footer);tip.style.cssText='margin-top:9px;color:#a99af5;font-size:12px;opacity:.88'}
})();


 // إضافات أنيميشن تفاعلية إضافية: وميض مؤشر البث المباشر وتحديث الظهور عند التفاعل
 (()=>{
  const stylePulse = document.createElement('style');
  stylePulse.textContent = `
   @keyframes liveDotPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(57, 217, 174, 0.55); }
    70% { box-shadow: 0 0 0 8px rgba(57, 217, 174, 0); }
   }
   #aiHeaderLiveTag.tag.ok {
    animation: liveDotPulse 2.4s infinite;
   }
  `;
  document.head.appendChild(stylePulse);
 })();
