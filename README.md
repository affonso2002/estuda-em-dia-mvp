# Estuda em Dia — MVP de planejamento de estudos

> **Seu estudo no seu ritmo. Sem deixar a vida de lado.**

O **Estuda em Dia** é uma proposta de negócio digital para estudantes que têm dificuldade em conciliar faculdade, trabalho, cursos, provas e outras responsabilidades. O serviço transforma objetivos de aprendizagem em um plano de estudos semanal, personalizado e ajustável à rotina de cada pessoa.

Este repositório contém uma primeira versão navegável do MVP, construída com React e Vite. A versão atual funciona como **protótipo demonstrativo no navegador**: os registros são guardados no `localStorage` do próprio dispositivo. Ela não está conectada ao Lovable Cloud e ainda não foi publicada em um endereço público. As etapas necessárias para transformar o protótipo em uma versão com dados compartilhados e publicação estão descritas neste README e nos arquivos da pasta `docs/`.

---

## 1. A dor escolhida

Muitos estudantes precisam dividir o tempo entre aulas, trabalho, atividades, provas e vida pessoal. A dificuldade não está necessariamente em falta de vontade, mas em transformar metas grandes em tarefas pequenas, priorizadas e compatíveis com o tempo realmente disponível.

Aplicativos genéricos de tarefas ajudam a registrar atividades, mas nem sempre orientam o estudante a montar uma rotina de estudos realista. O Estuda em Dia propõe um serviço simples de planejamento personalizado, com acompanhamento humano no início, sem exigir que o cliente aprenda a usar uma plataforma complexa.

**Por que essa dor pode virar negócio?** A educação superior brasileira reúne um público numeroso e heterogêneo, e a organização da rotina é uma necessidade recorrente. A proposta pode começar com atendimento manual e planos de baixo custo, permitindo testar interesse e disposição de pagamento antes de investir em automações mais complexas.

## 2. Tamanho de mercado — TAM, SAM e SOM

O INEP informou que o Brasil chegou a **10,6 milhões de matrículas em cursos de graduação em 2025**, segundo o Censo da Educação Superior 2025, divulgado em 26 de novembro de 2026. Esse número é usado como referência ampla para dimensionar o público potencial, não como prova de que todas essas pessoas precisam ou comprariam o serviço.

| Indicador | Estimativa | Como foi calculado |
|---|---:|---|
| **TAM** — mercado total endereçável | 10,6 milhões de estudantes | Total de matrículas de graduação no Brasil em 2025, usado como universo amplo de referência. |
| **SAM** — mercado atendível inicial | 1,06 milhão de estudantes | Hipótese de que 10% do TAM tem perfil, interesse e acesso digital compatíveis com um serviço de planejamento personalizado. |
| **SOM** — objetivo inicial alcançável | 1.060 clientes | Hipótese de conquistar 0,1% do SAM em uma primeira etapa de crescimento. |

### Cenário financeiro ilustrativo

Considerando o plano de entrada sugerido de **R$ 19,90 por mês**:

- TAM teórico: 10,6 milhões × R$ 19,90 × 12 = **R$ 2,53 bilhões/ano**;
- SAM teórico: 1,06 milhão × R$ 19,90 × 12 = **R$ 253,13 milhões/ano**;
- SOM ilustrativo: 1.060 clientes × R$ 19,90 × 12 = **R$ 253.128/ano**.

Esses valores são cenários matemáticos, não faturamento previsto. As proporções de 10% e 0,1% são hipóteses de planejamento que precisam ser testadas em entrevistas, divulgação e conversas reais com potenciais clientes. A estimativa não desconta impostos, custos de aquisição, atendimento, cancelamentos ou inadimplência.

**Fonte:** [INEP — Brasil atinge recorde de 10,6 milhões de matrículas no ensino superior em 2025](https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/censo-da-educacao-superior/brasil-tem-recorde-de-estudantes-na-graduacao) (publicado em 26/11/2026).

## 3. Business Model Canvas

