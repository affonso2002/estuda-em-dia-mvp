# Mega prompt — Estuda em Dia

Use este prompt no Lovable para reproduzir e evoluir o MVP. Antes de disponibilizar a aplicação ao público, conecte o Lovable Cloud e configure corretamente as permissões administrativas.

---

## Contexto e objetivo

Crie uma aplicação web responsiva chamada **Estuda em Dia**, um serviço de planejamento de estudos personalizado. A proposta é ajudar estudantes que conciliam faculdade, cursos, trabalho e vida pessoal a transformar seus objetivos em uma rotina realista.

A marca deve transmitir acolhimento, clareza, calma e organização. Evite uma estética escolar infantil ou uma aparência corporativa fria. Use linguagem simples, positiva e sem tom de cobrança.

## Público inicial

Estudantes de graduação e cursos online, especialmente pessoas que trabalham ou têm outras responsabilidades e precisam organizar matérias, provas, atividades e metas semanais.

## Identidade visual

- Verde-floresta como cor principal, com tons de verde-sálvia e verde-claro;
- fundo off-white e cartões claros;
- pequenos detalhes em verde-lima suave;
- tipografia limpa e elegante, combinando uma sans-serif moderna com serifas discretas em frases de destaque;
- cantos arredondados moderados, bastante espaço em branco e ícones lineares;
- layout adaptado a celular, tablet e desktop.

## Página pública / landing page

Crie uma landing page com as seguintes seções:

1. **Cabeçalho:** logo textual Estuda em Dia, navegação para Como funciona, Benefícios e Planos, além de um botão para acessar o painel administrativo.
2. **Hero:** título “Seu estudo no seu ritmo. Sem deixar a vida de lado.”, subtítulo explicando que o serviço monta planos de estudo compatíveis com a rotina real e botão “Quero organizar meus estudos”. Use uma ilustração visual de calendário/plano semanal, sem depender de fotografia de pessoas.
3. **Como funciona:** três passos — contar a rotina, receber um plano possível, ajustar e continuar.
4. **Benefícios:** clareza, metas compatíveis com o tempo disponível e flexibilidade para reorganizar a semana.
5. **Planos:** Essencial por R$ 19,90/mês e Em Movimento por R$ 39,90/mês, apresentados como valores iniciais de validação. Deixe explícito que o pagamento é combinado manualmente pelo WhatsApp, sem checkout integrado nesta primeira versão.
6. **Formulário de interesse:** nome, WhatsApp, curso ou objetivo, principal meta, horas disponíveis por semana e formato desejado. Validar os campos obrigatórios e mostrar confirmação após o envio.
7. **Rodapé:** nome da marca e aviso de que se trata de um serviço de planejamento de estudos.

## Fluxo do formulário

Quando a pessoa enviar o formulário:

- valide os campos obrigatórios;
- grave o registro de interessado no Lovable Cloud;
- prepare uma mensagem de WhatsApp com nome, curso/objetivo, meta, tempo disponível e formato escolhido;
- abra o WhatsApp com a mensagem preenchida;
- mostre uma confirmação clara na página;
- evite perder o registro caso a pessoa feche ou não conclua a conversa do WhatsApp.

## Painel administrativo

Crie uma área separada e protegida por autenticação. Apenas usuários administradores autorizados podem visualizar ou modificar informações de interessados e estudantes. Não deixe o painel aberto publicamente e não confie apenas em esconder um botão na interface: aplique regras de autorização no backend.

O painel deve incluir:

- **Visão geral:** quantidade de novos interessados, estudantes ativos, entregas pendentes e lembretes abertos;
- **Interessados:** nome, telefone, curso/objetivo, meta, disponibilidade, data de entrada e status (Novo, Em contato, Convertido). Permitir atualizar status e converter o interessado em estudante sem redigitar dados;
- **Estudantes:** nome, telefone, objetivo, plano contratado e status;
- **Entregas:** estudante, nome do plano/material, prazo e status (Em preparação, Entregue). Permitir cadastrar uma nova entrega e atualizar status;
- **Lembretes:** descrição, data e indicador de concluído. Permitir criar, concluir e reabrir lembretes.

## Backend / Lovable Cloud

Use o Lovable Cloud como backend gerenciado do projeto. Não crie uma infraestrutura de banco de dados externa por conta própria.

Crie estruturas adequadas para:

- interessados/leads;
- estudantes/clientes;
- entregas;
- lembretes;
- usuários administradores, conforme o mecanismo de autenticação suportado pelo Lovable Cloud.

Defina relacionamentos consistentes, validação de dados e regras de acesso. Um visitante pode criar um lead pelo formulário público, mas não pode consultar a lista de leads nem dados de estudantes. Apenas administradores autenticados podem acessar o painel. Evite expor informações pessoais em logs ou respostas desnecessárias.

## Escopo que deve continuar manual

- fechamento da venda pelo WhatsApp;
- envio do link de pagamento manualmente;
- elaboração e revisão do plano de estudos por uma pessoa;
- atendimento e acompanhamento inicial.

Não implemente marketplace, checkout, chatbot ou automações complexas nesta etapa.

## Critérios de aceite

1. A landing page funciona em celular e desktop.
2. O formulário valida os campos e cria um registro no backend.
3. A mensagem do WhatsApp contém os dados corretos do formulário.
4. O registro continua no painel mesmo quando o visitante não conclui a conversa no WhatsApp.
5. O painel exige autenticação administrativa real.
6. Um lead pode ser convertido em estudante sem duplicação ou redigitação.
7. Entregas e lembretes podem ser cadastrados e atualizados.
8. As alterações continuam disponíveis ao recarregar a página e em outro dispositivo autorizado.
9. Visitantes não conseguem consultar dados internos.
10. A aplicação apresenta estados de carregamento, sucesso e erro, sem deixar o usuário sem feedback.

Antes de finalizar, execute testes nos fluxos principais, revise as permissões do Lovable Cloud e faça a revisão de segurança. Não publique com chaves, tokens ou credenciais expostas.
