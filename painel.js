'use strict';

const shapes = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon: '<path d="M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10z"/>',
  matrix: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12h6m-6 4h6"/>',
  external: '<path d="M13 5h6v6m0-6-9 9"/><path d="M10 6H5v13h13v-5"/>',
  chart: '<path d="M4 3v17h17M7 15l4-5 3 2 6-8"/>',
  checked: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="m7.5 12 3 3 6-6"/>',
  review: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/><path d="M12 7v5l3 2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  book: '<path d="M12 6v14M3 5c3.5-1.4 6.5-.9 9 1 2.5-1.9 5.5-2.4 9-1v14c-3.5-1.4-6.5-.9-9 1-2.5-1.9-5.5-2.4-9-1z"/>',
  math: '<path d="M17 4H6l7 8-7 8h12m-1-16v3m1 10v3"/>',
  ship: '<path d="M3 15l9-3 9 3-2 4m-14 0-2-4m4-1V8h10v6m-7-6V5h4v3M2 21q2 1 4-1 2 2 4 0 2 2 4 0 2 2 4 0 2 2 4 0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.3" ry="9"/><path d="M3 12h18"/>',
  scale: '<path d="M12 3v16m-5 2h10M3 7l9-2 9 2M5 7l-3 7h6zm14 0-3 7h6z"/>',
  anchor: '<circle cx="12" cy="5" r="2.3"/><path d="M12 7.5V21m-4-11h8M3 14q1 6 9 7 8-1 9-7m-18 0v4m0-4 4 1m14-1v4m0-4-4 1"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  save:'<path d="M4 3h13l3 3v15H4zM8 3v6h8V3M8 21v-7h8v7"/>'
};
const icon = name => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+shapes[name]+'</svg>';
for (const holder of document.querySelectorAll('[data-icon]')) holder.innerHTML=icon(holder.dataset.icon);
const $ = id => document.getElementById(id);
const projectName = $('project-name').textContent;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();
const prefix = 'carta-aa-afn:2026:v1:';
function storageError(){
  const status=$('afn-sync');
  status.dataset.localStorageError='true';
  status.textContent='Salvamento indisponível neste navegador';
}
// A separate key distinguishes new essay scores from the original ten-point scale.
function essayKey(key){return /^pratica:treino-\d+-redacao-nota$/.test(key);}
function oldEssay(value){
  if(value===null || !value.trim())return null;
  const number=Number(value.replace(',','.'));
  return Number.isFinite(number) && number>=0 && number<=10 ? String(Math.round(number*100)/10) : null;
}
function read(key){
  try{
    if(essayKey(key)){
      const current=localStorage.getItem(prefix+key+':100');
      if(current!==null)return current || null;
      return oldEssay(localStorage.getItem(prefix+key));
    }
    return localStorage.getItem(prefix+key);
  }catch{storageError();return null;}
}
function save(key,value){
  try{
    if(essayKey(key))localStorage.setItem(prefix+key+':100',value??'');
    else if(value===null)localStorage.removeItem(prefix+key);
    else localStorage.setItem(prefix+key,value);
  }catch{storageError();}
}

const initialSubjects = PROGRAMA.map(subject=>{
  const groups=subject.groups.map((g,gi)=>{
    const id=subject.id+'-'+gi;
    const items = g.items.flatMap((entry, index) => {
      const pointId = id + '-' + index;
      if (typeof entry === 'string') return { id: pointId, text: entry };
      return entry.chapters.map(chapter => ({
        id: pointId + '-cap-' + chapter,
        previousId: pointId,
        text: 'Capítulo ' + chapter + ' · ' + entry.topic + ' (Título ' + entry.title + ')'
      }));
    });
    return {...g, id, items};
  });
  return {...subject,groups,items:groups.flatMap(g=>g.items)};
});
const checked=new Set();
const months=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro'];
const disciplines=['Português','Matemática','História','Geografia','Conhecimento Militar Naval'];
const limits=[8,7,7,8,20];
const questionCount=limits.reduce((total,count)=>total+count,0);
const scores=disciplines.flatMap((_,i)=>['nota-'+i,'tempo-'+i]);
const practiceGroups = Array.from({length:10}, (_,index)=>{
  const number=index+1, id='treino-'+number;
  return {id,title:'Simulado '+number+' · '+months[index],items:[
    {id:id+'-redacao',text:'Redação '+number,fields:['tema','nota','tempo']},
    {id:id+'-objetiva',text:'Prova objetiva',fields:['nota','tempo',...scores,...disciplines.map((_,i)=>'acertos-'+i)]}
  ]};
});
const redacao = {id:'redacao',name:'Simulado / Redação',icon:'book',scope:'redacao',
  groups:practiceGroups,items:practiceGroups.flatMap(group=>group.items)};
