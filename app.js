'use strict';
const expertise = [
  ['UI / UX & interaction','Frontend Development','At NCTE I built a multi-page site with mobile navigation, a testimonial carousel and reusable layouts.'],
  ['API & architecture','Backend Development','I use FastAPI and Flask to validate form inputs, run predictions and connect web interfaces to Python services.'],
  ['Intelligence & ML','Machine Learning','I’m learning how to prepare data, compare models and explain predictions through projects on housing and employee attrition.'],
  ['Tools & cloud','Cloud & Deployment','I’ve deployed web apps and prediction APIs on Render, explored Azure through an internship and published this portfolio on GitHub Pages.']
];
const skills = [
  ['UI / Interaction','Frontend Engineering','I build responsive interfaces and experiment with how navigation and animation feel on different screens.',['React','JavaScript','Tailwind CSS','HTML','CSS']],
  ['Architecture','Backend & Databases','I connect browser forms to APIs that validate requests, run Python code and return structured results.',['FastAPI','Flask','Node.js','Express','SQL','MongoDB']],
  ['Intelligence','Machine Learning','I’m learning to build prediction pipelines from raw data and compare how different models perform.',['Python','scikit-learn','Pandas','NumPy']],
  ['Infrastructure','Cloud & Deployment','I deploy web apps, connect frontends to hosted APIs and track changes in GitHub.',['Git','Azure','Render','GitHub Pages']],
  ['Programming','Problem Solving','I practice loops, arrays and data structures by breaking patterns into smaller rules and testing edge cases.',['Java','C++','C','Algorithms']],
  ['Productivity','Data & Tools','I use notebooks to explore datasets, then turn the results into charts and dashboards.',['Power BI','Excel','Jupyter','Matplotlib','Seaborn']]
];
const projects = [
  {title:'MakeMyNotes',type:'Study tools',desc:'A focused workspace for capturing ideas and organizing notes in one place.',tags:['JavaScript','HTML','CSS'],detail:'I built MakeMyNotes to give students a dedicated place to collect ideas while studying and revisit them later.'},
  {title:'PushUforward',type:'Learning platform',desc:'Turns YouTube playlists into a study plan that fits a learner’s weekly schedule.',tags:['JavaScript','Node.js','YouTube','Supabase'],demo:'https://makeyourway.vercel.app/',detail:'The planner splits a playlist across available study sessions, saves short gaps for review and tracks progress with daily milestones.'},
  {title:'NYC Airbnb Predictor',type:'Machine learning',desc:'Predicts the room type of a New York listing from its location, price, reviews and availability.',tags:['Python','FastAPI','scikit-learn'],repo:'NYC_ROOMTYPE_PREDECTION',demo:'https://nyc-roomtype-predection-1.onrender.com/',detail:'The API returns probabilities for an entire home, a private room and a shared room. Example listings make it easy to test the model.'},
  {title:'Student Wellness',type:'Educational ML',desc:'Explores how sleep, screen time and study habits relate to a student wellness score.',tags:['FastAPI','Python','scikit-learn'],repo:'Mental_Health_Score_Predictor',demo:'https://mental-health-score-predictor-1-obki.onrender.com/',detail:'The Mental Health Score Predictor is an educational exercise. Its estimates have no clinical or diagnostic use.'},
  {title:'Cooking Agent',type:'AI assistant',desc:'A chat interface for finding recipes and asking questions about cooking.',tags:['Flask','Gemini','Spoonacular'],repo:'CookingAgent',detail:'A Python backend connects the chat interface to Gemini and the Spoonacular recipe service.'},
  {title:'easypeasycode',type:'Frontend development',desc:'A responsive website template I built during my frontend internship at NCTE.',tags:['HTML','Tailwind CSS','JavaScript'],repo:'easypeasycode',detail:'The template includes mobile navigation, course and pricing pages, a testimonial carousel and a contact form.'},
  {title:'Employee Attrition',type:'Data science',desc:'Compares classification models on an HR dataset of 1,470 records.',tags:['Pandas','scikit-learn','NumPy'],repo:'Employee-Attrition-Prediction-using-ML',detail:'I evaluated logistic regression, random forest and gradient boosting with cross-validation, then explored which features influenced the results.'},
  {title:'Java Patterns',type:'Problem solving',desc:'A collection of Java exercises that turn visual patterns into nested loops.',tags:['Java','Loops','Logic'],repo:'Logic-Building-Using-Pattern-in-JAVA',detail:'I use rows and columns to work out how the position of each character changes as a pattern grows.'}
];

