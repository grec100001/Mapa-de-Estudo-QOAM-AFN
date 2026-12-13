// Roteiro de estudo complementar. Os pontos e pesos do edital continuam em programa.js.
const roteiroAFN = {
  portugues: {
    'Classes de palavras': ['Substantivos','Artigos','Adjetivos','Numerais','Pronomes',
      {nome:'Verbos',itens:['Regulares','Irregulares','Anômalos','Defectivos','Abundantes','Auxiliares e principais','Pronominais','Impessoais','De ligação','Transitivos e intransitivos']},
      'Advérbios','Preposições','Conjunções','Interjeições'],
    'Flexão verbal':'Pessoa e número|Tempos do indicativo|Tempos do subjuntivo|Imperativo|Infinitivo, gerúndio e particípio|Vozes verbais',
    'Flexão nominal':'Gênero|Número|Grau',
    'Interpretação de textos':'Tema e tese|Inferências|Pressupostos e subentendidos|Intenção do autor',
    'Compreensão de textos':'Informações explícitas|Ideias principais e secundárias',
    'Reescritura de textos':'Paráfrase|Substituições|Preservação do sentido e da correção',
    'Coesão':'Referencial|Sequencial|Lexical',
    'Coerência':'Continuidade temática|Progressão|Não contradição',
    'Intertextualidade':'Explícita|Implícita',
    'Processos de formação de palavras':'Derivação|Composição|Abreviação e siglas|Outros processos',
    'Termos da oração':'Sujeito|Predicado|Complementos verbais|Complemento nominal|Agente da passiva|Adjuntos|Aposto|Vocativo',
    'Subordinação':'Substantivas|Adjetivas|Adverbiais|Reduzidas',
    'Coordenação':'Assindéticas|Aditivas|Adversativas|Alternativas|Conclusivas|Explicativas',
    'Concordância nominal':'Regra geral|Casos especiais',
    'Concordância verbal':'Sujeito simples|Sujeito composto|Verbos impessoais|Casos especiais',
    'Regência nominal':'Substantivos|Adjetivos|Advérbios',
    'Regência verbal':'Transitividade|Preposições exigidas|Mudanças de sentido|Crase',
    'Função e emprego dos pronomes relativos':'Antecedente|Função sintática|Regência e preposição',
    'Colocação pronominal':'Próclise|Mesóclise|Ênclise|Locuções verbais',
    'Acentuação gráfica':'Monossílabos tônicos|Oxítonas|Paroxítonas|Proparoxítonas|Hiatos|Acentos diferenciais',
    'Pontuação':'Vírgula|Ponto e vírgula|Dois-pontos|Travessão e parênteses|Aspas|Sinais finais',
    'Ortografia':'Emprego de letras|Hífen|Maiúsculas e minúsculas|Porquês',
    'Figuras de sintaxe':'Elipse e zeugma|Pleonasmo|Hipérbato|Silepse|Assíndeto e polissíndeto|Anacoluto',
    'Tipos textuais':'Narração|Descrição|Exposição|Argumentação|Injunção',
    'Gêneros textuais':'Finalidade|Interlocutores|Estrutura e linguagem'
  },
  matematica:{
    'Noções sobre conjuntos':'Representação|Inclusão|Igualdade|Conjunto vazio e universo',
    'Operações com conjuntos: união, interseção, diferença e complemento':'União|Interseção|Diferença|Complemento',
    'Conjuntos numéricos: naturais, inteiros, racionais, irracionais, reais e complexos':'Naturais|Inteiros|Racionais|Irracionais|Reais|Complexos',
    'Classificação das funções: sobrejetiva, injetiva e bijetiva':'Sobrejetiva|Injetiva|Bijetiva',
    'Funções trigonométricas':'Seno|Cosseno|Tangente|Cotangente, secante e cossecante',
    'Combinatória':'Princípio multiplicativo|Permutações|Arranjos|Combinações',
    'Probabilidade':'Espaço amostral|Eventos|União e interseção|Probabilidade condicional|Independência',
    'Números complexos':'Forma algébrica|Operações|Plano complexo|Forma trigonométrica',
    'Matrizes':'Tipos|Operações|Transposta|Inversa',
    'Sistemas lineares':'Classificação|Escalonamento|Regra de Cramer',
    'Áreas de figuras planas':'Triângulos|Quadriláteros|Polígonos regulares|Círculos e setores',
    'Média':'Aritmética simples|Aritmética ponderada',
    'Representação e interpretação de gráficos de setores, barras, histogramas e linhas':'Setores|Barras|Histogramas|Linhas'
  },
  historia:{
    'A Expansão Marítima Europeia dos séculos XV a XVII':'Contexto e motivações|Rotas e protagonistas|Consequências',
    'A 2ª Guerra Mundial (1939-1945)':'Antecedentes|Fases do conflito|Desfecho e consequências',
    'A formação da Marinha Imperial e sua ação na Independência do Brasil':'Formação da Marinha Imperial|Participação na Independência'
  },
  geografia:{
    'A Globalização e os Blocos Econômicos Supranacionais':'Globalização|Níveis de integração|Blocos econômicos',
    'Os fluxos migratórios e a estrutura da população':'Fluxos migratórios|Estrutura etária|Pirâmides populacionais',
    'Taylorismo, Fordismo e Toyotismo e as mudanças na geografia industrial':'Taylorismo|Fordismo|Toyotismo|Mudanças na localização industrial',
    'Mudanças climáticas, aquecimento global e biodiversidade: a polêmica e seus protagonistas':'Mudanças climáticas|Aquecimento global|Biodiversidade|Atores e debates'
  },
  manuais:{
    'Poder Nacional, Poder Marítimo e Poder Naval (Cap. 1)':'Poder Nacional|Poder Marítimo|Poder Naval',
    'Liderança (Cap. 6)':'Conceitos de liderança|Estilos de liderança|Relação entre líder e equipe'
  }
};

