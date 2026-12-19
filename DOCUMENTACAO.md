# Documentação do Mapa de Estudos — QOAM-AFN

## 1. Objetivo

O Mapa de Estudos é uma aplicação de código aberto voltada ao planejamento e acompanhamento de estudos para concursos públicos. Converte o conteúdo programático de um edital em uma estrutura de matérias, tópicos e subassuntos, permite acompanhar a evolução do estudo e registrar treinos.

Este repositório contém a adaptação para o QOAM-AFN, com a grade de referência de 2026 (identificação 2026/2027 na interface). Sua estrutura é reutilizável em outros cargos, bancas, concursos militares ou civis. A licença MIT permite utilizar e modificar o código, preservando o aviso de licença. A aplicação é independente e não substitui as publicações oficiais da Marinha.

## 2. Como usar

| Área | O que fazer |
| --- | --- |
| Matérias | Abra uma matéria, expanda os grupos, marque tópicos e subassuntos concluídos. Use a busca e os filtros. |
| Subassuntos | Expanda os pontos para estudar separadamente. Use **Adicionar subassunto** para personalizar o roteiro. As subdivisões são sugestões de estudo, não novos itens oficiais do edital. |
| Bibliografia e materiais | Consulte as obras, referências e recursos disponíveis para a grade. |
| Studia Cards | Use **+ Card** nos pontos para abrir a criação de flashcard vinculado ao assunto. Veja [INTEGRACAO.md](INTEGRACAO.md). |
| Simulado / Redação | Registre acertos por matéria, nota da redação e tempos. |
| Análise de Desempenho | Acompanhe as médias, o calendário de frequência e o gráfico de evolução semanal. |
| Relatório | Escolha o período semanal, mensal ou trimestral e baixe o resumo dos pontos em TXT. |
| Estudar com IA | Abre uma ferramenta externa (NotebookLM). O mapa não gera respostas de IA automaticamente. |
| Opções | Consulte o programa em PDF, atualize um edital compatível, exporte/restaure/reset o progresso, instale o PWA e escolha estilo e tema. |
| Login | Opcional. Entre com Google para sincronizar os dados e use o status de sincronização no cabeçalho para conferir pendências e comparar versões. |

### Frequência de estudo

O mapa de calor apresenta 48 semanas, de segunda-feira a domingo, incluindo a atual. Cada quadrado representa uma semana. Selecione um quadrado para consultar a quantidade de pontos, de dias ativos e a distribuição por matéria.

A curva semanal ao lado do mapa utiliza os mesmos totais, sem criar outro histórico. Passe o mouse ou toque nos pontos, ou use Tab e as setas esquerda/direita para percorrer as semanas. Em telas menores, o gráfico aparece abaixo do mapa. Os quatro temas e os dois estilos permanecem independentes.

- Média semanal: total de pontos concluídos no período dividido por 48.
- Nesta semana: total acumulado na semana atual, que pode estar incompleta.
- Dias ativos: quantidade de dias com marcações de conclusão datadas.
- Melhor semana: maior total semanal no período.

A frequência conta pontos ou subassuntos concluídos com data; não mede horas de estudo, nem conserva um histórico imutável das sessões. Marcações antigas sem data ficam fora da contagem. Desmarcar ou resetar pontos/datas altera as métricas. Os totais podem diferir do progresso geral, que mede os pontos completos da grade e dos treinos.

### Simulados e avaliação desta versão

A tabela descreve os parâmetros atualmente implementados no aplicativo; confira sempre as normas oficiais do concurso e o [programa de referência](programa-2026.pdf).

| Parâmetro | Implementação atual |
| --- | --- |
| Prova objetiva | 50 questões |
| Distribuição | Português (8), Matemática (7), História (7), Geografia (8), Conhecimento Militar Naval (20) |
| Nota da objetiva | Total de acertos × 2 (escala de 0 a 100) |
| Redação | Nota registrada na escala de 0 a 100 |
| Média do simulado | (2 × nota da objetiva + nota da redação) ÷ 3, arredondada a duas casas decimais |
| Prova de títulos | Fora da média dos simulados apresentada; a aplicação não calcula a classificação oficial completa |

A grade de treino oferece 10 simulados. As médias usam registros disponíveis; a nota final do simulado exige o preenchimento dos acertos das cinco matérias e a nota da redação. Para calcular o tempo médio da prova completa em Análise de Desempenho, informe os tempos das cinco matérias e da redação. Registros antigos são preservados para compatibilidade.

## 3. Arquitetura