const practiceLabels={tema:'Tema da redação',nota:'Nota',tempo:'Tempo (minutos)'};
const practiceKeys=redacao.items.flatMap(item=>item.fields.map(field=>item.id+'-'+field));
// Preserve title scores in existing progress backups.
practiceKeys.push('titulos-2026');
for(const [i,name] of disciplines.entries()){
  practiceLabels['acertos-'+i]=name+' · Acertos / '+limits[i];
  practiceLabels['nota-'+i]=name+' · Nota';
  practiceLabels['tempo-'+i]=name+' · Tempo (minutos)';
}
function practiceInput(item,field){
  const key=item.id+'-'+field;
  const value=esc(read('pratica:'+key) || '');
  const label=practiceLabels[field];
  if(field.startsWith('tempo')){
    const minutes=metric(item,field);
    const numberInput=(part,name,amount,min,max='') =>
      '<input type="number" inputmode="numeric" step="1" min="'+min+'" '+max+
      ' aria-label="'+label+' · '+name+'" data-practice="'+key+'" data-duration="'+part+'" value="'+amount+'">';
    return '<span class="duration-picker" role="group" aria-label="'+label+'">'+
      '<label>'+numberInput('hours','Horas',minutes===null?'':Math.floor(minutes/60),0)+'<span>h</span></label>'+
      '<label>'+numberInput('minutes','Minutos',minutes===null?'':minutes%60,-1,'max="60"')+'<span>min</span></label></span>';
  }
  const attrs=field.startsWith('acertos-')
    ? 'type="number" min="0" max="'+limits[Number(field.slice(7))]+'" step="1" inputmode="numeric"'
    : 'type="text" inputmode="decimal" placeholder="85.0" title="Nota de 0 a 100. Use ponto para decimais." pattern="(100([.,]0)?|[0-9]{1,2}([.,][0-9])?)"';
  return '<input '+attrs+' aria-label="'+label+'" data-practice="'+key+'" value="'+value+'">';
}
function metric(item,field){
  const raw=read('pratica:'+item.id+'-'+field);
  if(!raw?.trim())return null;
  const num=Number(raw.replace(',','.'));
  return Number.isFinite(num) && num>=0 ? num : null;
}
function sumMetric(values){
  return values.some(v=>v!==null)?values.reduce((a,v)=>a+(v??0),0):null;
}
function result(item,kind,combined=false){
  const field=kind==='tempo'?'tempo':'acertos';
  const values=disciplines.map((_,i)=>metric(item,field+'-'+i));
  const objective=sumMetric(values);
  if(!combined)return objective;
  const essay=metric({id:item.id.replace('-objetiva','-redacao')},kind);
  if(kind==='tempo')return sumMetric([objective,essay]);
  if(essay===null || essay>100 || values.some((v,i)=>v===null || !Number.isInteger(v) || v>limits[i]))return null;
  const objectiveScore=100*objective/questionCount;
  return Math.round((2*objectiveScore+essay)*100/3+1e-9)/100;
}
function fmt(value,maximumFractionDigits=1){
  return value===null?'—':value.toLocaleString('pt-BR',{maximumFractionDigits});
}
function formatDuration(minutes){
  if(minutes===null)return '—';
  const rounded=Math.round(minutes);
  return rounded<60 ? rounded+' min' : Math.floor(rounded/60)+' h '+String(rounded%60).padStart(2,'0')+' min';
}
function totals(item){
  const hits=result(item,'nota');
  const grade=result(item,'nota',true);
  return '<tr><th scope="row">Total da objetiva</th><td>'+fmt(hits)+' / '+questionCount+
    '</td><td>'+formatDuration(result(item,'tempo'))+'</td></tr>'+
    '<tr><th scope="row">Total do simulado</th><td>'+fmt(grade,2)+' / 100'+
    '</td><td>'+formatDuration(result(item,'tempo',true))+'</td></tr>';
}
function practiceInputs(item){
  if(!item.fields)return '';
  if(item.fields.includes('tema')){
    const key=item.id+'-tema';
    return '<div class="practice-fields essay"><label class="essay-topic">Tema da redação<textarea rows="2" data-practice="'+key+'">'+esc(read('pratica:'+key)||'')+'</textarea></label><label>Nota'+practiceInput(item,'nota')+'</label><div>Tempo'+practiceInput(item,'tempo')+'</div></div>';
  }
  const legacy=['nota','tempo'].map(f=>read('pratica:'+item.id+'-'+f)).map(v=>v?esc(v):'—');
  const previous=legacy.some(v=>v!=='—')?'<p>Registro anterior · Nota: '+legacy[0]+' · Tempo (min): '+legacy[1]+'</p>':'';
  const rows=disciplines.map((name,i)=>'<tr><th scope="row">'+name+'</th><td>'+practiceInput(item,'acertos-'+i)+' / '+limits[i]+(read('pratica:'+item.id+'-nota-'+i)?'<small>Nota anterior: '+esc(read('pratica:'+item.id+'-nota-'+i))+'</small>':'')+'</td><td>'+practiceInput(item,'tempo-'+i)+'</td></tr>').join('');
  return '<div class="exam-grid">'+previous+'<table><thead><tr><th>Matéria</th><th>Acertos</th><th>Tempo</th></tr></thead><tbody>'+rows+'</tbody><tfoot>'+totals(item)+'</tfoot></table></div>';
}
$('groups').addEventListener('input',event=>{
  const field=event.target;
  if(!field.dataset.practice)return;
  if(!field.validity.valid){field.reportValidity();return;}
  let value=field.value || null;
  if(field.dataset.duration){
    const picker=field.closest('.duration-picker');
    const hours=picker.querySelector('[data-duration="hours"]');
    const minutes=picker.querySelector('[data-duration="minutes"]');
    if(hours.validity.badInput || minutes.validity.badInput)return;
    if(hours.value!=='' || minutes.value!==''){
      const total=Math.max(0,Number(hours.value)*60+Number(minutes.value));
      if(!Number.isSafeInteger(total))return;
      value=String(total);
      if(Number(minutes.value)>=60 || Number(minutes.value)<0){
        hours.value=Math.floor(total/60);
        minutes.value=total%60;
      }
    }
  }
  save('pratica:'+field.dataset.practice,value);
  const grid=field.closest('.grp')?.querySelector('.exam-grid');
  if(grid){
    const item={id:grid.closest('.point-row').querySelector('[data-point]').dataset.point};
    grid.querySelector('tfoot').innerHTML=totals(item);
  }
});
let subjects = [...initialSubjects,redacao];
let activePdf = './programa-2026.pdf';
let activeYear = 2026;
let allItems = subjects.flatMap(subject => subject.items);
function restoreProgress() {
  checked.clear();
  loadExtrasAFN();
  for (const item of allItems) {
    let value = read('p:' + item.id);
    // A chapter inherits the old block's status until individually marked.
    if (value === null && item.previousId) value = read('p:' + item.previousId);
    if (isComplete(value)) checked.add(item.id);
  }
  for(const s of subjects) if(s.id!=="redacao") for(const item of s.items) restoreParts(s,item);
}
restoreProgress();
let activeId = read('materia:cpfn');
let filter='all';
let search='';
const expanded=new Map();
function current(){return subjects.find(s=>s.id===activeId)||subjects[0];}
function totalDone(items){return items.reduce((n,item)=>n+Number(checked.has(item.id)),0);}
function percent(n,d){return d ? Math.round(n*1000/d)/10 : 0;}
function formatPercent(value){return value.toLocaleString('pt-BR')+'%';}
function renderStats(){
  const list=subjects, items=allItems, done=totalDone(items);
  const p=percent(done,items.length);
  $('pct').textContent=formatPercent(p);$('globalbar').style.width=p+'%';
  $('n-done').textContent=done;$('n-total').textContent='de '+items.length;
  const s=current(), count=totalDone(s.items), sp=percent(count,s.items.length);
  $('subject-count').textContent=count+' de '+s.items.length+' pontos concluídos';
  $('subject-percent').textContent=formatPercent(sp);$('subbar').style.width=sp+'%';
  for(const el of document.querySelectorAll('.subject-link')){
    const sub=list.find(s=>s.id===el.dataset.id);
    el.querySelector('.mini').textContent=formatPercent(percent(totalDone(sub.items),sub.items.length));
  }
}
function renderNav(){
  const list=subjects;
  const links=items=>items.map(s=>'<button type="button" class="subject-link'+(s.id===current().id?' active':'')+'" data-id="'+s.id+'"'+(s.id===current().id?' aria-current="true"':'')+'>'+icon(s.icon)+'<span>'+esc(s.name)+'</span><span class="mini"></span></button>').join('');
  $('side-list').innerHTML='<div class="nav-title">Conhecimentos gerais</div>'+links(list.filter(s=>s.scope==='geral'))+'<div class="nav-title">Conhecimento militar-naval</div>'+links(list.filter(s=>s.scope!=='geral' && s.id!=='redacao'))+'<div class="nav-title">Prática de prova</div>'+links(list.filter(s=>s.id==='redacao'));
}
function visibleItems(group){
  const matchGroup=search && normalize(group.title).includes(search);
  return group.items.filter(i=>(filter==='all'||(filter==='done')===checked.has(i.id))&&(!search||matchGroup||partMatches(arvoreAFN(current(),i))));
}
function renderGroups(focusNeighbor){
  const subject=current();
  const html=subject.groups.map((g,index)=>{
    const shown=visibleItems(g);if(!shown.length)return '';
    const key=(search||filter!=='all'?'filtered:':'all:')+g.id;
    const open=expanded.get(key)??Boolean(search||filter!=='all'||index<2);
    const rows = shown.map(item => {
      const guide = activeYear === 2026 ? referenciaDoPonto(subject, item) : null;
      let reading = '';
      if (guide) {
        const [, index, objective] = guide;
        const book = BIBLIOGRAFIA_2026[subject.id][index];
        reading = '<div class="point-references"><a href="#obra-'+subject.id+'-'+index+'" data-book>'+
          esc(book)+'</a><p>'+esc(objective)+'</p></div>';
      }
      if(subject.id!=='redacao')return '<div class="point-row">'+markupAFN(subject,g,item)+reading+'</div>';
      return '<div class="point-row"><label class="point"><input type="checkbox" data-point="'+item.id+
        '" '+(checked.has(item.id)?'checked':'')+'><span>'+esc(item.text)+'</span></label>'+
        practiceInputs(item)+reading+'</div>';
    }).join('');
    return '<details class="grp" data-group="'+g.id+'" data-key="'+key+'" '+(open?'open':'')+'><summary>'+icon('down')+'<span>'+esc(g.title)+'</span><span class="gnum" title="Pontos concluídos no tópico">'+totalDone(g.items)+' / '+g.items.length+'</span></summary>'+rows+'</details>';
  }).join('');
  const empty=search?'Nenhum ponto encontrado para essa busca.':filter==='done'?'Nenhum ponto concluído nesta matéria.':'Você concluiu todos os pontos desta matéria.';
  $('groups').innerHTML=html||'<div class="empty" role="status">'+empty+'</div>';
  for(const box of $('groups').querySelectorAll('[data-partial]'))box.indeterminate=true;
  if(focusNeighbor!==undefined){
    const boxes=Array.from($('groups').querySelectorAll('details[open] input[data-point]'));
    const next=boxes[Math.min(focusNeighbor,boxes.length-1)]||$('filters').querySelector('[aria-pressed=true]');
    next?.focus({preventScroll:true});
  }
}
function renderBibliografia(subject) {
  const books = activeYear === 2026 ? BIBLIOGRAFIA_2026[subject.id] : null;
  const panel = $('bibliografia');
  if (!books) {
    panel.replaceChildren();
    return;
  }
  const entries = books.map((book, index) =>
    '<li id="obra-'+subject.id+'-'+index+'" tabindex="-1">'+esc(book)+'</li>').join('');
  panel.innerHTML = '<details class="grp" open><summary>'+icon('down')+'<span>Bibliografia do edital</span></summary>'+
    '<ol>'+entries+'</ol><a class="bibliografia-pdf" href="'+activePdf+'#page='+PAGINAS_BIBLIOGRAFIA[subject.id]+
    '" target="_blank" rel="noopener">Ver referências completas no PDF</a></details>';
}

