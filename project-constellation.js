import { projects } from './project-metadata.js';

const positions = [[17,15],[50,11],[83,15],[17,38],[50,36],[83,38],[17,61],[50,63],[83,61],[32,86],[70,86]];
const categories = ['Python','JavaScript','TypeScript','SQL','Electron'];
const uses = (project,skill) => skill==='All' || project.skills.some(value=>value.toLowerCase()===skill.toLowerCase() || skill==='SQL'&&/^(sqlite|sql)$/i.test(value));

export function initProjectConstellation(enabled) {
  const rail = document.querySelector('#work [data-project-rail]');
  if (!rail) return;
  const section = rail.closest('section');
  const tools = document.createElement('div'); tools.className='project-explorer-tools';
  tools.innerHTML=`<div class="project-view-switch" role="group" aria-label="Project view"><button type="button" data-view="cards" aria-pressed="true">Cards</button><button type="button" data-view="map" aria-pressed="false">Map <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="m4 5 11-2-5 12L4 5l12 7"/><circle cx="4" cy="5" r="2"/><circle cx="15" cy="3" r="2"/><circle cx="10" cy="15" r="2"/></svg></button></div><div class="project-skill-filters" role="group" aria-label="Highlight projects by skill">${['All',...categories].map(skill=>`<button type="button" data-skill="${skill}" aria-pressed="${skill==='All'}">${skill}</button>`).join('')}</div><span class="project-filter-status" role="status"></span>`;
  rail.before(tools);
  const map = document.createElement('div'); map.className='project-map';map.hidden=true;
  map.innerHTML='<p class="project-map-help">Select a project to trace its closest matches by shared tools. Use the arrow keys to explore.</p><div class="project-map-scroll" tabindex="0" role="region" aria-label="Project constellation. On small screens, scroll horizontally to explore the map."><div class="project-map-stage"><svg class="project-map-wires" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true"></svg></div></div><div class="project-map-preview" role="region" aria-label="Selected project and shared tools"></div>';
  rail.after(map);
  const stage=map.querySelector('.project-map-stage'), wires=map.querySelector('svg');
  const preview=map.querySelector('.project-map-preview');
  let skill='All', view='cards', selected=projects[0].id;
  const nodes=new Map(), cards=[...rail.querySelectorAll('.project-card')];
  // Rank neighbours by their actual tools. Treat SQLite as part of the SQL group.
  const skillKey = name => /^(sql|sqlite)$/i.test(name) ? 'sql' : name.toLowerCase();
  const connections = new Map(projects.map(project => {
    const neighbours = projects.filter(other => other !== project).map(other => {
      const skills = new Set(other.skills.map(skillKey));
      const shared = project.skills.filter(name => skills.has(skillKey(name)));
      return { project: other, shared };
    }).filter(edge => edge.shared.length)
      .sort((a, b) => b.shared.length - a.shared.length);
    return [project.id, neighbours];
  }));
  const artwork = new Map(cards.map(card => [card.pathname, card.querySelector('.project-image img').src]));
  let ordered = projects;

  function select(project) {
    if (selected === project.id) return;
    selected = project.id;
    showPreview(project);
    draw(false, true);
  }
  projects.forEach(project => {
    const button=document.createElement('button');button.type='button';button.className='project-map-node';
    button.dataset.mapProject=project.id;
    button.innerHTML=`<span class="map-node-pin" aria-hidden="true"></span><strong>${project.name}</strong><small>${project.skills.slice(0,2).join(' / ')}</small>`;
    button.setAttribute('aria-pressed',String(selected===project.id));
    stage.append(button);nodes.set(project.id,button);
    button.addEventListener('click', () => select(project));
    button.addEventListener('focus', () => select(project));
    button.addEventListener('keydown', event => {
      const index = ordered.indexOf(project);
      const steps = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3, Home: -index, End: ordered.length - 1 - index };
      if (!(event.key in steps)) return;
      event.preventDefault();
      const target = Math.max(0, Math.min(ordered.length - 1, index + steps[event.key]));
      nodes.get(ordered[target].id).focus();
    });
  });
  function showPreview(project) {
    const related = connections.get(project.id).slice(0, 3);
    preview.innerHTML = `<img class="map-print" src="${artwork.get(project.url)}" loading="lazy" alt="">
      <div class="map-description"><h3>${project.name}</h3><p>${project.summary}</p>
      <a class="text-link" href="${project.url}">Read case study &#8599;</a></div>
      <div class="map-relations"><h4>Shared tools</h4>${related.map(({ project: other, shared }) =>
        `<button type="button" data-related="${other.id}"><strong>${other.name}</strong><small>${shared.slice(0,3).join(' / ')}</small></button>`
      ).join('')}</div>`;
  }
  preview.addEventListener('click', event => {
    const button = event.target.closest('[data-related]');
    if (button) nodes.get(button.dataset.related).focus();
  });

  function draw(rearrange=false,pulse=false) {
    const old=new Map();
    if(rearrange&&enabled()&&!map.hidden) nodes.forEach((node,id)=>{
      const current=node.getBoundingClientRect();
      node.getAnimations().forEach(animation=>animation.cancel());old.set(id,current);
    });
    ordered=[...projects].sort((a,b)=>Number(uses(b,skill))-Number(uses(a,skill)));
    const coords=new Map();
    ordered.forEach((project,index)=>{
      const [x,y]=positions[index],node=nodes.get(project.id);coords.set(project.id,[x*10,y*4.4]);
      node.style.left=`calc(${x}% - 90px)`;node.style.top=`calc(${y}% - 31px)`;
      node.classList.toggle('is-skill-muted',!uses(project,skill));
      node.setAttribute('aria-pressed',String(selected===project.id));
      node.tabIndex = selected === project.id ? 0 : -1;
    });
    // Read layout once after all nodes have moved, then run compositor-only FLIP.
    const moves=[];
    old.forEach((before,id)=>{const node=nodes.get(id),after=node.getBoundingClientRect();moves.push([node,before.left-after.left,before.top-after.top]);});
    moves.forEach(([node,x,y])=>{if(x||y)node.animate([{transform:`translate(${x}px,${y}px)`},{transform:'translate(0,0)'}],{duration:550,easing:'cubic-bezier(.16,1,.3,1)'});});
    const origin = coords.get(selected);
    wires.innerHTML = connections.get(selected).slice(0,3).map(({ project }) => {
      const dest = coords.get(project.id);
      const mid = (origin[0] + dest[0]) / 2;
      const path = `M${origin[0]},${origin[1]} C${mid},${origin[1]} ${mid},${dest[1]} ${dest[0]},${dest[1]}`;
      return `<path d="${path}" class="is-related"/>`;
    }).join('');
    if(pulse&&enabled())wires.querySelectorAll('.is-related').forEach(path=>path.animate([{strokeDasharray:'4 8',strokeDashoffset:100,opacity:1},{strokeDasharray:'4 8',strokeDashoffset:0,opacity:.7}],{duration:800,easing:'ease-out'}));
  }
  function setSkill(next, scroll = true) {
    skill=next;
    tools.querySelectorAll('[data-skill]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.skill===skill)));
    cards.forEach(card=>{
      const project=projects.find(project=>card.getAttribute('href')===project.url);
      card.classList.toggle('is-skill-muted',project&&!uses(project,skill));
    });
    const matching=projects.filter(project=>uses(project,skill));
    tools.querySelector('.project-filter-status').textContent=skill==='All'?'':`${matching.length} projects use ${skill}`;
    if(!matching.some(project=>project.id===selected))selected=matching[0].id;
    showPreview(projects.find(project=>project.id===selected));draw(true);
    if(scroll && view==='cards'&&skill!=='All') {
      const first=cards.find(card=>!card.classList.contains('is-skill-muted'));
      if(first)rail.scrollTo({left:first.offsetLeft-rail.offsetLeft,behavior:enabled()?'smooth':'instant'});
    }
  }
  tools.querySelectorAll('[data-skill]').forEach(button=>button.addEventListener('click',()=>setSkill(button.dataset.skill)));
  function setView(next) {
    view = next;
    const cardsVisible = view === 'cards';
    tools.querySelectorAll('[data-view]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    rail.hidden = !cardsVisible;
    map.hidden = cardsVisible;
    const scrubber = section.querySelector('.gallery-scrubber');
    if (scrubber) scrubber.hidden = !cardsVisible;
    if (!cardsVisible) draw();
  }
  tools.querySelectorAll('[data-view]').forEach(button =>
    button.addEventListener('click', () => setView(button.dataset.view)));

  const scroller = map.querySelector('.project-map-scroll');
  const saved = history.state?.projectExplorer;
  if (saved && ['All', ...categories].includes(saved.skill) && nodes.has(saved.selected)) {
    setSkill(saved.skill, false);
    selected = saved.selected;
    setView(saved.view === 'map' ? 'map' : 'cards');
    scroller.scrollLeft = saved.mapOffset || 0;
  }
  showPreview(projects.find(project => project.id === selected));
  draw();
  addEventListener('pagehide', () => {
    history.replaceState({ ...history.state, projectExplorer: { view, skill, selected, mapOffset: scroller.scrollLeft } }, '');
  });
}