const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const num = n=>String(n+1).padStart(2,'0');
const tags = items=>'<div class="tags">'+items.map(x=>'<span>'+x+'</span>').join('')+'</div>';
const clamp = x=>Math.min(1,Math.max(0,x));
const root=document.documentElement;
const mobile=matchMedia('(max-width:768px)');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const wheel=$('.wheel'),movies=$('.movies'),archive=$('#projects'),pin=$('.pin'),skillSection=$('#skills');
const lid=$('.lid'),folder=$('.folder'),contact=$('#contact'),hero=$('#home');
let paused=reduced.matches;
$('footer nav').innerHTML=$('header nav').innerHTML;
$('.marquee').append($('.marquee div').cloneNode(true));
$$('.enter').forEach((el,i)=>el.style.setProperty('--n',i));
$('.layers').innerHTML=expertise.map(([tag,title,desc],i)=>`
 <div class="layer" style="--n:${i}"><article class="panel glow">
 <div class="row"><span class="stamp">${tag}</span><span class="serial">${num(i)}</span></div>
 <div class="row signal"><h4>${title}</h4><p>${desc}</p></div></article></div>`).join('');
wheel.innerHTML=skills.map(([tag,title,desc,stack],i)=>`
 <article class="skill signal"><div class="row"><span class="stamp">${tag}</span><span class="meta">[ ${num(i)} / 06 ]</span></div>
 <div><h4>${title}</h4><p>${desc}</p></div>${tags(stack)}</article>`).join('');
movies.innerHTML=projects.map((p,i)=>`
 <div class="slot" style="--angle:${[2,1,.5,1.7,-1,-.6,-1.1,-2][i]}deg;--n:${i}">
 <button class="movie signal" aria-haspopup="dialog" aria-label="View ${p.title} details">
 <div class="row"><span class="stamp">S01 E${num(i)}</span><span>${p.demo?'Live demo':p.repo?'Source':'Featured'} <b>HD</b></span></div>
 <div><div class="meta">${p.type}</div><h4>${p.title}</h4><p>${p.desc}</p></div>${tags(p.tags)}
 </button></div>`).join('');