$('groups').addEventListener('click', event => {
  const link = event.target.closest('[data-book]');
  if (!link) return;
  event.preventDefault();
  const entry = $(link.hash.slice(1));
  entry.closest('details').open = true;
  entry.focus();
  entry.scrollIntoView({block:'nearest'});
});

function render(){
  const s=current();
  renderNav();renderStats();
  renderBibliografia(s);
  $('subject').textContent=s.name;$('subject-icon').innerHTML=icon(s.icon);$('scope').textContent=s.scope==='geral'?'Conhecimentos gerais':'Conhecimento militar-naval';
  $('page-ref').textContent='Programa · pág. '+s.pages;$('page-ref').href=activePdf+'#page='+parseInt(s.pages,10);
  const writing = s.id==='redacao' && !s.items.length;
  if (s.id==='redacao') $('scope').textContent='Prática de prova';
  $('page-ref').hidden=!s.pages;
  for (const selector of ['.tools','#groups','.subject-progress','.study-head .baseline']) {
    document.querySelector(selector).hidden=writing;
  }
  renderMaterials(s);
  $('find').value=search;
  for(const el of $('filters').children)el.setAttribute('aria-pressed',el.dataset.filter===filter);
  renderGroups();
}
const subjectsToggle = $('subjects-toggle');
const compactSubjects = window.matchMedia('(max-width: 760px)');
subjectsToggle.addEventListener('click', () => {
  subjectsToggle.setAttribute('aria-expanded', subjectsToggle.getAttribute('aria-expanded') !== 'true');
});
function closeCompactSubjects() {
  subjectsToggle.setAttribute('aria-expanded', 'false');
}
function selectSubject(id){
  $('performance-open').removeAttribute('aria-current');
  $('performance').hidden=true;$('checklist').hidden=false;
  activeId=id;save('materia:cpfn',id);filter='all'; search='';
  render();
  if (compactSubjects.matches) {
    closeCompactSubjects();
    $('subject').focus();
  } else {
    $('side-list').querySelector('[aria-current]')?.focus({preventScroll:true});
  }
}
$('side-list').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)selectSubject(b.dataset.id);});
$('filters').addEventListener('click',e=>{
  const b=e.target.closest('[data-filter]');if(!b)return;
  filter=b.dataset.filter;
  for(const el of $('filters').children)el.setAttribute('aria-pressed',el===b);
  renderGroups();
});
$('find').addEventListener('input',e=>{search=normalize(e.target.value);renderGroups();});
$('groups').addEventListener('click',e=>{
  const custom=e.target.closest('[data-add],[data-remove]');
  if(custom)return editExtraAFN(custom);
  const toggle=e.target.closest('[data-expand]');
  if(toggle){
    expanded.set((search?'find:'+search+':':'')+'sub:'+toggle.dataset.expand,toggle.getAttribute('aria-expanded')!=='true');
    renderGroups();
    Array.from($('groups').querySelectorAll('[data-expand]')).find(b=>b.dataset.expand===toggle.dataset.expand)?.focus({preventScroll:true});
    return;
  }
  const summary=e.target.closest('summary');if(summary)expanded.set(summary.parentElement.dataset.key,!summary.parentElement.open);
});
$('groups').addEventListener('change',e=>{
  if(e.target.matches('[data-sub]'))return changeAFN(e.target);
  const box=e.target.closest('[data-point]');if(!box)return;
  const id=box.dataset.point;
  if(box.checked)checked.add(id);else checked.delete(id);
  save('p:'+id,box.checked?'1@'+localDay(new Date()):'0');
  const row=box.closest('.grp');
  const group=current().groups.find(g=>g.id===row.dataset.group);
  row.querySelector('.gnum').textContent=totalDone(group.items)+' / '+group.items.length;
  renderStats();
  $('announce').textContent=$('subject-count').textContent+' em '+current().name+'.';
  if(filter!=='all'){
    const index=Array.from($('groups').querySelectorAll('details[open] input[data-point]')).indexOf(box);renderGroups(index);
  }
});
const backupDialog = $('backup-dialog');
const backupStatus = $('backup-status');
const progressPrefix = prefix + 'p:';