function partesAFN(subject,item) {
  let parts=roteiroAFN[subject.id]?.[item.text];
  if(subject.id==='legislacao' && /^legislacao-[15]-/.test(item.id)){
    const range=item.text.match(/Art\. (\d+).*?ao Art\. (\d+)/);
    if(range && +range[2]>=+range[1] && +range[2]-range[1]<50)
      parts=Array.from({length:+range[2]-range[1]+1},(_,i)=>'Art. '+(+range[1]+i));
  }
  if(subject.id==='matematica' && item.text.endsWith(': áreas, volumes e elementos')) parts='Elementos|Áreas|Volumes';
  return typeof parts==='string'?parts.split('|'):Array.isArray(parts)?parts:roteiroComplementar(subject,item);
}

const extrasAFN=new Map();
function loadExtrasAFN(){
  extrasAFN.clear();
  try{
    for(const k of Object.keys(localStorage)){
      if(!k.startsWith(prefix+'p:'))continue;
      const key=k.slice(prefix.length+2);
      const [root,encoded]=key.split('~extra~');
      if(!encoded)continue;
      try{
        const nome=decodeURIComponent(encoded);
        if(!nome.trim() || nome.length>80)continue;
        if(!extrasAFN.has(root))extrasAFN.set(root,[]);
        extrasAFN.get(root).push({nome,key});
      }catch{/* Ignore malformed backup keys. */}
    }
  }catch{storageError();}
}
function editExtraAFN(button){
  const item=current().items.find(x=>x.id===button.closest('[data-root]').dataset.root);
  if(button.dataset.remove){
    if(!confirm('Remover este subassunto e sua marcação? Os cartões serão mantidos no Studia.'))return;
    save('p:'+button.dataset.remove,null);
    refreshExtrasAFN(item);
    return;
  }
  const dialog=$('extra-dialog');
  const field=$('extra-name');
  $('extra-parent').textContent=current().name+' › '+item.text;
  field.value='';
  field.setCustomValidity('');
  field.oninput=()=>field.setCustomValidity('');
  $('extra-cancel').onclick=()=>dialog.close();
  $('extra-form').onsubmit=event=>{
    event.preventDefault();
    const nome=field.value.trim();
    const root=arvoreAFN(current(),item);
    if(!normalize(nome)||root.children.some(c=>normalize(c.name)===normalize(nome))){
      field.setCustomValidity('Digite um nome que ainda não esteja nesta lista.');
      field.reportValidity();
      return;
    }
    const key=item.id+'~extra~'+encodeURIComponent(nome);
    save('p:'+key,'0');
    if(read('p:'+key)!=='0'){
      field.setCustomValidity('Não foi possível salvar neste navegador.');
      field.reportValidity();
      return;
    }
    dialog.close();
    refreshExtrasAFN(item);
    const added=Array.from($('groups').querySelectorAll('[data-sub]')).find(b=>b.dataset.sub===key);
    added?.focus({preventScroll:true});
    added?.scrollIntoView({block:'nearest'});
    $('announce').textContent=nome+' adicionado a '+item.text;
  };
  dialog.showModal();
}
function refreshExtrasAFN(item){
  restoreProgress();
  const old=read('p:'+item.id);
  const completed=isComplete(old)?old:'1@'+localDay(new Date());
  save('p:'+item.id,checked.has(item.id)?completed:'0');
  renderStats();
  renderGroups();
}

