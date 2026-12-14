(()=>{
'use strict';
// The printed programme separates shared subjects, CPA/CAP and CPFN.
// References and bibliographies never become checklist points.
function clean(text) {
  return text.replaceAll('Ɵ', 'ti').replaceAll('Ʃ', 'tt').replaceAll('ơ', 'tí')
    .replaceAll('İ', 'fí').replaceAll('ﬁ', 'fi').replaceAll('ﬂ', 'fl').normalize('NFC').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
}

function key(text) {
  return clean(text).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function heading(text) {
  return text === text.toLocaleUpperCase('pt-BR') && /\p{L}/u.test(text);
}

function displayTitle(text) {
  const value = clean(text).replace(/:\s*$/, '');
  return heading(value) ? value[0] + value.slice(1).toLocaleLowerCase('pt-BR') : value;
}

const known = new Map(Object.entries({
  portugues: 'portugues', 'lingua portuguesa': 'portugues', matematica: 'matematica',
  'historia militar naval': 'historia', 'geografia economica': 'geografia',
  legislacao: 'legislacao', 'doutrina e manuais': 'manuais'
}));

function findYear(lines, filename) {
  for (const source of [lines.slice(0,80).map(l => l.text).join(' '), filename]) {
    const match = source.match(/(?:\b(?:CA[\s/-]*AA[\s/-]*)?AFN|\bFN|\b(?:programa|edital)(?:\s+de)?)\s*[()_/:. -]*((?:19|20)\d{2})\b/i);
    if (match) return Number(match[1]);
  }
  const years = [...new Set(filename.match(/(?:19|20)\d{2}/g) || [])];
  return years.length === 1 ? Number(years[0]) : null;
}

function parseSections(lines) {
  let zone = '', subject, group, bibliography = false, hasFN = false;
  const data = new Map();
  function start(id, title, page) {
    if (!data.has(id)) data.set(id, {id, name:displayTitle(title), scope:zone, groups:[], start:page, end:page});
    subject = data.get(id);
    group = null;
    bibliography = false;
  }
  function addGroup(title) {
    group = {title:displayTitle(title), lines:[]};
    subject.groups.push(group);
  }
  const list = lines.map(({text,page}) => ({text:clean(text),page})).filter(l => l.text);
  for (let i=0; i<list.length; i++) {
    let {text,page} = list[i];
    const k = key(text);
    if (!k || /^(?:pagina |pag )?\d+(?: de \d+)?$/.test(k)) continue;
    if (/^conhecimentos? gerais$/.test(k)) {
      zone='geral'; subject=null; bibliography=false; continue;
    }
    if (/^(?:corpo de pracas (?:de |dos )?fuzileiros navais(?: cpfn)?|cpfn|fuzileiros navais(?: cpfn)?)$/.test(k)) {
      zone='cpfn'; hasFN=true; subject=null; bibliography=false; continue;
    }
    if (/^corpo de pracas da armada|^corpo auxiliar de pracas|^conhecimentos? militar naval$/.test(k)) {
      zone=''; subject=null; continue;
    }
    if (!zone) continue;
    if (/^bibliografia(?: basica| complementar| sugerida)?$/.test(k)) {
      bibliography=true; group=null; continue;
    }
    if (known.has(k)) {
      start(known.get(k),text,page); continue;
    }
    if (zone==='cpfn' && /^(?:manual |doutrina militar naval)/i.test(text) && heading(text)) {
      if (subject?.id!=='manuais' || bibliography) start('manuais','Doutrina e manuais',page);
      addGroup(text); continue;
    }
    const isHeading = heading(text) && !/^[•–—-]/.test(text);
    if ((!subject || bibliography) && isHeading && !text.endsWith(':')) {
      // A new subject must open a section with programme points.
      const next = list[i+1]?.text || '';
      if (/^[-•–—]/.test(next) || heading(next) || /^[A-ZÀ-Ú ]+\s[-–—]\s/u.test(next)) {
        start('materia-'+k.replaceAll(' ','-'),text,page);
      }
      continue;
    }
    if (bibliography || !subject) continue;
    if (isHeading && list[i+1] && !text.endsWith(':') && text.includes('(') && !text.includes(')') && heading(list[i+1].text)) {
      text += ' '+list[++i].text;
    }
    const inline = text.match(/^(.+?)\s+[-–—]\s+(.+)$/);
    if (inline && heading(inline[1]) && !isHeading) {
      addGroup(inline[1]); text=inline[2];
    } else if (heading(text) && !/^[-•–—]/.test(text)) {
      addGroup(text); continue;
    }
    if (!group) addGroup(subject.name);
    group.lines.push(text);
    subject.end=page;
  }
  if (!hasFN) throw new Error('Não encontrei a seção de Fuzileiros Navais. Escolha o PDF do programa com a seção CPFN e o conteúdo das matérias.');
  return [...data.values()].map(s => ({
    ...s, pages:s.start===s.end ? String(s.start) : s.start+'–'+s.end,
    groups:s.groups.map(g => ({title:g.title, units:splitUnits(g.lines,s.id)})).filter(g=>g.units.length)
  })).filter(s=>s.groups.length);
}

function splitUnits(lines, subjectId) {
  const hasBullets=lines.some(t=>/^[-–—•]\s*/.test(t));
  const phrases=[];
  for (const text of lines) {
    const bullet = /^[-–—•]\s*/.test(text);
    const previous=phrases.at(-1);
    if (!previous || bullet || (!hasBullets && subjectId !== 'matematica' && /[;.](?:\s*e)?$/i.test(previous))) {
      phrases.push(text.replace(/^[-–—•]\s*/, ''));
    } else {
      phrases[phrases.length-1]=previous+' '+text;
    }
  }
  const parts = hasBullets ? phrases : phrases.flatMap(t=>t.split(/;\s*(?:e\s+)?/i));
  return parts.map(t=>t.replace(/[;.](?:\s*e)?\s*$/i,'').trim()).filter(t=>t && t!=='e');
}

let pdfScripts;
function loadPdfScripts(){
  if(!pdfScripts){
    pdfScripts=Promise.all(['pdf.worker.min','pdf.min'].map(name=>new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='./pdfjs/'+name+'.js';
      script.onload=resolve;
      script.onerror=()=>reject(new Error('Não foi possível abrir o leitor de PDF. Confira a pasta pdfjs da aplicação.'));
      document.head.append(script);
    }))).catch(error=>{pdfScripts=null;throw error;});
  }
  return pdfScripts;
}
async function readLines(file) {
  await loadPdfScripts();
  const pdf=globalThis.pdfjsLib;
  const loading = pdf.getDocument({data: new Uint8Array(await file.arrayBuffer()), isEvalSupported:false, useSystemFonts:true});
  try {
    const doc = await loading.promise;
    const lines=[];
    for (let page=1;page<=doc.numPages;page++) {
      const sheet=await doc.getPage(page);
      const content=await sheet.getTextContent();
      let line='', lastY=0;
      function flush(){ if (line.trim()) lines.push({text:line.trim(),page}); line=''; }
      for(const item of content.items) {
        if (item.str===undefined) continue;
        const y=item.transform[5];
        if(line && Math.abs(y-lastY)>2) flush();
        line+=item.str; lastY=y;
        if(item.hasEOL) flush();
      }
      flush(); sheet.cleanup();
    }
    if (!lines.length) throw new Error('O PDF não tem texto selecionável. Envie o programa com texto ou uma cópia com OCR.');
    return lines;
  } finally { await loading.destroy(); }
}

function chapterTexts(text) {
  const match=text.match(/^(.+?)\s*\(T[íi]tulo\s+([IVXLCDM]+)\s*[:–—-]\s*Cap(?:[íi]tulos?|s)?\.?\s*(\d+)(.*?)\)$/i);
  if (!match) return [text];
  const tail=match[4].replace(/cap(?:[íi]tulos?|s)?\.?\s*/gi,'');
  const numbers=[Number(match[3])];
  let rest=tail.trim();
  while (rest) {
    const next=rest.match(/^(ao|a|até|[-–—]|,|e)\s*(\d+)\b\s*/i);
    if (!next) return [text];
    const end=Number(next[2]), last=numbers.at(-1);
    if (end>1000 || end<=last) return [text];
    if (/^(?:ao|a|até|[-–—])$/i.test(next[1])) {
      for(let n=last+1;n<end;n++) numbers.push(n);
    }
    numbers.push(end);
    rest=rest.slice(next[0].length).trim();
  }
  return numbers.map(n=>'Capítulo '+n+' · '+match[1].trim()+' (Título '+match[2].toUpperCase()+')');
}

function catalogueFor(id, base, source) {
  const lookup=new Map();
  for(const [gi,group] of (source[id] || []).entries()) {
    let offset=0;
    for(const [ui,[original,count]] of group.units.entries()) {
      const target=base.groups[id==='portugues' ? ui : gi];
      const start=id==='portugues' ? 0 : offset;
      const entries=target.items.slice(start,start+count);
      const labels=entries.flatMap(entry=>typeof entry==='string' ? [entry] : entry.chapters.map(n=>
        'Capítulo '+n+' · '+entry.topic+' (Título '+entry.title+')'));
      lookup.set(key(group.title)+'|'+key(original),{title:target.title,labels});
      offset+=count;
    }
  }
  return lookup;
}

const safeId = value => encodeURIComponent(value).replaceAll("'",'%27');

function makeGrid(raw, templates, aliases, previous, originalGrid = []) {
  const subjects=[];
  for (const section of raw) {
    const base=templates.find(s=>s.id===section.id);
    const catalogue=catalogueFor(section.id,base,aliases);
    const grouped=new Map();
    function append(title, texts) {
      const groupKey=key(title);
      if (!grouped.has(groupKey)) grouped.set(groupKey,{title,items:new Map()});
      const group=grouped.get(groupKey);
      for(const text of texts) if (key(text)) group.items.set(key(text),text);
    }
    for(const group of section.groups) {
      const gKey=key(group.title);
      const gi=aliases[section.id]?.findIndex(g=>key(g.title)===gKey) ?? -1;
      const defaultTitle=gi>=0 && section.id!=='portugues' ? base.groups[gi].title : group.title;
      for(const unit of group.units) {
        const match=catalogue.get(gKey+'|'+key(unit));
        if (match) append(match.title,match.labels);
        else append(defaultTitle,chapterTexts(unit));
      }
    }
    const qualified=new Map(), candidates=new Map(), occurrences=new Map();
    for (const edition of [originalGrid,previous]) {
      for (const group of edition.find(s=>s.id===section.id)?.groups || []) {
        for (const item of group.items) qualified.set(key(group.title)+'|'+key(item.text),item);
      }
    }
    for (const item of qualified.values()) {
      const text=key(item.text);
      const candidate=candidates.get(text);
      candidates.set(text,candidate===undefined || candidate?.id===item.id ? item : null);
    }
    for(const group of grouped.values()) for(const text of group.items.keys())
      occurrences.set(text,1+(occurrences.get(text)||0));
    const groups=[];
    for(const [gKey,group] of grouped) {
      const id=section.id+'-grupo-'+safeId(gKey);
      const items=[];
      for(const [tKey,text] of group.items) {
        let earlier=qualified.get(gKey+'|'+tKey);
        if(!earlier && section.scope==='geral' && occurrences.get(tKey)===1) earlier=candidates.get(tKey);
        items.push(earlier ? {...earlier,text} : {text,id:'ed-'+safeId([section.id,gKey,tKey].join('|'))});
      }
      if(items.length) groups.push({id,title:group.title,items});
    }
    if(groups.length) subjects.push({id:section.id,scope:section.scope,name:base?.name || section.name,
      pages:section.pages,icon:base?.icon || 'book',groups});
  }
  if (!subjects.some(s=>s.scope==='geral')) {
    throw new Error('Envie o programa completo com Conhecimentos Gerais e a seção de Fuzileiros Navais.');
  }
  if (!subjects.some(s=>s.scope==='cpfn')) {
    throw new Error('Não consegui identificar os tópicos do programa de Fuzileiros Navais neste PDF.');
  }
  return subjects;
}

const menu=document.getElementById('pdf-menu');
const dialog=document.getElementById('import-dialog');
const picker=document.getElementById('new-pdf');
const message=document.getElementById('import-message');
const yearForm=document.getElementById('year-form');
let draft=null, revision=null, database=null;
let changes;
try { if(typeof BroadcastChannel==='function') changes=new BroadcastChannel('fn-edital'); } catch {}

function openDatabase() {
  if (!database) database=new Promise((resolve,reject)=>{
    const request=indexedDB.open('mapa-fn-editais',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('programa');
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{
      const db=request.result;
      db.onversionchange=()=>{db.close(); database=null;};
      resolve(db);
    };
  }).catch(error=>{database=null; throw error;});
  return database;
}

async function loadEdition() {
  const atStart=revision;
  const db=await openDatabase();
  const edition=await new Promise((resolve,reject)=>{
    const request=db.transaction('programa').objectStore('programa').get('atual');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
  if (edition && revision===atStart && edition.revision!==revision) {
    installEdition(edition);
    revision=edition.revision;
  }
}

async function storeEdition(edition,expected) {
  const db=await openDatabase();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('programa','readwrite');
    const store=tx.objectStore('programa');
    const request=store.get('atual');
    let conflict=false;
    request.onsuccess=()=>{
      if ((request.result?.revision ?? null)!==expected) {
        conflict=true;
        tx.abort();
      } else store.put(edition,'atual');
    };
    tx.oncomplete=resolve;
    tx.onabort=()=>reject(new Error(conflict ? 'Outra aba atualizou o edital. Selecione o PDF novamente.' : 'O navegador não conseguiu salvar o PDF. Confira o espaço disponível e tente novamente.'));
  });
}

const ready=loadEdition().catch(()=>{});
changes?.addEventListener('message',()=>loadEdition().catch(()=>{}));
window.addEventListener('pageshow',event=>{if(event.persisted) loadEdition().catch(()=>{});});
window.addEventListener('focus',()=>loadEdition().catch(()=>{}));

document.getElementById('update-pdf').addEventListener('click',()=>{
  menu.open=false;
  dialog.showModal();
});
document.getElementById('current-pdf').addEventListener('click',()=>{menu.open=false;});
document.addEventListener('pointerdown',event=>{if (!menu.contains(event.target)) menu.open=false;});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.open) {menu.open=false; menu.querySelector('summary').focus();}
});
document.getElementById('import-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{menu.querySelector('summary').focus();});

async function apply(year) {
  const {file,grid,expected}=draft;
  const edition={year,subjects:grid,pdf:file.slice(0,file.size,'application/pdf'),revision:typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')};
  await storeEdition(edition,expected);
  installEdition(edition);
  revision=edition.revision;
  changes?.postMessage(revision);
  yearForm.hidden=true;
  draft=null;
  message.textContent='FN '+year+' atualizado. '+allItems.length+' pontos no programa. '+checked.size+(checked.size===1 ? ' já marcado como concluído.' : ' já marcados como concluídos.');
}

function explain(error) {
  if(error?.name==='PasswordException') return 'O PDF está protegido por senha. Selecione uma cópia que permita a leitura.';
  if(error?.name==='InvalidPDFException') return 'Não foi possível ler o PDF. Escolha um arquivo PDF válido.';
  if(error?.name==='QuotaExceededError') return 'Espaço insuficiente no navegador para salvar o novo edital.';
  if(error?.message && /^[A-ZÀ-Ú].*(?:edital|PDF|programa|navegador|aba)/i.test(error.message)) return error.message;
  return 'Não foi possível atualizar o edital. Verifique se o PDF contém o programa em texto e se o navegador permite salvar arquivos.';
}

function busy(value) {
  picker.disabled=value;
  document.querySelector('#year-form button').disabled=value;
}
picker.addEventListener('change',async()=>{
  const file=picker.files[0];
  if(!file) return;
  picker.value='';
  yearForm.hidden=true;
  draft=null;
  busy(true);
  message.textContent='Lendo o programa e comparando os tópicos…';
  try {
    await ready;
    await loadEdition();
    const expected=revision;
    const lines=await readLines(file);
    const raw=parseSections(lines);

    const grid=makeGrid(raw,PROGRAMA,aliases,subjects,initialSubjects);
    const year=findYear(lines,file.name);
    draft={file,grid,expected};
    if(year) await apply(year);
    else {
      yearForm.hidden=false;
      document.getElementById('import-year').value='';
      message.textContent='Identifiquei as matérias. Informe o ano da edição para concluir.';
      document.getElementById('import-year').focus();
    }
  } catch(error) {
    draft=null;
    message.textContent=explain(error)+' O mapa anterior foi preservado.';
  } finally { busy(false); }
});

yearForm.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!draft || !yearForm.reportValidity()) return;
  busy(true);
  try { await apply(Number(document.getElementById('import-year').value)); }
  catch(error) {message.textContent=explain(error)+' O mapa anterior foi preservado.';}
  finally {busy(false);}
});

})();

;(() => {
  const menu = document.getElementById('pdf-menu');
  if (!menu) return;
  function positionHints() {
    if (!menu.open) return;
    const box = menu.querySelector('.pdf-options').getBoundingClientRect();
    const needed = Math.min(box.width, 16 * parseFloat(getComputedStyle(document.documentElement).fontSize)) + 20;
    const side = document.documentElement.clientWidth - box.right >= needed ? 'right'
      : box.left >= needed ? 'left' : 'below';
    for (const item of menu.querySelectorAll('.option-help')) item.dataset.side = side;
  }
  menu.addEventListener('toggle', positionHints);
  window.addEventListener('resize', positionHints);
  positionHints();
})();