const exportDialog = $('backup-export');
const downloadLink = $('backup-download');
const exportStatus = $('backup-export-status');
$('backup-save').addEventListener('click', () => {
  $('pdf-menu').open = false;
  downloadLink.hidden = true;
  $('backup-fallback').hidden = true;
  $('backup-fallback').open = false;
  exportDialog.showModal();
  try {
    const entries = Object.keys(localStorage)
      .filter(key => key.startsWith(progressPrefix))
      .map(key => [key.slice(progressPrefix.length), localStorage.getItem(key)])
      .filter(([, value]) => value === '0' || isComplete(value));
    const practice=practiceKeys.map(key=>[key,read('pratica:'+key)]).filter(([,v])=>v!==null);
    const data = JSON.stringify({format:'mapa-fn-progresso', version:2, entries, practice});
    downloadLink.href = URL.createObjectURL(new Blob([data], {type:'application/json'}));
    downloadLink.hidden = false;
    $('backup-json').value = data;
    $('backup-fallback').hidden = false;
    exportStatus.textContent = 'Clique abaixo para baixar seu progresso.';
  } catch {
    exportStatus.textContent = 'Não foi possível salvar o backup do progresso.';
  }
});

exportDialog.addEventListener('close', () => {
  if (downloadLink.hasAttribute('href')) URL.revokeObjectURL(downloadLink.href);
  downloadLink.removeAttribute('href');
  $('pdf-menu').querySelector('summary').focus();
});

