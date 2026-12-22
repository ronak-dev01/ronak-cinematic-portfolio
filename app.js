// Edit this collection to update the project cards and their links.
const projects = [
  {title:'MakeMyNotes',category:'Featured project',art:'notes',description:'A featured project from my portfolio. More details and a repository link will be added soon.',tags:[]},
  {title:'PushUforward',category:'Featured project',art:'forward',description:'A featured project from my portfolio. More details and a repository link will be added soon.',tags:[]},
  {title:'NYC Airbnb Room Type Predictor',category:'Machine learning',art:'city',description:'A web application that predicts NYC Airbnb room types from listing details using a scikit-learn pipeline and a FastAPI service.',tags:['Python','FastAPI','scikit-learn','JavaScript'],repo:'NYC_ROOMTYPE_PREDECTION',demo:'https://nyc-roomtype-predection-1.onrender.com'},
  {title:'Mental Health Score Predictor',category:'Machine learning',art:'signal',description:'An educational ML web app that estimates a student wellness score from lifestyle and academic inputs. It is not a clinical diagnostic tool.',tags:['Python','FastAPI','scikit-learn'],repo:'Mental_Health_Score_Predictor',demo:'https://mental-health-score-predictor-1-obki.onrender.com/'},
  {title:'easypeasycode',category:'Web development',art:'code',description:'A responsive, reusable multi-page website template created during my frontend internship at NCTE.',tags:['HTML','CSS','JavaScript','Tailwind CSS'],repo:'easypeasycode'},
  {title:'Cooking Agent',category:'AI experiment',art:'cook',description:'A Flask chat interface for a recipe assistant using the Gemini and Spoonacular APIs.',tags:['Python','Flask','Gemini API'],repo:'CookingAgent'}
];
const skills = [
  ['Machine learning',['Python','scikit-learn','Pandas','NumPy','Model evaluation']],
  ['Frontend',['HTML','CSS','JavaScript','React','Tailwind CSS']],
  ['Backend & APIs',['FastAPI','Flask','Node.js','Express','SQL','MongoDB']],
  ['Programming',['Java','C++','C','Data structures']],
  ['Tools & cloud',['Git','GitHub','Azure','Power BI','Excel']],
  ['Currently exploring',['Machine learning','Software development','Open source']]
];
const artwork = {
  notes: `<g transform="translate(122 28) rotate(-10 80 80)" filter="url(#SHADOW)">
    <rect x="16" y="17" width="133" height="155" rx="10" fill="#742d37"/>
    <rect x="8" y="8" width="133" height="155" rx="10" fill="url(#PAPER)" stroke="#ff9c88" stroke-width="1.5"/>
    <path d="M29 9v153" stroke="#b73c46" stroke-width="3"/>
    <path d="M43 45h75M43 61h75M43 77h60M43 93h75M43 109h52" stroke="#b3444b" stroke-width="4" stroke-linecap="round" opacity=".65"/>
    <rect x="42" y="23" width="36" height="8" rx="3" fill="#922a36"/>
  </g>`,
  forward: `<g transform="translate(278 76) scale(-1 1)" filter="url(#SHADOW)">
    <path d="M0 33 48 0h36L36 33l48 33H48z" fill="#8b202e"/>
    <path d="M35 33 83 0h36L71 33l48 33H83z" fill="url(#PAPER)"/>
    <path d="m70 33 48-33h36l-48 33 48 33h-36z" fill="#ff756c"/>
    <path d="M35 33 83 0h36L71 33" fill="none" stroke="#ffc4a9" stroke-width="2"/>
  </g><path d="M30 168h340M50 177h300M70 186h260" stroke="#fa6657" opacity=".22"/>`,
  city: `<g fill="#392233" stroke="#b66564" stroke-width="1.2">
    <path d="M34 181v-55h29v55m8 0V91h35v90m8 0v-68h25v68m10 0V69h31v112m8 0V47h29v134m7 0v-70h38v70m8 0V82h31v99m7 0v-49h28v49m8 0v-72h29v72"/>
    <path d="M201 47V30m-8 17 8-11 8 11" fill="none"/>
  </g><g stroke="#f7a07e" stroke-width="2" opacity=".8"><path d="M79 104h18m-18 12h18m-18 12h18m60-44h15m-15 13h15m-15 13h15m28-48h15m-15 14h15m-15 14h15m72 7h15m-15 13h15"/></g>`,
  signal: `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 117h70l12-21 16 42 21-72 20 83 18-50 13 18h181" stroke="#fe574e" stroke-width="15" opacity=".16"/>
    <path d="M24 117h70l12-21 16 42 21-72 20 83 18-50 13 18h181" stroke="#ff8971" stroke-width="3"/>
    <circle cx="260" cy="111" r="41" stroke="#fd6655" opacity=".38"/><circle cx="260" cy="111" r="53" stroke="#fd6655" opacity=".18"/>
  </g>`,
  code: `<g transform="translate(79 43) rotate(-4 120 65)" filter="url(#SHADOW)">
    <rect width="242" height="135" rx="10" fill="#281a24" stroke="#e5786b" stroke-width="2"/>
    <path d="M0 27h242" stroke="#a04b4b"/><g fill="#ff7868"><circle cx="15" cy="14" r="4"/><circle cx="29" cy="14" r="4"/><circle cx="43" cy="14" r="4"/></g>
    <path d="m85 56-21 15 21 15m70-30 21 15-21 15m-25-38-15 46" fill="none" stroke="#ff9b82" stroke-width="6" stroke-linecap="round"/>
  </g>`,
  cook: `<g transform="translate(108 42)" filter="url(#SHADOW)">
    <path d="M10 74h165c-4 48-34 66-82 66S15 121 10 74" fill="url(#PAPER)" stroke="#ff9c88" stroke-width="2"/>
    <ellipse cx="92" cy="74" rx="82" ry="13" fill="#622332" stroke="#ff9c88" stroke-width="3"/>
    <g fill="none" stroke="#ff937a" stroke-width="4" stroke-linecap="round"><path d="M55 53c-22-18 18-22 0-42m37 39c-22-18 18-22 0-42m37 45c-22-18 18-22 0-42"/></g>
  </g>`
};
function poster(project, i, prefix='card') {
  const id = prefix + i;
  const colors = [['#421824','#b63340'],['#391623','#aa2935'],['#241b33','#78374a'],['#211d3a','#873e60'],['#17273b','#784657'],['#35201b','#a34837']][i];
  const art = artwork[project.art].replaceAll('SHADOW',id+'shadow').replaceAll('PAPER',id+'paper');
  return `<div class="poster" aria-hidden="true">
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="${id}bg" x2="1" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient>
        <linearGradient id="${id}paper" x2="1" y2="1"><stop stop-color="#ffbc9c"/><stop offset=".5" stop-color="#f46b60"/><stop offset="1" stop-color="#b93542"/></linearGradient>
        <pattern id="${id}grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0v22" fill="none" stroke="#fff" stroke-opacity=".09"/></pattern>
        <filter id="${id}shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="5" dy="12" stdDeviation="9" flood-color="#16050b" flood-opacity=".65"/></filter>
      </defs>
      <rect width="400" height="220" fill="url(#${id}bg)"/>
      <rect width="400" height="220" fill="url(#${id}grid)"/>
      <circle cx="200" cy="110" r="83" fill="none" stroke="#fff" stroke-opacity=".12"/>
      <circle cx="200" cy="110" r="98" fill="none" stroke="#fff" stroke-opacity=".07"/>
      ${art}
    </svg>
    <span class="poster-index">EP ${String(i+1).padStart(2,'0')}</span>
    <span class="poster-tag">ORIGINAL</span>
  </div>`;
}
const track = document.querySelector('#project-track');
track.innerHTML = projects.map((p,i)=>`<button class="project-card" data-project="${i}" aria-label="View ${p.title} details">
  ${poster(p,i)}<div class="card-body"><div class="card-meta">${p.category}</div><h3>${p.title}</h3>
  <p>${p.description}</p><div class="card-more">View details <span aria-hidden="true">↗</span></div></div></button>`).join('');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
