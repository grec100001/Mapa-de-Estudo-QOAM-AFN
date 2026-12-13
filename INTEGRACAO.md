# Mapa AFN e Studia Cards

Os links funcionam sem conta. Expanda um assunto e clique em **+ Card** na linha desejada. O Studia abre com o assunto vinculado. Escolha um baralho, preencha a frente e o verso e salve. **Revisar assunto** inclui os cartões dos níveis inferiores e respeita as datas de revisão. Os cartões antigos continuam nos baralhos originais.

As subdivisões são sugestões de estudo. O total geral conta pontos completos do edital e treinos. Uma marca antiga mantém o ponto concluído com os subitens em aberto. Ao editar a lista ou as marcações, o ponto passa a refletir o detalhe. Para incluir conteúdo próprio, expanda o ponto e escolha **Adicionar subassunto**. Antes de migrar, exporte o progresso e os cartões nos dois menus Opções.

## Ativação opcional da conta

1. No [Supabase](https://supabase.com/dashboard), abra um projeto e execute supabase.sql uma vez em SQL Editor. O acesso às linhas é limitado ao usuário autenticado.
2. Em Authentication → Providers → Google copie o callback. No [Google Cloud](https://console.cloud.google.com/auth/clients), crie um cliente Web. Cadastre a origem https://grec100001.github.io e o callback do Supabase nos redirecionamentos autorizados. Se o app estiver em teste, inclua seu e-mail nos usuários de teste. Configure o ID e o segredo do cliente diretamente no painel do Supabase. Nunca grave segredos no GitHub.
3. Em Authentication → URL Configuration permita estes dois retornos exatos.

   - https://grec100001.github.io/Mapa-de-Estudo-QOAM-AFN/
   - https://grec100001.github.io/Studia-Cards-app/

4. Em conta.js do Mapa e public/conta.js do Studia, preencha projetoAFN com a mesma URL de projeto (sem barra no final) e chave pública sb_publishable_. Mantenha as duas cópias da função iniciarConta iguais. Nunca use service_role ou sb_secret_. As aplicações compartilham a origem no GitHub Pages. Hospede apenas código confiável nessa origem.
5. Publique primeiro o Studia e depois o Mapa. Em Opções → Conta e sincronização entre com Google. O botão fica oculto sem configuração. Teste com dados fictícios em dois navegadores. Verifique que uma segunda conta em outro perfil não consegue consultar a primeira.

## Troca de aparelho

Em cada aplicativo, escolha **Enviar para a nuvem** no aparelho de origem. No destino, use a mesma conta e escolha **Receber neste aparelho**. Compare as quantidades e exporte uma cópia antes de substituir. A transferência é manual e substitui o conjunto escolhido, sem mesclar edições. Uma alteração remota após a comparação bloqueia a gravação. Reabra o menu para comparar outra vez. Evite editar simultaneamente em aparelhos diferentes.

O Mapa transfere marcações, datas e campos dos treinos. Reimporte o mesmo edital no outro aparelho se necessário. PDFs e anexos do Mapa ficam locais. O Studia transfere a coleção inteira, inclusive imagens incorporadas. Coleções grandes podem exceder a cota do navegador ou do servidor. Se ocorrer erro, conserve a cópia de origem. Sair encerra a sessão no navegador e mantém os dados locais. Use perfis de navegador separados em computadores compartilhados.