$('backup-restore').addEventListener('click', () => {
  $('pdf-menu').open = false;
  backupStatus.textContent = '';
  backupDialog.showModal();
});
backupDialog.addEventListener('close', () => $('pdf-menu').querySelector('summary').focus());

$('backup-file').addEventListener('change', async event => {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;
  input.disabled = true;
  backupStatus.textContent = '';
  try {
    const backup = JSON.parse(await file.text());
    if (backup?.format !== 'mapa-fn-progresso' || ![1,2].includes(backup.version) ||
        !Array.isArray(backup.entries) || !backup.entries.every(entry =>
          Array.isArray(entry) && entry.length === 2 && typeof entry[0] === 'string' &&
          entry[0].length > 0 && (entry[1] === '0' || isComplete(entry[1])))) {
      throw new TypeError('Arquivo inválido');
    }
    const practice=backup.practice ?? [];
    if(!Array.isArray(practice) || !practice.every(entry=>Array.isArray(entry) && entry.length===2 &&
        practiceKeys.includes(entry[0]) && typeof entry[1]==='string')) throw new TypeError('Treinos inválidos');
    const changes=backup.entries.map(([id,value])=>[progressPrefix+id,value])
      .concat(practice.map(([key,value])=>{
        const fullKey='pratica:'+key;
        if(!essayKey(fullKey))return [prefix+fullKey,value];
        const score=backup.version===1?oldEssay(value):value;
        if(score===null)throw new TypeError('Nota inválida');
        return [prefix+fullKey+':100',score];
      }));
    const before = new Map();
    try {
      for (const [key, value] of changes) {
        if (!before.has(key)) before.set(key, localStorage.getItem(key));
        localStorage.setItem(key, value);
      }
    } catch (error) {
      for (const [key, value] of before) {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      }
      throw error;
    }
    restoreProgress();
    renderStats();
    renderGroups();
    backupStatus.textContent = 'Progresso restaurado. ' + totalDone(allItems) + ' pontos concluídos na grade atual.';
  } catch (error) {
    backupStatus.textContent = error instanceof SyntaxError || error instanceof TypeError
      ? 'Escolha um arquivo JSON exportado pelo '+projectName+'.'
      : 'O navegador não conseguiu restaurar o progresso.';
  } finally {
    input.value = '';
    input.disabled = false;
  }
});