function updateTrack() {
  const max = track.scrollWidth-track.clientWidth;
  const ratio = max>0 ? Math.max(0,Math.min(1,track.scrollLeft/max)) : 0;
  const cards = [...track.children];
  const bounds = track.getBoundingClientRect();
  const visible = cards.map((el,i)=>({i,r:el.getBoundingClientRect()})).filter(x=>x.r.right>bounds.left+10 && x.r.left<bounds.right-10);
  const first = visible[0]?.i ?? 0;
  const last = visible.at(-1)?.i ?? 0;
  document.querySelector('#track-count').textContent = `${String(first+1).padStart(2,'0')}–${String(last+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
  document.querySelector('#track-progress').style.width = `${Math.max(100*(last-first+1)/cards.length,100*ratio)}%`;
  prev.disabled = track.scrollLeft<=2;
  next.disabled = track.scrollLeft>=max-2;
}
function moveTrack(direction) {
  const card = track.firstElementChild;
  if (!card) return;
  const step = card.getBoundingClientRect().width + 16;
  track.scrollBy({left:direction*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
prev.addEventListener('click',()=>moveTrack(-1));
next.addEventListener('click',()=>moveTrack(1));
track.addEventListener('scroll',updateTrack,{passive:true});
window.addEventListener('resize',updateTrack);
requestAnimationFrame(updateTrack);
const dialog = document.querySelector('#project-dialog');
track.addEventListener('click',event=>{
  const card = event.target.closest('[data-project]');
  if (!card) return;
  const i = Number(card.dataset.project), p = projects[i];
  const tags = p.tags.map(t=>`<span class="skill-tag">${t}</span>`).join('');
  const links = [
    p.repo ? `<a class="button primary" href="https://github.com/ronak-dev01/${p.repo}" target="_blank" rel="noopener noreferrer">Repository ↗</a>` : '',
    p.demo ? `<a class="button secondary" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : ''
  ].join('');
  document.querySelector('#dialog-content').innerHTML = poster(p,i,'dialog')+
    `<div class="dialog-body"><div class="card-meta">${p.category}</div><h2 id="dialog-title">${p.title}</h2><p>${p.description}</p>
    ${tags ? `<div class="tags">${tags}</div>` : ''}<div class="hero-actions">${links}</div></div>`;
  dialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
document.querySelector('#skills-grid').innerHTML = skills.map(([name,tags])=>
  `<article class="skill-panel"><h3>${name}</h3><div class="tags">${tags.map(t=>`<span class="skill-tag">${t}</span>`).join('')}</div></article>`).join('');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{
  const open = menu.getAttribute('aria-expanded')!=='true';
  menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);
});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelector('#year').textContent = new Date().getFullYear();