Aplicação estática em HTML, CSS e JavaScript, adequada à hospedagem no GitHub Pages ou em outro servidor estático. Não requer uma etapa de compilação.

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura, menus, diálogos, cabeçalho e referências. |
| `estilo.css`, `glass.css`, `tema.js` | Layout responsivo, estilo Glass/Clássico e quatro paletas. |
| `programa.js` | Grade inicial `PROGRAMA`, grupos e tópicos. |
| `bibliografia.js`, `materiais.js` | Obras, referências e materiais de apoio. |
| `roteiros.js`, `subassuntos.js` | Roteiros complementares, árvore de subassuntos, marcações, personalização e links ao Studia. |
| `origem-2026.js` | Referências da grade original e apoio à migração entre edições. |
| `painel.js` | Checklist, progresso, simulados, relatórios e backups. |
| `study-activity.js` | Métricas, mapa de calor e curva semanal. |
| `edital.js`, `pdfjs/` | Extração de texto, validação e armazenamento de editais importados. |
| `reset-progress.js` | Reset seletivo com confirmação. |
| `conta.js`, `supabase.sql` | Login, sincronização na nuvem e esquema de referência do banco. |
| `manifest.webmanifest`, `install-app.js`, `sw.js` | Instalação PWA, escopo e cache de arquivos públicos. |
| `INTEGRACAO.md` | Configuração e integração com o Studia Cards. |

## 4. Executar e publicar

Para uso local, execute `python -m http.server 8000` na pasta raiz e abra `http://localhost:8000`. Evite abrir o HTML diretamente com `file://`, pois funcionalidades como o service worker requerem contexto HTTP apropriado.

Para publicar no GitHub Pages, selecione a branch e a pasta que contêm o `index.html`. O PWA exige HTTPS ou localhost para desenvolvimento. Carregue o aplicativo online e confirme a preparação do cache antes de utilizá-lo offline.

O modo local funciona sem login. O login, sincronização, atualizações e links externos precisam de conexão. PDFs públicos, anexos remotos e o leitor PDF.js podem não estar disponíveis no cache offline; guarde cópias quando necessário.

## 5. Dados, backup e segurança

- `localStorage`: marcações, datas, treinos e configurações locais. O prefixo do mapa é `carta-aa-afn:2026:v1:`. Conclusões datadas usam `1@AAAA-MM-DD`, enquanto o valor antigo `1` representa conclusão sem data. Definições dos subassuntos próprios também são mantidas nas chaves de progresso.
- `IndexedDB`: armazena o edital importado em `mapa-fn-editais`, junto da grade correspondente.
- O backup JSON (`mapa-fn-progresso`, versão 2) inclui marcações, datas, subassuntos próprios e registros dos treinos. Importações de versões anteriores são tratadas pelo código. PDFs e anexos ficam no aparelho.
- Resetar marcações também zera a frequência. É possível resetar apenas as datas de frequência ou os simulados/redações, mantendo as demais categorias. O procedimento exige confirmação; faça backup antes de resetar.
- O mapa tem progresso local compartilhado dentro do mesmo perfil de navegador, mesmo que o usuário saia da conta. Use perfis separados em aparelhos compartilhados.
- O login utiliza Supabase Auth (Google, PKCE). As versões locais/remotas são comparadas antes da sincronização. O envio automático pode ser pausado em caso de conflito; consulte o status no cabeçalho e confira as quantidades antes de escolher enviar ou receber no aparelho.
- As marcações e os treinos são sincronizáveis; os PDFs importados ficam locais. Os cartões pertencem ao Studia, não ao backup do mapa.
- Arquivos de backup podem conter informações pessoais. Não os publique no GitHub nem os compartilhe sem necessidade.

### Migrar entre endereços ou aparelhos

1. Na origem, abra **Opções → Salvar progresso localmente** e baixe o JSON.
2. No destino, reimporte o mesmo edital se ele tiver sido atualizado.
3. Abra **Opções → Restaurar progresso** e selecione o backup. Confira a grade e as marcações.
4. Se usar a conta Google, consulte a situação da nuvem pelo status de sincronização e compare as versões. Selecione receber/enviar somente depois de confirmar qual cópia é a correta.

### Configurar a sincronização em uma instalação própria

Consulte o [guia de integração](INTEGRACAO.md) e o esquema de referência [supabase.sql](supabase.sql).

O arquivo SQL destina-se a uma instalação nova e define `estudos_afn`, com uma cópia por `owner` e `app`, conteúdo JSON (`payload`) e controle de revisão (`revision`). O script habilita RLS e limita o acesso ao titular autenticado. A restrição original de `app` permite `mapa` e `cards`; se criar aplicativos adicionais, revise esse contrato e as políticas antes de publicar. Não execute o script de criação sobre um banco já em uso.