window.addEventListener('storage',e=>{
  if (e.key !== null && !['p:','pratica:'].some(part=>e.key.startsWith(prefix+part))) return;
  restoreProgress();
  renderStats();renderGroups();
  if (!$('performance').hidden) drawCharts();

});
render();

function installEdition(edition) {
  const oldPdf=activePdf;
  activeYear=edition.year;
  activePdf=URL.createObjectURL(edition.pdf);
  subjects=edition.subjects.map(s=>({...s,items:s.groups.flatMap(g=>g.items)}));
  if (!subjects.some(s=>s.id===redacao.id)) subjects.push(redacao);
  allItems=subjects.flatMap(s=>s.items);
  $('current-pdf').href=activePdf;
  $('exam-year').textContent=String(edition.year)==='2026'?'2026/2027':String(edition.year);
  document.title=projectName+' · '+edition.year;
  expanded.clear();
  filter='all'; search='';
  restoreProgress();
  render();
  if (!$('performance').hidden) drawCharts();
  if (oldPdf.startsWith('blob:')) URL.revokeObjectURL(oldPdf);
}

function localDay(date) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}
function isComplete(value) {
  return value === '1' || /^1@\d{4}-\d{2}-\d{2}$/.test(value);
}
function reportRange(date, period) {
  const start = new Date(date);
  const end = new Date(date);
  if (period === 'semanal') {
    start.setDate(date.getDate() - (date.getDay()+6)%7);
    end.setTime(start.getTime());
    end.setDate(start.getDate()+6);
  } else if (period === 'mensal') {
    start.setDate(1);
    end.setMonth(date.getMonth()+1,0);
  } else {
    // Exclude the matching boundary three months ago, include today.
    start.setMonth(date.getMonth()-2,0);
    const lastDay = start.getDate();
    start.setDate(Math.min(date.getDate(),lastDay)+1);
  }
  return [localDay(start),localDay(end)];
}
$('summary-open').onclick = () => {
  $('summary-status').textContent = '';
  $('summary-download').hidden = true;
  $('study-report').showModal();
};
$('summary-period').onclick = event => {
  const period = event.target.closest('button')?.value;
  if (!period) return;
  const [start,end] = reportRange(new Date(),period);
  const display = day => day.split('-').reverse().join('/');
  const reportYear = $('exam-year').textContent.trim();
  const lines = ['Relatório para revisão espaçada', projectName+' · '+reportYear+' — Resumo '+period, display(start)+' a '+display(end)];
  let count = 0;
  for (const subject of subjects) {
    const rows = [];
    for (const group of subject.groups) {
      for (const item of group.items) {
        const root=arvoreAFN(subject,item);
        if(root.children.length && root.leaves.some(id=>read('p:'+id)!==null)){
          const include=node=>{
            if(node.children.length)return node.children.forEach(include);
            const value=read('p:'+node.id),day=value?.slice(2);
            if(isComplete(value) && day>=start && day<=end)
              rows.push({day,group,item:{text:[item.text,...node.path].join(' › ')},guide:null});
          };
          include(root);
          continue;
        }
        const value = read('p:'+item.id) ?? (item.previousId && read('p:'+item.previousId));
        const day = value?.slice(2);
        if (isComplete(value) && day >= start && day <= end) {
          const guide = activeYear === 2026 ? referenciaDoPonto(subject,item) : null;
          rows.push({day, group, item, guide});
        }
      }
    }
    if (rows.length) lines.push('', subject.name);
    let previousDay, previousGroup;
    for (const {day, group, item, guide} of rows.sort((a,b)=>a.day.localeCompare(b.day))) {
      if (day !== previousDay) {
        lines.push(display(day));
        previousDay = day;
        previousGroup = null;
      }
      if (group !== previousGroup) lines.push('  '+group.title);
      previousGroup = group;
      lines.push('    • '+item.text);
      for(const field of item.fields || []){
        const value=read('pratica:'+item.id+'-'+field);
        if(value){
          const isTime=field.startsWith('tempo');
          const label=isTime?practiceLabels[field].replace(' (minutos)',''):practiceLabels[field];
          lines.push('      '+label+': '+(isTime?formatDuration(metric(item,field)):value));
        }
      }
      if (guide) {
        lines.push('      Leitura sugerida: '+BIBLIOGRAFIA_2026[subject.id][guide[1]],
                   '      O que revisar: '+guide[2]);
      }
    }
    count += rows.length;
  }
  const link = $('summary-download');
  if (link.hasAttribute('href')) URL.revokeObjectURL(link.href);
  $('summary-status').textContent = count ? count+' ponto(s) no resumo.' : 'Nenhum ponto com data de estudo nesse período.';
  if (!count) return;
  link.href = URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  link.download = 'resumo-'+period+'-'+start+'.txt';
  link.click();
};