| Bloco | Definição para o Estuda em Dia |
|---|---|
| **Segmentos de clientes** | Estudantes de graduação, cursos técnicos, cursos livres e pessoas que estudam para certificações ou concursos e precisam conciliar estudo com outras responsabilidades. O primeiro foco de validação será o estudante de graduação e cursos online. |
| **Proposta de valor** | Plano de estudos personalizado, simples e flexível, montado a partir do objetivo, das matérias e do tempo realmente disponível pelo estudante. |
| **Canais** | Landing page, Instagram e outras redes sociais, indicação de estudantes, comunidades acadêmicas e atendimento pelo WhatsApp. |
| **Relacionamento com clientes** | Diagnóstico inicial, conversa individual pelo WhatsApp, entrega do plano e revisões periódicas conforme o plano contratado. |
| **Fontes de receita** | Assinatura mensal sugerida: Essencial (R$ 19,90) e Em Movimento (R$ 39,90). Preços são hipóteses iniciais a validar, não valores já comercializados. |
| **Recursos principais** | Método de planejamento, modelo de plano semanal, landing page, painel de gestão, atendimento e conteúdo de orientação. |
| **Atividades principais** | Captar interessados, entender objetivos, montar e revisar planos, acompanhar entregas e responder aos clientes. |
| **Parcerias principais** | Criadores de conteúdo sobre estudos, comunidades estudantis, centros acadêmicos, professores e ferramentas digitais de comunicação e gestão. |
| **Estrutura de custos** | Hospedagem, ferramentas digitais, divulgação, tempo de atendimento, produção dos planos e eventuais taxas de pagamento. |

## 4. Tese que o MVP pretende testar

**Tese principal:** estudantes com dificuldade de organizar a rotina demonstrarão interesse em receber um plano de estudos personalizado e parte deles estará disposta a pagar uma assinatura acessível para receber revisões e acompanhamento.

### Hipóteses prioritárias

1. A dor da desorganização da rotina é relevante o suficiente para fazer o estudante preencher um formulário e iniciar uma conversa.
2. O visitante entende a proposta de valor ao acessar a landing page, sem precisar de uma explicação longa.
3. O contato pelo WhatsApp é um canal confortável para tirar dúvidas e fechar a primeira venda.
4. Um preço inicial entre R$ 19,90 e R$ 39,90 por mês é percebido como aceitável por uma parcela do público.
5. É possível preparar e revisar um plano manualmente com tempo e custo compatíveis com o preço cobrado.

### O que medir durante a validação

- Visitas à landing page e cliques no botão de interesse;
- formulários iniciados e concluídos;
- conversas efetivas no WhatsApp;
- interessados que aceitam receber uma proposta;
- conversão em clientes pagantes;
- tempo gasto para montar cada plano;
- pedidos de cancelamento, revisão e indicação.

O primeiro teste pode ser feito com um grupo pequeno de estudantes. A validação não deve se limitar a elogios: o indicador mais relevante será a disposição de avançar para uma conversa, experimentar o serviço e, idealmente, pagar pelo plano.

## 5. O que o MVP contém

### Página pública

- Apresentação da dor e da proposta de valor;
- explicação em três etapas de como o serviço funciona;
- benefícios e planos sugeridos;
- formulário com nome, WhatsApp, curso/objetivo, meta de estudo, disponibilidade semanal e formato desejado;
- preparação de uma mensagem com os dados informados e abertura do WhatsApp.

### Painel de gestão

O botão **Painel de gestão** no cabeçalho abre uma área demonstrativa com:

- indicadores de novos interessados, estudantes ativos, entregas pendentes e lembretes abertos;
- lista de interessados com status e ação para marcar contato ou converter em estudante;
- lista de estudantes cadastrados;
- controle de entregas de planos, com criação de nova entrega e alteração de status;
- criação e conclusão de lembretes;
- exportação dos dados demonstrativos em JSON;
- opção de restaurar os dados de exemplo.

### O que ficou manual de propósito

- A conversa comercial e o fechamento da venda acontecem pelo WhatsApp;
- a montagem e a revisão dos planos são feitas manualmente;
- o pagamento é combinado fora da aplicação;
- os lembretes são administrados pelo painel, sem envio automático;
- não há marketplace, checkout integrado ou chatbot nesta primeira etapa.

Essa escolha reduz o escopo e permite validar a procura pelo serviço antes de automatizar processos que ainda não foram comprovados.

## 6. Tecnologias utilizadas

- **React 18** — componentes e interface;
- **Vite** — ambiente de desenvolvimento e build;
- **CSS** — layout responsivo e identidade visual;
- **localStorage** — persistência local apenas para a demonstração.

