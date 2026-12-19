# Integração — Mapa QOAM-AFN e Studia Cards

Os links para cartões funcionam sem login. Expanda um tópico ou subassunto e clique em **+ Card**. O Studia abre com o assunto vinculado; escolha o baralho, preencha frente e verso, e salve. Os cartões são mantidos na coleção do Studia, e não no progresso do mapa. A remoção de um subassunto personalizado não apaga os cartões existentes.

As subdivisões são sugestões de estudo. O progresso geral do mapa conta pontos completos da grade e dos treinos; uma marca antiga pode permanecer como conclusão do ponto antes da edição de seus subitens. Para adicionar conteúdo próprio, expanda o ponto e escolha **Adicionar subassunto**. Faça backup de ambos os aplicativos antes de migrar.

## Ativação opcional da conta

O mapa e o Studia funcionam no modo local, sem configuração de servidor.

1. Para um **novo** projeto de sincronização, abra um projeto Supabase e revise o arquivo [supabase.sql](supabase.sql) antes de executá-lo uma vez no SQL Editor. O esquema de referência separa as cópias por usuário e aplicativo; a política RLS permite acesso pelo titular autenticado. Não execute o script de criação em um banco já configurado.
2. No Supabase Auth, configure o provedor Google. No Google Cloud, crie/configure um cliente OAuth Web e cadastre as origens e o callback indicado pelo Supabase. Se estiver em modo de teste, autorize as contas de teste. Mantenha as credenciais privadas nos painéis de configuração, nunca no repositório.
3. Na configuração de URLs do Supabase Auth, autorize os retornos pertinentes. Para a hospedagem original:
   - https://grec100001.github.io/Mapa-de-Estudo-QOAM-AFN/
   - https://grec100001.github.io/Studia-Cards-app/
4. Para uma instalação própria, configure o endereço e a chave publicável do seu projeto nos respectivos arquivos de configuração de conta. No mapa: `conta.js`; no Studia: `public/conta.js` e a configuração que o aplicativo utiliza para inicializar seu cliente. A lógica de login e armazenamento dos dois aplicativos é diferente; não copie um arquivo inteiro sobre o outro. Use o mesmo backend apenas se ambos estiverem destinados a compartilhar essa infraestrutura. Nunca coloque `service_role`, `sb_secret_` ou segredos OAuth no frontend.
5. Publique e teste com dados fictícios em perfis distintos de navegador. Entre pelo botão Login e confira o status de sincronização. Teste também com uma segunda conta para validar que uma conta não consegue consultar nem modificar as cópias da outra.

As aplicações da hospedagem original compartilham uma origem web; use somente código confiável nela. Cada uma possui identidade de PWA e chaves de sessão próprias.

## Troca de aparelho e conflitos

O mapa e o Studia possuem envio automático do progresso quando conectados à conta e quando as revisões permitem. Se ocorrer conflito, a sincronização é pausada para que o usuário compare as cópias.

1. No aparelho de origem, confirme que o status indica que os dados estão salvos na nuvem. Exporte um backup local por precaução.
2. No destino, entre com a mesma conta. Consulte o status de sincronização e as quantidades da cópia local e remota.
3. Se for necessário transferir manualmente, escolha **Manter versão deste aparelho** no mapa de origem (ou a opção de envio indicada no Studia) e **Receber neste aparelho** no destino, conforme as opções disponíveis. Antes de substituir qualquer conjunto, confirme qual cópia é a correta.
4. Em caso de alteração remota após a comparação, reabra a janela e confira novamente. Não há mesclagem automática de todas as edições em conflito.

O mapa transfere marcações, datas, subassuntos e campos de treino. Reimporte o mesmo edital no outro aparelho se necessário: PDFs e anexos ficam locais. O Studia tem uma coleção própria, com regras de armazenamento e limites de seus cartões e imagens. Consulte o aplicativo correspondente antes de restaurar uma coleção grande.

Sair encerra a sessão sem apagar o progresso local do mapa. Use perfis de navegador separados em computadores compartilhados. O backup do mapa não inclui a coleção de cartões, e vice-versa.

Veja também a [documentação do mapa](DOCUMENTACAO.md).