function averageRecorded(series){
  const values=series.filter(value=>value!==null);
  return values.length?sumMetric(values)/values.length:null;
}
function completeSum(values){
  return values.every(value=>value!==null)?sumMetric(values):null;
}
function performanceData(groups){
  const exams=groups.map(({items:[essay,objective]})=>{
    const hits=disciplines.map((_,i)=>{
      const value=metric(objective,'acertos-'+i);
      return Number.isInteger(value) && value<=limits[i]?value:null;
    });
    const times=disciplines.map((_,i)=>metric(objective,'tempo-'+i));
    const essayScore=metric(essay,'nota');
    const essayTime=metric(essay,'tempo');
    return {hits,times,essayScore:essayScore<=100?essayScore:null,essayTime,
      objectiveHits:completeSum(hits),objectiveTime:completeSum(times),
      finalScore:result(objective,'nota',true),totalTime:completeSum([...times,essayTime])};
  });
  return {
    considered:exams.filter(e=>e.hits.some(v=>v!==null) || e.times.some(v=>v!==null) ||
      e.essayScore!==null || e.essayTime!==null).length,
    objectiveHits:averageRecorded(exams.map(e=>e.objectiveHits)),
    objectiveTime:averageRecorded(exams.map(e=>e.objectiveTime)),
    finalScore:averageRecorded(exams.map(e=>e.finalScore)),
    totalTime:averageRecorded(exams.map(e=>e.totalTime)),
    subjects:[...disciplines,'Redação'].map((name,i)=>{
      const essay=i===disciplines.length;
      return {name,limit:essay?100:limits[i],score:averageRecorded(exams.map(e=>essay?e.essayScore:e.hits[i])),
        time:averageRecorded(exams.map(e=>essay?e.essayTime:e.times[i]))};
    })
  };
}
function chartRow(label,score,limit,time){
  const width=100*(score??0)/limit;
  const band=width<50?" low":width>70?" high":"";
  return '<tr><th scope="row">'+label+'</th><td><b>'+fmt(score,2)+' / '+limit+'</b>'+
    '<span class="perf-track'+band+'" aria-hidden="true"><i style="width:'+width+'%"></i></span></td>'+
    '<td>'+formatDuration(time)+'</td></tr>';
}
function performanceTable(label,rows){
  return '<table class="perf-table" aria-label="'+label+'"><thead><tr><th scope="col">'+label+
    '</th><th scope="col">Média</th><th scope="col">Tempo médio</th></tr></thead><tbody>'+rows+'</tbody></table>';
}
function studyCompletionRecords(){
  const records=new Map();
  function record(id,value,subject){
    if(!isComplete(value))return;
    records.set(id,{id,day:value==='1'?null:value.slice(2),subject:subject.name});
  }
  function parentRecord(item,subject){
    const value=read('p:'+item.id);
    if(value!==null)record(item.id,value,subject);
    else if(item.previousId)record(item.previousId,read('p:'+item.previousId),subject);
  }
  for(const subject of subjects)for(const group of subject.groups)for(const item of group.items){
    const root=arvoreAFN(subject,item);
    if(root.children.length && root.leaves.some(id=>read('p:'+id)!==null)){
      for(const id of root.leaves)record(id,read('p:'+id),subject);
    }else parentRecord(item,subject);
  }
  return [...records.values()];
}