const cards=[...wheel.children],slots=[...movies.children],layers=$$('.layer');
const modal=$('dialog');
let returnY=0;
function restoreArchive(){
  window.scrollTo({top:returnY,behavior:'instant'});
}
movies.addEventListener('click',e=>{
  const i=slots.indexOf(e.target.closest('.slot'));
  if(i<0)return;
  const p=projects[i];
  const link=(url,label,style='')=>`<a class="btn ${style}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  $('dialog article').innerHTML=`<h3>S01 E${num(i)} // ${p.type}</h3><h2 id="projectTitle">${p.title}</h2>
   <p>${p.desc} ${p.detail}</p>${tags(p.tags)}
   <div class="actions">${p.demo?link(p.demo,'Live demo','red'):''}
   ${p.repo?link('https://github.com/ronak-dev01/'+p.repo,'GitHub'):'<a class="btn" href="mailto:ronakbh949471@gmail.com?subject='+encodeURIComponent(p.title+' project inquiry')+'">Ask about project</a>'}</div>`;
  returnY=window.scrollY;
  root.classList.add('reading');
  modal.showModal();
  restoreArchive();
  clearPointer();
});
modal.addEventListener('close',()=>{
  root.classList.remove('reading');
  restoreArchive();
  schedule();
});
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const name=(data.get('first')+' '+data.get('last')).trim();
  if(!name||!data.get('message').trim()){ $('#notice').textContent='Please enter your name and a message.';return }
  const body=data.get('message')+'\n\n'+name+'\n'+data.get('email');
  $('#notice').textContent='Send the draft from your email app. If it didn’t open, email ronakbh949471@gmail.com directly.';
  location.href='mailto:ronakbh949471@gmail.com?subject='+encodeURIComponent('Portfolio inquiry from '+name)+'&body='+encodeURIComponent(body);
});

// On desktop, the distance scrolled through the sticky section drives the arc.
const buttons=new Map();
for(const rail of [wheel,movies]){
  const dots=rail.parentElement.parentElement.querySelector('.steps');
  dots.innerHTML=[...rail.children].map((card,i)=>'<button aria-label="Show '+card.querySelector('h4').textContent+'" data-index="'+i+'"></button>').join('');
  buttons.set(rail,[...dots.children]);
  const choose=i=>{
    if(mobile.matches){
      const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
      rail.scrollTo({left:i*step,behavior:paused?'instant':'smooth'});
    }else if(rail===wheel&&!paused){
      const y=skillSection.getBoundingClientRect().top+scrollY+i*(skillSection.offsetHeight-pin.offsetHeight)/(cards.length-1);
      window.scrollTo({top:y,behavior:'smooth'});
    }
  };
  dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(Number(b.dataset.index))});
  rail.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    if(!mobile.matches&&(paused||rail===movies))return;
    const i=buttons.get(rail).findIndex(b=>b.getAttribute('aria-current')==='true');
    e.preventDefault();choose(Math.min(rail.children.length-1,Math.max(0,i+(e.key==='ArrowRight'?1:-1))));
  });
  rail.addEventListener('scroll',schedule,{passive:true});
}
const active=new Map();
function select(rail,n){
  if(active.get(rail)===n)return;
  active.set(rail,n);
  buttons.get(rail).forEach((b,i)=>{
    b.setAttribute('aria-current',String(i===n));
    rail.children[i].classList.toggle('active',i===n);
  });
  if(rail===wheel)pin.classList.toggle('odd',n%2===1);
}
function updateWheel(progress){
  select(wheel,Math.round(progress));
  cards.forEach((card,i)=>{
    const d=i-progress,a=d*Math.PI/10,m=Math.abs(d);
    const radius=Math.min(1800,innerWidth*1.44);
    card.style.transform='translate3d('+Math.sin(a)*radius+'px,'+(1-Math.cos(a))*radius+'px,'+(-m*50)+'px) rotate('+d*18+'deg) scale('+Math.max(.4,1-.15*m)+')';
    card.style.opacity=Math.max(.1,1-.3*m);
    card.style.zIndex=String(Math.round(100-m*10));
  });
}

// Project tiles start at the folder center. The final grid is regular CSS layout.
let flight=[],open=false;
function clearFlight(){
  flight.forEach(animation=>animation.cancel());
  flight=[];
}
function showArchive(show){
  if(show===open)return;
  open=show;
  if(paused || !Element.prototype.animate){
    archive.classList.add('shown');return;
  }
  if(!show){
    flight.forEach(a=>a.reverse());
    if(flight.length)flight[0].onfinish=()=>{if(!open)archive.classList.remove('shown')};
    else archive.classList.remove('shown');
    return;
  }
  archive.classList.add('shown');
  if(flight.length){flight.forEach(a=>{a.onfinish=null;a.playbackRate=1;a.play()});return}
  const phone=mobile.matches;
  const w=movies.clientWidth,h=movies.clientHeight;
  const coords=slots.map(el=>[w/2-el.offsetLeft-el.offsetWidth/2+movies.scrollLeft,h/2-el.offsetTop-el.offsetHeight/2]);
  const duration=phone?2100:3000;
  flight.push(lid.animate([{transform:'none',easing:'cubic-bezier(.75,0,.25,1)'},{transform:'rotateX(-130deg)',offset:.4},{transform:'rotateX(-130deg)'}],{duration,fill:'both'}));
  slots.forEach((el,i)=>{
    const [x,y]=coords[i];
    const t=phone?.3+i*.02:.20+i*.014;
    const lift='translate('+x+'px,'+(y-(phone?100:140))+'px) scale(.88)';
    const initial='translate('+x+'px,'+y+'px) scale(.58) rotate('+(i%2?-5:5)+'deg)';
    flight.push(el.animate([
      {transform:initial,opacity:0},
      {transform:initial,opacity:0,offset:t,easing:'cubic-bezier(.2,.8,.25,1.2)'},
      {transform:lift,opacity:1,offset:t+.19,easing:'cubic-bezier(.13,1,.22,1)'},
      {transform:'none',opacity:1,offset:1}
    ],{duration,fill:'both'}));
  });
}
let queued=false;
function schedule(){
  if(!queued){queued=true;requestAnimationFrame(draw)}
}
function draw(){
  queued=false;
  if(modal.open){
    if(Math.abs(scrollY-returnY)>1)restoreArchive();
    return;
  }
  const vh=innerHeight;
  const skillRect=skillSection.getBoundingClientRect();
  const projectRect=archive.getBoundingClientRect();
  const contactRect=contact.getBoundingClientRect();
  const bounds=$('.layers').getBoundingClientRect();
  const positions=mobile.matches?[wheel,movies].map(r=>Math.round(r.scrollLeft/(r.children[1].offsetLeft-r.children[0].offsetLeft))):[];
  const pins=!paused&&bounds.top<vh&&bounds.bottom>0?layers.map(l=>l.getBoundingClientRect().top):[];
  if(mobile.matches){
    if(!paused)select(wheel,positions[0]);
    select(movies,positions[1]);
  }else if(!paused&&skillRect.top<vh&&skillRect.bottom>0){
    updateWheel(clamp(-skillRect.top/(skillRect.height-pin.offsetHeight))*(cards.length-1));
  }
  pins.slice(1).forEach((y,i)=>{
    const depth=clamp((95+i*16+250-y)/234);
    const style=layers[i].firstElementChild.style;
    style.transform=depth?'translateY('+(-depth*(15+i*8))+'px) scale('+(1-depth*(.08+.025*i))+')':'';
    style.opacity=1-.6*depth;
    style.filter=depth?'blur('+depth*6+'px)':'';
  });
  const threshold=vh*(mobile.matches?.60:.50);
  showArchive(paused || (projectRect.top<threshold && projectRect.bottom>vh*.06) || archive.contains(document.activeElement));
  if(!paused && contactRect.top<vh && contactRect.bottom>0){
    $('#contact h2').style.transform='translateY('+(30*clamp((vh-contactRect.top)/(vh+contactRect.height))-10)+'%)';
  }
}

// Coalesce mouse events into one paint and keep a single cursor across sections.
const dot=$('.pointer i'),ring=$('.pointer b'),light=$('.pointer em');
const portrait=$('.portrait'),glare=$('.frame i');
let pointerFrame,point;
function clearPointer(){
  cancelAnimationFrame(pointerFrame);pointerFrame=0;
  root.classList.remove('tracking');portrait.style.transform='';
}
function paintPointer(){
  pointerFrame=0;
  const {clientX:x,clientY:y,target}=point;
  const surface=target.closest('.glow');
  const box=surface?.getBoundingClientRect();
  const camera=hero.contains(target)?$('.camera').getBoundingClientRect():null;
  const move='translate3d('+x+'px,'+y+'px,0)';
  root.classList.add('tracking');
  dot.style.transform=ring.style.transform=light.style.transform=move;
  if(surface){
    surface.style.setProperty('--x',x-box.left+'px');
    surface.style.setProperty('--y',y-box.top+'px');
  }
  if(camera){
    const u=x-camera.left-camera.width/2,v=y-camera.top-camera.height/2;
    const tilt=n=>Math.max(-24,Math.min(24,n*32));
    portrait.style.transform='rotateX('+tilt(-v/camera.height)+'deg) rotateY('+tilt(u/camera.width)+'deg)';
    glare.style.transform='translate('+ (x-camera.left)+'px,'+(y-camera.top)+'px)';
  }else portrait.style.transform='';
}
window.addEventListener('pointermove',e=>{
  if(!fine.matches||paused||modal.open||e.pointerType!=='mouse'||e.target.closest('textarea,input')){clearPointer();return}
  point=e;
  if(!pointerFrame)pointerFrame=requestAnimationFrame(paintPointer);
},{passive:true});
root.addEventListener('pointerleave',clearPointer);
window.addEventListener('blur',clearPointer);
document.addEventListener('visibilitychange',()=>{
  root.classList.toggle('sleep',document.hidden);if(document.hidden)clearPointer();
});
function resetLayout(){
  clearFlight();clearPointer();active.clear();open=false;
  archive.classList.remove('shown');
  cards.forEach(card=>card.removeAttribute('style'));
  layers.forEach(layer=>layer.firstElementChild.removeAttribute('style'));
  $('#contact h2').removeAttribute('style');
  draw();
}
function motion(value){
  paused=value;
  root.classList.toggle('paused',paused);
  $('#motion').textContent=paused?'Resume motion ▶':'Pause motion Ⅱ';
  $('#motion').setAttribute('aria-pressed',String(paused));
  resetLayout();
}
$('#motion').onclick=()=>motion(!paused);
reduced.addEventListener('change',()=>motion(reduced.matches));
const reveal=new IntersectionObserver(entries=>{
  entries.forEach(e=>e.target.classList.toggle('shown',e.isIntersecting||e.boundingClientRect.top<0));
},{rootMargin:'0px 0px -17% 0px'});
reveal.observe($('.grid'));reveal.observe(contact);
const suspend=new IntersectionObserver(entries=>{
  for(const e of entries)e.target.classList.toggle('offstage',!e.isIntersecting)
},{rootMargin:'60px'});
[hero,$('#about'),$('#expertise'),archive,contact].forEach(el=>suspend.observe(el));
window.addEventListener('scroll',schedule,{passive:true});
let previousWidth=innerWidth;
window.addEventListener('resize',()=>{
  if(innerWidth!==previousWidth){previousWidth=innerWidth;resetLayout()}else schedule();
},{passive:true});
document.addEventListener('focusin',e=>{
  if(contact.contains(e.target))contact.classList.add('shown');
  schedule();
});
function finishIntro(){root.classList.remove('premiere')}
if(root.classList.contains('premiere')){
  setTimeout(finishIntro,4200);
  for(const type of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(type,finishIntro,{once:true,passive:true});
}
root.classList.add('ready');
motion(reduced.matches);