function arvoreAFN(subject,item){
  function node(name,path,parts,custom){
    const id=custom||(path.length?item.id+'~'+path.map(x=>encodeURIComponent(normalize(x))).join('~'):item.id);
    const children=parts.map(part=>{
      const label=typeof part==='string'?part:part.nome;
      return node(label,[...path,label],part.itens||[],part.key);
    });
    const leaves=children.length?children.flatMap(c=>c.leaves):[id];
    const count=leaves.filter(key=>checked.has(key)).length;
    return {name,path,id,children,leaves,count,custom};
  }
  return node(item.text,[],[...partesAFN(subject,item),...(extrasAFN.get(item.id)||[])]);
}

function restoreParts(subject,item){
  const root=arvoreAFN(subject,item);
  if(!root.children.length)return;
  // Keep legacy parent marks without claiming detailed study.
  if(root.leaves.every(key=>read('p:'+key)===null))return;
  for(const key of root.leaves){
    const value=read('p:'+key);
    if(isComplete(value)) checked.add(key);
  }
  if(root.leaves.every(k=>checked.has(k))) checked.add(item.id);
  else checked.delete(item.id);
}

function partMatches(n){
  return normalize(n.name).includes(search)||n.children.some(partMatches);
}

function markupAFN(subject,group,item){
  const root=arvoreAFN(subject,item);
  function row(n){
    const branch=n.children.length>0;
    const legacy=n===root && checked.has(item.id) && n.count===0;
    const state=legacy||n.count===n.leaves.length?'checked':n.count?'data-partial':'';
    const path=[subject.name,group.title,item.text,...n.path].join(' › ');
    const query=new URLSearchParams({afn:n.id,tema:path});
    const href='https://grec100001.github.io/Studia-Cards-app/?'+esc(query);
    const link='<a class="afn-card" href="'+href+'" target="_blank" rel="noopener" aria-label="Criar flashcard de '+esc(path)+'">+ Card</a>';
    const input='<input type="checkbox" aria-label="'+esc(n.name)+'" data-sub="'+esc(n.id)+'" '+state+'>';
    const control=branch?'<label class="afn-check">'+input+'</label>':input;
    const remove=n.custom?'<button class="afn-remove" aria-label="Remover '+esc(n.name)+'" data-remove="'+esc(n.id)+'">×</button>':'';
    if(!branch)return '<div class="afn-line"><label class="point">'+control+'<span>'+esc(n.name)+'</span></label>'+remove+link+'</div>';
    const open=expanded.get((search?'find:'+search+':':'')+'sub:'+n.id)??Boolean(search&&partMatches(n));
    return '<div class="afn-line point">'+control+'<button type="button" data-expand="'+esc(n.id)+'" aria-expanded="'+!!open+'">'+
      (open?'▾ ':'▸ ')+esc(n.name)+' <small>'+(legacy?'Marcação anterior · ':'')+n.count+'/'+n.leaves.length+'</small></button>'+link+'</div>'+
      '<div class="afn-children" '+(open?'':'hidden')+'>'+n.children.map(row).join('')+
      (n===root?'<button type="button" class="afn-add" data-add>+ Adicionar subassunto</button>':'')+'</div>';
  }
  return '<div data-root="'+esc(item.id)+'">'+row(root)+'</div>';
}

function changeAFN(box){
  const item=current().items.find(x=>x.id===box.closest('[data-root]').dataset.root);
  const root=arvoreAFN(current(),item);
  const find=n=>n.id===box.dataset.sub?n:n.children.map(find).find(Boolean);
  const target=find(root);
  const date='1@'+localDay(new Date());
  if(target.children.length && !confirm((box.checked?'Marcar':'Desmarcar')+' todos os subassuntos de '+target.name+'?')){
    box.checked=target===root?checked.has(item.id):target.count===target.leaves.length;
    box.indeterminate=target.count>0 && target.count<target.leaves.length;
    return;
  }
  for(const key of target.leaves)box.checked?checked.add(key):checked.delete(key);
  // Record every leaf once so an explicit reset survives restore.
  for(const key of root.leaves){
    if(key===item.id)continue;
    const val=read('p:'+key);
    if(val===null||target.leaves.includes(key))save('p:'+key,checked.has(key)?date:'0');
  }
  const done=root.leaves.every(key=>checked.has(key));
  if(done)checked.add(item.id);else checked.delete(item.id);
  save('p:'+item.id,done?date:'0');
  renderStats();
  renderGroups();
  Array.from($('groups').querySelectorAll('[data-sub]')).find(b=>b.dataset.sub===target.id)?.focus({preventScroll:true});
  $('announce').textContent=item.text+' · '+root.leaves.filter(key=>checked.has(key)).length+' de '+root.leaves.length;
}