function drawCharts(){
  const data=performanceData(practiceGroups);
  const overall=chartRow('Acertos na objetiva',data.objectiveHits,questionCount,data.objectiveTime)+
    chartRow('Média final',data.finalScore,100,data.totalTime);
  const subjects=data.subjects.map(s=>chartRow(s.name,s.score,s.limit,s.time)).join('');
  $('charts').innerHTML='<div class="perf-heading"><p class="perf-count">Simulados considerados: <strong>'+data.considered+'</strong></p>'+
    '</div><div id="study-activity"></div><section><h3>Por simulado</h3>'+
    performanceTable('Prova',overall)+'</section><section><h3>Por matéria</h3>'+
    performanceTable('Matéria',subjects)+'</section><p class="perf-caption">Cada média considera os simulados com registro naquele campo. Para o tempo da prova completa, preencha as cinco matérias e a redação.</p>';
  renderStudyActivity($('study-activity'),studyCompletionRecords());
}
$('performance-open').onclick=()=>{
  $('checklist').hidden=true;
  $('performance').hidden=false;
  const previous=$('side-list').querySelector('[aria-current]');
  previous?.classList.remove('active');
  previous?.removeAttribute('aria-current');
  $('performance-open').setAttribute('aria-current','true');
  drawCharts();
  if (compactSubjects.matches) closeCompactSubjects();
  $('performance-title').focus();
};

