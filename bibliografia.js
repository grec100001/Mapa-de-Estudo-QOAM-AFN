const BIBLIOGRAFIA_2026 = {
  portugues: [
    'Cunha e Cintra — Nova Gramática do Português Contemporâneo',
    'Houaiss e Villar — Dicionário Houaiss da língua portuguesa',
    'Koch e Elias — Ler e compreender os sentidos do texto',
    'Koch e Elias — O texto e a construção dos sentidos'
  ],
  matematica: [
    'Fundamentos de Matemática Elementar, vol. 1 — Conjuntos e funções',
    'Fundamentos de Matemática Elementar, vol. 2 — Logaritmos',
    'Fundamentos de Matemática Elementar, vol. 3 — Trigonometria',
    'Fundamentos de Matemática Elementar, vol. 4 — Sequências, matrizes, determinantes e sistemas',
    'Fundamentos de Matemática Elementar, vol. 5 — Combinatória e probabilidade',
    'Fundamentos de Matemática Elementar, vol. 6 — Complexos, polinômios e equações',
    'Fundamentos de Matemática Elementar, vol. 7 — Geometria analítica',
    'Fundamentos de Matemática Elementar, vol. 9 — Geometria plana',
    'Fundamentos de Matemática Elementar, vol. 10 — Geometria espacial: posição e métrica',
    'Fundamentos de Matemática Elementar, vol. 11 — Matemática comercial, financeira e estatística descritiva',
    'Boulos e Camargo — Geometria Analítica: Um Tratamento Vetorial',
    'Iezzi et al. — Matemática: volume único',
    'Morgado et al. — Análise Combinatória e Probabilidade'
  ],
  historia: [
    'Abreu (org.) — Marinha do Brasil: Uma Síntese Histórica',
    'Albuquerque e Silva — Fatos da História Naval',
    'Caminha — História Marítima',
    'Introdução à História Marítima Brasileira',
    'Hart — As Grandes Guerras da História',
    'Serafim e Bittencourt — A Importância do Mar na História do Brasil',
    'Vidigal — A evolução do pensamento estratégico naval brasileiro',
    'Vidigal — A evolução tecnológica no setor naval na segunda metade do século XIX',
    'Vidigal e Almeida (orgs.) — Guerras no Mar: Batalhas e Campanhas Navais que Mudaram a História'
  ],
  geografia: [
    'Almeida e Rigolin — Fronteiras da Globalização',
    'Alves e Boligian — Geografia, espaço e identidade',
    'Araújo e Magnoli — Geografia: a construção do mundo',
    'Branco, Mendonça e Lucci — Território e sociedade num mundo globalizado',
    'Lucci, Branco e Fugii — Geografia: território e sociedade, 8º e 9º ano',
    'Moreira e Sene — Geografia geral e do Brasil: espaço geográfico e globalização',
    'Sene e Moreira — Geografia Geral e do Brasil, 9º ano',
    'Sene — Do seu jeito: Geografia',
    'Silva, Olic e Lozano — Geografia contexto e redes',
    'Tércio — Fronteiras da Globalização',
    'Terra, Guimarães e Araújo — Conexões: Estudo de Geografia Geral',
    'Terra, Guimarães e Araújo — Moderna Plus Geografia',
    'Vesentini — Geografia: Geral e do Brasil'
  ]
};

const PAGINAS_BIBLIOGRAFIA = {portugues: 1, matematica: 2, historia: 4, geografia: 6};

// Match the wording of each point so nearby topics do not inherit unrelated books.
const GUIAS_DE_LEITURA = {
  historia: [
    [/mediterraneo|navegac|expansao maritima|comercio maritimo/, 2, 'Localize as rotas e relacione comércio, expansão e poder naval.'],
    [/coloni|disputas europeias/, 3, 'Identifique quais marinhas disputavam o espaço colonial e com que objetivos.'],
    [/independencia|imperial|imperio|paraguai|republica velha/, 0, 'Organize a atuação da Marinha brasileira em contexto, ações e resultados.'],
    [/revolucao industrial|novas tecnologias/, 7, 'Compare as mudanças na propulsão, nos navios e nas marinhas do século XIX.'],
    [/dnog/, 0, 'Procure a DNOG e anote seu objetivo e o contexto da participação brasileira na guerra.'],
    [/pos 64|reaparelhamento/, 6, 'Relacione o reaparelhamento naval às prioridades estratégicas do período.'],
    [/marinha do brasil|entre guerras|pos guerra/, 0, 'Monte uma linha do tempo da atuação da Marinha do Brasil no período citado.'],
    [/napoleonicas|guerra mundial|conflitos europeus/, 8, 'Use os conflitos do tópico para identificar o papel das marinhas e as consequências das operações navais.'],
    [/pos 64|reaparelhamento|poder naval/, 6, 'Relacione a evolução do pensamento estratégico naval às prioridades da Marinha no período.']
  ],
  geografia: [
    [/migrac|demogra|populac/, 5, 'Compare os indicadores demográficos ou os fluxos migratórios citados no ponto.'],
    [/urban|cidades|segregac/, 12, 'Procure exemplos brasileiros e relacione a organização das cidades às desigualdades espaciais.'],
    [/agro|agrari/, 5, 'Localize as atividades no território e relacione produção, uso da terra e mercado.'],
    [/globaliz|blocos|integrac/, 0, 'Identifique os atores, as conexões econômicas e as desigualdades entre as regiões citadas.'],
    [/redes|fluxos|comunicac/, 8, 'Identifique os fluxos, os centros que os organizam e as áreas com menor acesso às redes.'],
    [/territori|fronteira|amazonia|nordeste|centro sul/, 3, 'Compare a ocupação do espaço, a ação do Estado e as diferenças regionais.'],
    [/guerra fria|geopolit|nacionalis|relacoes internacionais/, 5, 'Localize os atores no mapa e compare seus interesses e áreas de influência.'],
    [/industria|energia|trabalho|economia|capitalis/, 5, 'Observe onde a atividade se concentra e quais fatores explicam essa distribuição.'],
    [/ambient|conservac|climat/, 12, 'Identifique a escala do problema ambiental e as medidas de conservação citadas no ponto.']
  ]
};

function referenciaDoPonto(subject, point) {
  const text = normalize(point.text).replace(/[^a-z0-9]+/g, ' ');
  return GUIAS_DE_LEITURA[subject.id]?.find(([pattern]) => pattern.test(text));
}