> **Importante sobre o armazenamento:** `localStorage` não é um banco de dados compartilhado. Os dados enviados no formulário ficam no navegador de quem está usando a aplicação e não são sincronizados com o painel de outro dispositivo. Para receber leads de visitantes reais e gerenciar a operação, conecte o projeto ao **Lovable Cloud** antes de divulgar o endereço publicamente. As instruções e o prompt de migração estão em [`docs/iteracao-correcoes.md`](docs/iteracao-correcoes.md).

## 7. Como executar localmente

É necessário ter Node.js instalado.

```bash
# 1. Entre na pasta do projeto
cd estuda-em-dia-mvp

# 2. Instale as dependências
npm install

# 3. Inicie o ambiente de desenvolvimento
npm run dev
```

O Vite mostrará um endereço local, normalmente `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos finais serão criados na pasta `dist/`.

## 8. Configuração do WhatsApp

Abra `src/config.js` e preencha `WHATSAPP_NUMBER` com o número comercial, incluindo código do país e DDD, usando somente dígitos. Exemplo fictício de formato: `5511999999999`.

Não coloque senhas, tokens ou chaves privadas nesse arquivo. O número de WhatsApp não é uma credencial, mas deve ser o contato correto do responsável pelo serviço. Enquanto o campo estiver vazio, o link abre o WhatsApp para que o visitante escolha um contato.

## 9. Mega prompt e iteração

O mega prompt de construção/reprodução no Lovable está em [`docs/mega-prompt-lovable.md`](docs/mega-prompt-lovable.md). Ele descreve a dor, o público, a proposta, as telas e o painel, além de orientar a conexão ao Lovable Cloud.

O roteiro de validação e o prompt único de refinamento estão em [`docs/iteracao-correcoes.md`](docs/iteracao-correcoes.md). A versão deste repositório já inclui validação dos campos obrigatórios, atualização da lista após o envio, conversão de interessado em estudante, controle de entregas, lembretes, exportação e layout responsivo. Ainda é necessário executar os testes com usuários e conectar o armazenamento em nuvem.

## 10. Publicação

**Endereço da aplicação:** ainda não publicado. Após conectar o Lovable Cloud, revisar as permissões e publicar no Lovable, substitua esta linha pelo endereço público da aplicação.

Etapas recomendadas:

1. Importe ou reproduza o projeto no Lovable usando o mega prompt de [`docs/mega-prompt-lovable.md`](docs/mega-prompt-lovable.md).
2. Conecte o Lovable Cloud e solicite a migração do armazenamento local para uma estrutura compartilhada, seguindo [`docs/iteracao-correcoes.md`](docs/iteracao-correcoes.md).
3. Garanta que o painel administrativo seja acessível apenas por usuários autorizados e que as regras de acesso impeçam visitantes de consultar dados de outras pessoas.
4. Configure o número de WhatsApp e revise os textos, preços e dados de contato.
5. Teste o formulário, o painel, a persistência em outro navegador/dispositivo e os fluxos de conversão e entrega.
6. Execute a revisão de segurança do Lovable e publique a aplicação.
7. Atualize o endereço público neste README e adicione capturas de tela reais em `docs/screenshots/`.

**Não publique esta versão localStorage com dados pessoais reais.** O painel demonstrativo não possui autenticação e não deve ser considerado pronto para operação comercial.

## 11. Estrutura do projeto

```text
estuda-em-dia-mvp/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── config.js
│   ├── main.jsx
│   └── styles.css
├── docs/
│   ├── mega-prompt-lovable.md
│   ├── iteracao-correcoes.md
│   └── textos-publicacao.md
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## 12. Próximas evoluções

- Persistência compartilhada com Lovable Cloud;
- autenticação e controle de acesso ao painel;
- envio automático de e-mail para novo lead;
- inclusão dos dados do formulário na mensagem do WhatsApp;
- conversão de lead em estudante sem redigitação;
- geração de um PDF com o plano de estudos;
- pagamento integrado somente após validar a procura;
- lembretes automáticos e chatbot, se houver demanda comprovada.

## 13. Licença e uso

Projeto desenvolvido para fins educacionais e validação inicial de uma ideia de negócio. Os valores, projeções, clientes e registros de exemplo são ilustrativos. Os dados fictícios do painel estão identificados como demonstração.
