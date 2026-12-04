const LIB={
 gym:{squat:['Back squat','Leg press'],hinge:['Deadlift','Romanian deadlift'],push:['Bench press','Overhead press'],pull:['Lat pulldown','Seated cable row'],single:['Walking lunge','Step-up'],core:['Cable crunch','Farmer carry']},
 home:{squat:['Goblet squat','Dumbbell front squat'],hinge:['Dumbbell RDL','Single-leg RDL'],push:['Dumbbell floor press','Dumbbell shoulder press'],pull:['One-arm row','Bent-over row'],single:['Split squat','Reverse lunge'],core:['Suitcase carry','Dead bug']},
 none:{squat:['Bodyweight squat','Pause squat'],hinge:['Glute bridge','Single-leg bridge'],push:['Push-up','Pike push-up'],pull:['Towel row on a door','Superman hold'],single:['Reverse lunge','Step-up on a stair'],core:['Plank','Side plank']}
};
const DOSE={
 strong:{main:'4 × 5',acc:'3 × 8',note:'Heavy and slow. Stop each set with 2 good reps left.',finish:null},
 lean:{main:'3 × 10',acc:'3 × 12',note:'Short rests, 45 seconds. Sweat is fine, failing reps is not.',finish:['Finisher','10 min: 30s on, 30s off']},
 pain:{main:'3 × 8, slow',acc:'2 × 10',note:'Three seconds down on every rep. Nothing should hurt above a 3 out of 10.',finish:['Mobility','Hips and upper back, 8 min']}
};
const SESS=[
 {t:'Squat + push',k:['squat','push','pull','core'],i:[0,0,0,0]},
 {t:'Hinge + pull',k:['hinge','pull','single','core'],i:[0,1,0,1]},
 {t:'Legs + shoulders',k:['single','push','hinge','core'],i:[1,1,1,0]},
 {t:'Full body, lighter',k:['squat','pull','push','core'],i:[1,0,0,1]}
];
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const PICK={2:[1,4],3:[0,2,4],4:[0,1,3,5]};
const GOAL={strong:'get stronger',lean:'lose fat',pain:'move without pain'};
const PLACE={gym:'in a gym',home:'at home with dumbbells',none:'with no equipment'};
const A={};const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const qs=[...document.querySelectorAll('.q')];
qs.forEach((q,i)=>{ if(i>0)q.classList.add('locked');
 q.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  q.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  A[q.dataset.q]=b.dataset.v;q.classList.add('done');
  const next=qs[i+1];
  if(next){next.classList.remove('locked');if(!next.classList.contains('done'))setTimeout(()=>next.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'}),250)}
  if(qs.every(x=>x.classList.contains('done')))setTimeout(draw,350);
 });
 q.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));
});
function build(){
 const L=LIB[A.place],D=DOSE[A.goal],on=PICK[A.days];
 return DAYS.map((d,i)=>{const n=on.indexOf(i);
  if(n<0){const walk=(i===6)?'Full rest. Sleep 8 hours.':(A.goal==='lean'?'Walk 8,000 steps.':'Walk 30 minutes, easy.');return{d,rest:walk}}
  const s=SESS[n];const ex=s.k.map((k,j)=>[L[k][s.i[j]],j===0?D.main:k==='core'?'3 rounds':D.acc]);
  if(D.finish)ex.push(D.finish);return{d,t:s.t,ex}});
}
function draw(){
 const plan=build(),wrap=$('#weekWrap'),list=$('#week');
 $('#steps').hidden=true;wrap.hidden=false;
 $('#weekTitle').textContent=`Your first week: ${A.days} sessions to ${GOAL[A.goal]}`;
 $('#weekNote').textContent=DOSE[A.goal].note;
 list.innerHTML=plan.map(p=>p.rest?`<li class="day rest-day"><h3>${p.d}</h3><p class="rest">${p.rest}</p></li>`:
  `<li class="day train"><svg class="ring" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" rx="10"/></svg><h3>${p.d}</h3><div class="t-wrap"><span class="title">${p.t}</span></div><ul>${p.ex.map(([n,r])=>`<li><b>${n}</b><span>${r}</span></li>`).join('')}</ul></li>`).join('');
 wrap.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
 [...list.children].forEach((li,i)=>{const r=li.querySelector('.ring rect');
  if(r){const b=li.getBoundingClientRect();li.style.setProperty('--len',2*(b.width+b.height))}
  li.querySelectorAll('li').forEach((x,j)=>x.style.transitionDelay=(.25+j*.12)+'s');
  setTimeout(()=>li.classList.add('drawn'),reduce?0:300+i*220)});
 const lines=plan.filter(p=>!p.rest).map(p=>`${p.d}: ${p.t}`).join('\n');
 const msg=`Hi Coach Tolu, I drew my first week on your site.\nGoal: ${GOAL[A.goal]}\n${A.days} days a week, ${PLACE[A.place]}\n${lines}\nCan we book the free 20-minute call?`;
 $('#book').href='https://wa.me/?text='+encodeURIComponent(msg);
}
$('#again').addEventListener('click',()=>{$('#weekWrap').hidden=true;$('#steps').hidden=false;$('#plan').scrollIntoView({behavior:reduce?'auto':'smooth'})});
