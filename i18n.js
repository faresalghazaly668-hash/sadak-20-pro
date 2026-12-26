/* ترجمات المحتوى: تُربط بنفس ترتيب المصفوفات في script.js */
(()=>{
const E=window.ITQ_EN={};
E['صَدَاك']='Sadak';E['صوتك يترك أثرًا']='Your voice leaves a mark';
const map=(ar,en)=>ar.forEach((a,i)=>{if(en[i])E[a]=en[i]});
const L=s=>s.split('|');
map(QUESTIONS.map(q=>q.t),L("I can speak to an audience without nerves muddling my words|I feel in control just before presenting|I stay calm with questions and interruptions|I stand and move steadily without fidgeting|I use natural hand gestures that stress my points|My voice is clear to everyone without strain|I vary tone and speed and avoid monotony|I spread my gaze across the whole audience|I look at listeners, not at paper or the floor|I plan clear points before speaking|My talk has an opening, body and ending|I keep to time without padding or cutting"));
map(Object.values(SKILLS).map(s=>s.adv),L("Start with short talks to one person, then add people. Use 4-7-8 breathing before each talk.|Practise an open stance, shoulders back and feet shoulder-width. Give each idea a gesture instead of fidgeting.|Read aloud daily, record yourself, and practise short pauses and changes of pace and tone.|Pick three points in the room and move your gaze between them every sentence or two.|Use PREP: point, reason, real example, then restate the point in one strong sentence."));
map(Object.values(SKILLS).map(s=>s.s),L("Confidence|Body|Voice|Eyes|Content"));
map(EXS.map(e=>e.dsc),L("A breathing technique to lower nerves before going up.|Gradual exposure that builds confidence step by step.|Body language that helps you feel in control.|See your body as the audience does.|Every idea gets a movement that supports it.|Make your voice and rhythm more flexible.|Silence is a powerful tool.|Treat the audience as three zones.|Connect before you make a sound.|A strong structure for any answer or idea.|Build a full talk in minutes."));
const steps=[
"Sit or stand with a straight back|Inhale through the nose for 4 seconds|Hold for 7 seconds|Exhale slowly through the mouth for 8 seconds|Repeat 5 times",
"Plan a one-minute talk|Give it to one person|Repeat it to 3 people|Record yourself and watch|Notice how your nerves change",
"Stand with chest open, hands on hips|Raise your head and look ahead|Hold for two minutes|Breathe deeply|Enter the speaking situation in the same posture",
"Stand at a mirror or use the camera studio|Speak for 3 minutes on any topic|Watch your hands: are they hidden?|Correct fidgeting and twisting|Try again with an open stance",
"Pick a talk with 5 ideas|Give each idea a different gesture|Make gestures wide and clear|Rest your hands when you pause|Record and compare first and last tries",
"Pick a paragraph from a book|Read it at normal speed|Reread slowly with pauses|Stress key sentences|Record and listen",
"State an idea, then stop for two seconds|Resist filling the silence|Pause before the key point|Notice the listener’s attention rise|Repeat with 5 ideas",
"Imagine right, centre and left zones|Finish a full sentence with each|Do not sweep your eyes quickly|Hold each look 3-5 seconds|Speak for two minutes, alternating",
"Picture your audience|Look at one point for a second before speaking|Start your first sentence looking ahead|Do not start looking at the floor|Repeat 5 times",
"State your point|Give the reason|Give a real example|Restate the point|Apply it to 3 ideas",
"Pick a topic|Write a catchy opening line|Sketch 3 main points|End with a call to action|Deliver it without notes"];
EXS.forEach((e,i)=>map(e.st,L(steps[i])));
map(PLAN.map(w=>w.t),L("Week 1: basics and confidence|Week 2: voice and rhythm|Week 3: body and eye contact|Week 4: real performance"));
map(PLAN.flatMap(w=>w.ts.map(t=>t.t)),L("4-7-8 breathing before each session|Power pose for two minutes each morning|Speak at a mirror for 3 minutes|Record a 60-second self-introduction|Read aloud with varied tone (5 minutes)|Pause two seconds after each idea|Record twice and compare tone|Two-minute talk using PREP|Use the three-point rule in daily talk|Link each idea to a gesture|Talk to 3 people with mindful eye contact|Speak 3 minutes to a friend or relative|Daily 60-second impromptu|Record a full 5-minute talk in the studio|Review it and note 3 improvements|Give a real talk to a group"));
[1,2,3,4].forEach(i=>E['الأسبوع '+i]='Week '+i);E['التكامل والأداء الحقيقي']='Real performance';
map(TOPICS,L("Lifelong learning|Technology and our relationships|Why do we read?|The power of small habits|How travel changes us|Why failure matters|Time management: real or illusion?|AI and the future|Teamwork|Everyday creativity|Our duty to the environment|Real leadership|The power of saying no|A true friend|Ambition versus contentment|Student mental health"));
map(EVDIMS.map(d=>d.n),L("Confidence and calm|Voice clarity and tone|Body language|Organization"));
map(EVSCALE,L("Weak|Fair|Good|Very good|Excellent"));
map(DAYS,L("Sun|Mon|Tue|Wed|Thu|Fri|Sat"));
const adv={conf:["Nerves still got in the way. Try 4-7-8 breathing and start with one listener.","You are on the right track. Try a bigger audience or a longer talk.","Excellent confidence. Keep your pre-talk routine."],
voice:["Your voice needs practice. Read aloud 5 minutes daily and record it.","Fair tone. A two-second pause after each idea helps clarity.","Excellent clarity and tone."],
body:["Try the mirror drill and give each idea a gesture.","Good body language. One deliberate gesture per big idea adds presence.","Well-balanced movement. Keep it up."],
org:["Structure was weak this time. Use PREP before you speak.","Good structure. Write 3 main points before each try.","Excellent organization. Try harder drills."]};
for(const k in adv){const a=EVADV[k];map([a.lo[0],a.md[0],a.hi],adv[k])}
[["منصة تدريب متكاملة: تقييم ذاتي وتحليل آلي للكلام المنطوق، تمارين عملية لكل مهارة مع تقييم بعد كل تمرين، استوديو كاميرا لمؤشرات الحركة، وخطة تدريب تتابع تقدمك خطوة بخطوة — وبياناتك محفوظة على جهازك.","A full training platform: self-check, speech analysis, drills with ratings, a camera studio and a progress plan. Your data stays on your device."],
["1 · قيّم نفسك","1. Assess yourself"],["2 · اعرف نقاط ضعفك","2. Find weak spots"],["3 · تدرّب وقيّم","3. Practise and rate"],["4 · اتبع خطتك","4. Follow your plan"],
["أجب عن 12 سؤالًا، أو جرّب تقييم AI الحقيقي الذي يحلل خطابك المنطوق كلمة كلمة.","Answer 12 questions, or let the AI review analyze your speech."],
["درجة لكل مهارة (سرعة، حشو، هيكلة، حركة، نظر) مع نصيحة وتمرين جاهز لكل ملاحظة.","A score per skill, with advice and a drill for each note."],
["بعد كل تمرين تقييم سريع لأدائك يولّد نصائح ويقترح تمرينك التالي، ويُحفظ في متابعتك.","Rate each drill to get tips and your next exercise."],
["خطة 4 أسابيع تتكيف مع نتائج تقييمك، مع متابعة إحصائياتك وتقدمك اليومي.","A 4-week plan that adapts to your results."],
["لكل مهارة تمارينها الخاصة — اضغط \"ابدأ\" ليفتح التمرين مع مؤقّت وخطوات موجّهة، وبعد الإنهاء مباشرة تقييم لأدائك.","Each skill has drills with a timer and guided steps, followed by a rating."],
["موضوع عشوائي + 15 ثانية تحضير + 60 ثانية كلام. أشهر تمرين لخطباء المحترفين — وبعده تقييم فوري لأدائك.","A random topic, 15 seconds to prepare, 60 seconds to speak, then a rating."],
["اضغط \"موضوع جديد\" لبدء التحدي","Press New topic to start"],["ابدأ التحضير","Start preparing"],["ابدأ التحضير (15ث)","Prepare (15s)"],["افتح الكاميرا أثناء التحدث 🎥","Open camera while speaking 🎥"],
["الفصحى","Standard Arabic"],["المصري","Egyptian Arabic"],["لهجة التعرف الصوتي:","Speech dialect:"],["ثبات النظر","Gaze"],["مستواك الحالي","Your level"],["تحدي اليوم","Daily challenge"],["احفظ التقييم ✔","Save rating ✔"],["تخطي","Skip"],["تقييم ما بعد التدريب","Rate your practice"],["ابدأ التحدي","Start"],["مستوى الحركة (تحليل لحظي)","Movement level"],["جمود","Still"],["متوازن","Balanced"],["مبالغة","Too much"],["سجّل حشوًا +1","Filler +1"],["كلمة حشو","fillers"],["دقيقة","minutes"],["دقائق","minutes"]].forEach(([a,b])=>E[a]=b);E['تكلّم أمام الكاميرا، وتقييم AI يحلل خطابك المنطوق كلمة كلمة.']='Speak on camera and the AI review analyzes your speech word by word.';E['منصة تدريب متكاملة: تحليل آلي للكلام المنطوق، تمارين عملية لكل مهارة مع تقييم بعد كل تمرين، استوديو كاميرا لمؤشرات الحركة، وخطة تدريب تتابع تقدمك خطوة بخطوة — وبياناتك محفوظة على جهازك.']='A full training platform: speech analysis, drills with ratings, a camera studio and a progress plan. Your data stays on your device.';
})();
