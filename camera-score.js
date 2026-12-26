/* تقييم الكاميرا: تتبع الوجه بـ MediaPipe + درجات الجسد والنظر */
window.CamScore=(()=>{
 const BASE='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
 const MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
 let fl=null,loading=null;
 const load=()=>loading||(loading=(async()=>{
  try{
   const m=await import(BASE+'/vision_bundle.mjs');
   const files=await m.FilesetResolver.forVisionTasks(BASE+'/wasm');
   fl=await m.FaceLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:MODEL},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true});
  }catch(e){loading=null;console.warn('face model',e)}
 })());
 /* 1 ينظر للكاميرا، 0 لا، null النموذج غير جاهز */
 function look(video){
  if(!fl||!video.videoWidth)return null;
  const r=fl.detectForVideo(video,performance.now()),p=r.faceLandmarks&&r.faceLandmarks[0];
  if(!p)return 0;
  const yaw=(p[1].x-p[234].x)/(p[454].x-p[234].x);
  const pitch=(p[1].y-p[10].y)/(p[152].y-p[10].y);
  const b={};((r.faceBlendshapes[0]||{}).categories||[]).forEach(c=>b[c.categoryName]=c.score);
  const away=['eyeLookOutLeft','eyeLookOutRight','eyeLookInLeft','eyeLookInRight','eyeLookDownLeft','eyeLookDownRight'].some(k=>b[k]>0.6);
  return yaw>0.36&&yaw<0.64&&pitch>0.42&&pitch<0.74&&!away?1:0;
 }
 const MIN=25; /* نحو 10 ثوانٍ من العينات */
 function body(samples){
  if(samples.length<MIN)return null;
  const m=samples.reduce((a,b)=>a+b,0)/samples.length;
  /* أفضل حركة حول 3.5، وتقل الدرجة تدريجيًا كلما ابتعدت */
  return Math.round(Math.max(30,97-Math.abs(Math.log(Math.max(m,.05)/3.5))*24));
 }
 function eye(samples){
  if(samples.length<MIN)return null;
  return Math.round(Math.max(20,Math.min(95,samples.reduce((a,b)=>a+b,0)/samples.length*100)));
 }
 return{load,look,body,eye};
})();
