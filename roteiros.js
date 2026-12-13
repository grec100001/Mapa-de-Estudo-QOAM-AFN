// Sugestões complementares por identificador do programa original.
// Não substituem o texto do edital nem atribuem títulos oficiais aos capítulos.
const trilhasAFN = {
  portugues: {
    5:['Sinonímia contextual|Substituição sem alteração de sentido','Oposição gradual|Oposição complementar','Sentidos de uma mesma palavra|Desambiguação pelo contexto','Sentido literal|Uso em textos informativos','Sentido figurado|Efeitos de sentido']
  },
  matematica:{
    0:[null,'Elemento e conjunto|Símbolos de pertinência','Subconjuntos|Conjunto das partes e cardinalidade',null,'Comutatividade e associatividade|Distributividade|Leis de De Morgan',null,'Definição por casos|Distância na reta','Produtos e quocientes|Desigualdade triangular','Eixos e quadrantes|Pares ordenados','Restrições do domínio|Contradomínio','Imagem de elementos|Imagem de intervalos','Domínio|Contradomínio|Gráfico',null,'Grau e coeficientes|Raízes|Sinal e gráfico','Restrições e zeros|Sinal e assíntotas','Base e expoente|Crescimento e decrescimento|Gráfico','Condições de existência|Monotonicidade|Gráfico',null,'Bijetividade|Cálculo da inversa|Simetria do gráfico','Ordem de composição|Domínio da composta','Zeros e sinal|Crescimento|Translações e reflexões','Definição e condições|Produto, quociente e potência|Mudança de base','Razão da PA|Termo geral|Soma dos termos','Razão da PG|Termo geral|Soma finita|Série geométrica convergente',null,null,null,'Grau e operações|Divisão e resto|Fatoração e raízes','Equações e raízes|Estudo dos sinais|Conjuntos solução',null,'Ordens 2 e 3|Expansão por cofatores|Propriedades',null,'Modelagem algébrica|Interpretação das soluções'],
    1:['Casos de semelhança|Razões de lados e áreas','Triângulos|Polígonos|Círculos','Retas entre si|Reta e plano|Dois planos',,,,,,,,'Problemas planos|Problemas espaciais'],
    2:['Graus|Radianos|Conversão','Voltas completas|Redução ao intervalo principal','Seno da soma e diferença|Cosseno da soma e diferença|Tangente da soma e diferença','Ângulo duplo|Meio ângulo','Somas e diferenças de senos|Somas e diferenças de cossenos',null,'Arco seno|Arco cosseno|Arco tangente','Relação pitagórica|Relações de quociente e reciprocidade','Simplificação|Demonstração de identidades','Equações|Inequações|Periodicidade das soluções','Catetos e hipotenusa|Razões trigonométricas|Pitágoras','Lei dos senos|Lei dos cossenos|Área','Alturas|Distâncias e ângulos'],
    3:['Adição no plano|Adição no espaço','Efeito no módulo|Direção e sentido','Cálculo por coordenadas|Ângulo entre vetores','Componentes|Orientação e área','Determinante|Volume e coplanaridade','Norma no plano|Norma no espaço','Áreas|Volumes|Projeções','Coordenadas no plano|Coordenadas no espaço','Equações da reta|Equações do plano','Ponto de interseção|Casos sem solução ou com infinitas soluções','Paralelismo|Concorrência|Retas reversas','Vetores ortogonais|Retas e planos perpendiculares','Ângulos|Distâncias','Problemas vetoriais|Problemas em coordenadas'],
    4:['População e parâmetros|Amostra e estimativas','Frequência absoluta|Frequência relativa|Frequência acumulada',null,null,'Dados ímpares|Dados pares','Distribuição unimodal|Distribuições sem moda ou multimodais','Desvios absolutos|Média dos desvios absolutos','Raiz da variância|Interpretação na unidade original','Desvios quadráticos|Variância amostral e populacional','Medidas de posição|Medidas de dispersão']
  },
  historia:{
    0:['Civilizações mediterrâneas|Civilizações atlânticas|Expansão e comércio|Conflitos históricos'],
    1:[null,'Expansão pela costa africana|Caminho marítimo para a Índia|Chegada ao Brasil','Viagens de Colombo|Circum-navegação de Magalhães e Elcano','Rotas comerciais|Mercantilismo e companhias de comércio','Rivalidades europeias|Consequências marítimas dos conflitos','Expedições exploratórias|Expedições colonizadoras','Disputas com a França|Disputas com os Países Baixos'],
    2:['Contexto europeu|Bloqueio Continental|Transferência da corte portuguesa',null,'Primeiro Reinado|Período Regencial','Guerra Cisplatina|Campanha contra Oribe e Rosas','Navegação a vapor|Marinha Mercante|Marinha de Guerra','Contexto da Tríplice Aliança|Cronologia|Consequências históricas','Revolta da Armada|Revolta da Chibata|Reformas institucionais'],
    3:['Causas e alianças|Papel histórico das marinhas|Consequências','Entrada do Brasil na guerra|Criação e trajetória da DNOG','Brasil no entreguerras|Transformações internacionais','Contexto institucional|Mudanças no período',null,'Entrada do Brasil no conflito|Participação brasileira no Atlântico|Consequências','Criação da ONU|Missões internacionais de paz','Reorganização institucional|Cooperação internacional','Programas de reaparelhamento|Programa Antártico Brasileiro','Contextos históricos|Relações internacionais']
  },
  geografia:{
    0:['Critérios de regionalização|Regiões e escalas','Indicadores socioeconômicos|Desigualdades de desenvolvimento','Origem histórica da divisão|Limites atuais da classificação','Centro e periferia|Semiperiferia e dependência','Divisão Norte-Sul|Exceções e limitações','Formação do sistema mundial|Transformações da ordem mundial'],
    1:['Capitalismo comercial|Industrial|Financeiro|Informacional',null,'Regulação estatal|Mecanismos de mercado','Redes de informação|Fluxos globais|Transformações do trabalho','Indicadores de desigualdade|Distribuição espacial'],
    2:['Natalidade e mortalidade|Crescimento vegetativo|Transição demográfica',null,'Motivações migratórias|Refúgio e integração|Desigualdades'],
    3:['Cadeias produtivas|Fluxos de capital e informação','Produção agrícola|Produção pecuária|Comércio mundial','Matrizes energéticas|Dependência e transição energética','Concentração dos meios|Redes e circulação da informação','Revolução Industrial|Localização pioneira','Substituição de importações|Industrialização exportadora','Planejamento estatal|Transformações econômicas',null,'ONGs ambientais|Cooperação internacional',null,'Cadeias de suprimento|Trabalho e comércio'],
    4:['Estado e soberania|Território e fronteira','Identidade nacional|Movimentos nacionalistas','Diversidade cultural|Identidades territoriais','Conflitos culturais|Integração e intercâmbio'],
    5:['Bipolaridade|Legados territoriais','Conflitos territoriais|Impactos humanitários','Dissolução da URSS|Reordenação geopolítica','Soberania nacional|Estados de exceção','Objetivos e estrutura|Cooperação multilateral'],
    6:['Industrialização|Concentração financeira','Formação territorial|Expansão econômica|Limites contemporâneos','Relações exteriores|Influência econômica','Formação da União Europeia|Ampliação|Assimetrias regionais','Integração monetária|Crises e Brexit','Desintegração soviética|Transição econômica russa','Espaço pós-soviético|Relações regionais','Industrialização asiática|Integração produtiva','Toyotismo|Estagnação e mudanças demográficas','Reformas econômicas|Comércio global|Influência regional','Economias exportadoras|Integração regional'],
    7:['Divisão internacional do trabalho|Dependência econômica','Formação territorial|Integração regional|Crises','Recursos energéticos|Fronteiras e diversidade regional','Dinâmica populacional|Desigualdades econômicas','Diversidade territorial|Integração econômica','Recursos naturais|Comércio e integração regional'],
    8:['Características geográficas|Gestão multilateral','Tratado da Antártica|Proteção ambiental','Objetivos do programa|Pesquisa científica','Instituições participantes|Coordenação científica'],
    9:['Ocupação histórica|Expansão territorial','Ciclos econômicos|Infraestrutura e integração','Fronteiras de ocupação|Políticas de integração'],
    10:['Modelos econômicos|Impactos regionais','Concentração industrial|Desconcentração regional','Matriz energética brasileira|Impactos ambientais','Produção brasileira|Comparação mundial','Cadeias agroindustriais|Modernização do campo','Urbanização|Hierarquia e redes urbanas'],
    11:['Distribuição territorial|Composição populacional','Transição demográfica|Envelhecimento','Emprego formal e informal|Setores econômicos','Estrutura fundiária|Reforma agrária','Concentração de renda|Pobreza e exclusão','Uso do solo|Mobilidade e serviços','Desigualdade habitacional|Acesso à infraestrutura'],
    12:['Estocolmo|Rio-92|Rio+20','Biomas e conservação|Impactos socioambientais','Proteção integral|Uso sustentável','Amazônia|Nordeste|Centro-Sul','Mercosul|Integração física regional','América do Sul|Atlântico Sul','Comércio exterior|Participação em organismos internacionais']
  },
  legislacao:{
    0:['Conceitos do cerimonial|Âmbito de aplicação','Tipos de bandeiras|Normas do capítulo','Destinatários|Ocasiões previstas','Calendário|Regras de celebração','Destinatários|Disposições do capítulo'],
    2:['Âmbito do regulamento|Definições','Conceitos|Classificação das contravenções','Tipos de pena|Critérios e limites do capítulo','Parte disciplinar|Prisão imediata|Recursos'],
    3:['Âmbito|Definições gerais','Deveres|Responsabilidades','Organização do serviço|Atribuições'],
    4:['Sinais individuais|Situações previstas','Destinatários|Regras e exceções'],
    6:['Art. 1º|Art. 2º','Arts. 3º a 5º|Arts. 6º a 8º|Arts. 9º a 11-A','Art. 13|Art. 14','Caput do art. 15|Parágrafos do art. 15','Art. 16|Art. 17'],
    7:['Conceitos centrais|Diretrizes gerais','Conceito|Expressões do Poder Nacional'],
    8:['Estado de Defesa|Estado de Sítio|Disposições comuns','Destinação constitucional|Serviço militar'],
    9:['Finalidade e instauração|Prazos e conclusão']
  },
  manuais:{
    0:[null,'Conceito de conflito|Papel institucional das Forças Armadas|Poder Naval','Conceito de atividades benignas|Exemplos institucionais'],
    1:['Conceitos de guerra e conflito|Poder e funções','História institucional|Atribuições gerais','Definições do capítulo|Contexto histórico','Terminologia|Estrutura institucional'],
    2:['História do Corpo|Organização institucional','Símbolos|Costumes e tradições',null,'Ingresso e formação|Progressão na carreira','Tipos de serviço|Responsabilidades'],
    3:['Conceitos de topografia|Representação cartográfica','Formas de relevo|Representação do relevo','Pontos cardeais|Referenciais geográficos'],
    5:['Conceito de missão de paz|Estrutura|Tipificação',null,'Mandatos internacionais|Participação histórica da Marinha'],
    6:['Conceitos iniciais|Contexto humanitário','Organização institucional|Responsabilidades humanitárias'],
    7:['Definições gerais|Contexto normativo']
  }
};
function roteiroComplementar(subject,item){
  const match=item.id.match(/^([a-z]+)-(\d+)-(\d+)(?:-cap-\d+)?$/);
  if(match && match[1]===subject.id){
    const spec=trilhasAFN[subject.id]?.[match[2]]?.[match[3]];
    if(spec)return spec.split('|');
  }
  return ['Leitura do capítulo','Resumo dos pontos principais','Questões de revisão'];
}
