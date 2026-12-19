# Mapa de Estudos — QOAM-AFN

**Projeto de código aberto (open source)** para organizar os estudos de concursos públicos, acompanhar o conteúdo programático e visualizar a evolução do aprendizado.

Esta versão é dedicada à preparação para o QOAM-AFN, com foco no programa de Fuzileiros Navais do CA-AA/AFN. A grade de referência é a de 2026, exibida como 2026/2027. A estrutura pode ser reutilizada e adaptada a outros editais, cargos e concursos, desde que a grade, as regras de avaliação e o importador sejam ajustados.

**[Acessar o aplicativo](https://grec100001.github.io/Mapa-de-Estudo-QOAM-AFN/)** · [Documentação](DOCUMENTACAO.md) · [Integração com Studia Cards](INTEGRACAO.md) · [Licença MIT](LICENSE)

## Funcionalidades

- Checklist por matéria, tópico e subassunto, com busca, filtros e indicadores de progresso.
- Subassuntos personalizáveis, bibliografia e referências de estudo.
- Criação de flashcards vinculados a assuntos no Studia Cards.
- Registro de simulados e redações, médias, notas e tempos de estudo da prova.
- Análise de Desempenho: mapa de calor e gráfico de evolução semanal das últimas 48 semanas.
- Relatórios em TXT com pontos estudados por período (semana, mês ou três meses).
- Salvamento local, backup/restauração em JSON e reset seletivo.
- Login com Google e sincronização na nuvem, quando configurados.
- Instalação como aplicativo web (PWA), com uso offline após a preparação dos recursos locais.
- Interface responsiva, estilos Glass (padrão) e Clássico, e quatro temas: Claro, Escuro, Matrix e Cinza.

## Executar localmente

```bash
git clone https://github.com/grec100001/Mapa-de-Estudo-QOAM-AFN.git
cd Mapa-de-Estudo-QOAM-AFN
python -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000). A aplicação é estática e não requer compilação nem backend para o modo local. Para disponibilizar login e sincronização em uma instalação própria, consulte a [integração com Supabase](INTEGRACAO.md).

## Adaptar para outro concurso

Use este repositório como base. A grade está em `programa.js`, as regras de avaliação em `painel.js` e a importação de editais em `edital.js`. A [documentação](DOCUMENTACAO.md#6-adaptar-para-um-novo-edital-ou-concurso) detalha os arquivos a alterar, a separação dos dados e as limitações do importador.

## Migrar o progresso

Exporte um JSON em **Opções → Salvar progresso localmente** e restaure no novo endereço em **Opções → Restaurar progresso**. Se você utilizava um edital importado, reimporte também o PDF. Consulte a [documentação](DOCUMENTACAO.md#5-dados-backup-e-segurança) para mais detalhes.

## Contribuições e licença

Sugestões, correções e adaptações podem ser propostas por issues e pull requests.

O código e a documentação são disponibilizados sob a [licença MIT](LICENSE). As dependências e os recursos de terceiros mantêm suas respectivas condições de uso. Esta é uma ferramenta independente de apoio ao estudo, não uma publicação oficial da Marinha do Brasil. Consulte sempre o edital e o programa oficiais.