Configure a URL e a chave **publicável** do seu projeto Supabase em `conta.js`, o provedor Google e os retornos autorizados. Nunca publique senhas, credenciais privadas OAuth, chaves secretas ou `service_role`. Teste com dois usuários em perfis de navegador distintos e verifique a autorização no servidor, além dos limites e da validação do conteúdo.

O frontend não substitui as políticas de controle de acesso. Para uma oferta pública, revise também privacidade, retenção de dados e limites de armazenamento.

## 6. Adaptar para um novo edital ou concurso

A estrutura é adequada à reutilização, mas **o importador de PDF não é universal**. Ele foi construído para reconhecer o programa da Marinha, as seções de conhecimentos gerais e os Fuzileiros Navais (CPFN).

1. **Copie ou faça um fork do repositório.** Preserve a licença e defina o nome do novo mapa.
2. **Substitua a grade:** revise `PROGRAMA` em `programa.js`. O painel gera IDs a partir do ID da matéria e das posições dos grupos/tópicos; preserve as posições e a identidade para manter a compatibilidade com marcações antigas, ou implemente uma migração explícita. Exemplo simplificado:

```js
const PROGRAMA = [
  {
    id: "matematica",
    name: "Matemática",
    icon: "math",
    pages: "12",
    scope: "geral",
    groups: [
      {
        title: "Álgebra",
        items: [
          "Equações do primeiro grau",
          "Equações do segundo grau"
        ]
      }
    ]
  }
];
```

3. **Ajuste as áreas e os parâmetros de prova:** revise as matérias, limites de questões, número de simulados, fórmula, escalas, critérios eliminatórios e textos em `painel.js` e `index.html`. A divisão das matérias e a avaliação do QOAM-AFN são específicas; não aplique suas regras automaticamente a outros concursos.
4. **Personalize os subassuntos e materiais:** ajuste `roteiros.js`, `subassuntos.js`, `bibliografia.js`, `materiais.js` e as referências de `origem-2026.js`. Reconcilie os IDs existentes com os novos roteiros e com a integração de cartões.
5. **Substitua o PDF do programa e o importador:** ajuste nomes, links, páginas, validações, reconhecimento das seções e lógica de associação/migração de tópicos em `edital.js`. Se o PDF for digitalizado, obtenha uma cópia com OCR. Até que o parser esteja adaptado, mantenha uma grade inicial revisada manualmente e desative o recurso de atualização incompatível.
6. **Separe os dados:** customize o prefixo local, as chaves de tema, estilo e boas-vindas, nome do IndexedDB e BroadcastChannel, formato/nome de backup, identificador `app`, chave de armazenamento da sessão e URLs de retorno. Não reutilize as chaves de progresso de outro concurso sem uma migração planejada. Ajuste a integração do Studia para evitar colisões de IDs entre mapas.
7. **Individualize a instalação:** configure nome, ícones, `id`, `start_url` e `scope` do manifesto, prefixo de cache, lista dos recursos em `sw.js`, e política de segurança da publicação. No mesmo domínio de hospedagem, cada PWA precisa de identidade e escopo próprios.
8. **Valide e publique:** teste o checklist, as subdivisões, o cálculo de prova, frequência, relatórios, importação/rejeição de PDFs, backup, reset, as quatro paletas, a visualização mobile, o modo offline, a autenticação e a integração com cartões. Confira as normas oficiais antes de divulgar.

### Atualizar o edital do QOAM-AFN

Use o programa completo com texto selecionável e a seção CPFN. O importador reconhece as seções e reconcilia a nova grade com a anterior. Alterações relevantes no texto ou na estrutura podem impedir a associação automática ou exigir conferência manual. Em caso de incompatibilidade, o aplicativo preserva a edição existente. Guarde cópias do edital e do progresso antes de atualizar.

## 7. Testes de manutenção

Os testes de frequência semanal e da geometria da curva podem ser executados com Node.js, sem instalar dependências:

```bash
node --test tests/study-activity.test.cjs
```

Quando alterar recursos estáticos, ajuste as versões no HTML e no service worker e confira o funcionamento offline. O cache do PWA deve conter somente recursos públicos, nunca respostas de autenticação ou registros remotos.

## 8. Licenças

O código e a documentação são distribuídos sob a [licença MIT](LICENSE), mantendo o aviso original. PDF.js acompanha sua [licença](pdfjs/LICENSE). Fontes, imagens, marcas, documentos oficiais e materiais de terceiros conservam as condições de uso dos respectivos titulares; não são relicenciados automaticamente sob MIT.
