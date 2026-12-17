# Validação, testes e prompt de correções

Este documento separa o que já foi implementado no protótipo local do que precisa ser validado e migrado no Lovable Cloud. Não foram realizadas entrevistas com clientes nem testes com usuários reais; portanto, os pontos abaixo são um roteiro de validação, não resultados de pesquisa.

## 1. Ajustes já incorporados nesta versão do repositório

- Campos obrigatórios no formulário público;
- criação de um interessado após o envio;
- atualização da lista no painel sem recarregar a página;
- preparação de uma mensagem com os dados do formulário para o WhatsApp;
- conversão de interessado em estudante;
- acompanhamento de status de interessados;
- cadastro de entregas para estudantes existentes;
- atualização do status das entregas;
- criação e conclusão de lembretes;
- indicadores resumidos no painel;
- exportação dos dados demonstrativos em JSON;
- restauração dos registros de exemplo;
- layout responsivo para celular e desktop.

**Limitação atual:** os dados são guardados no `localStorage`, em um único navegador. Essa solução serve apenas para testar a interface e os fluxos localmente. Não é adequada para receber dados reais de visitantes, compartilhar leads entre dispositivos ou proteger um painel administrativo.

## 2. Roteiro de testes manuais

| Teste | Ação | Resultado esperado |
|---|---|---|
| Landing page | Abrir o site em celular e desktop | Seções legíveis, navegação funcional e sem rolagem horizontal indevida. |
| Validação | Enviar o formulário vazio | O navegador impede o envio e indica os campos obrigatórios. |
| Novo lead | Enviar o formulário com dados fictícios | O interessado é inserido no painel sem recarregar a página. |
| WhatsApp | Conferir a mensagem aberta | Nome, objetivo, disponibilidade e formato aparecem corretamente. |
| Status | Marcar um interessado como “Em contato” | O status é atualizado na lista e no painel. |
| Conversão | Converter um interessado em estudante | O cadastro aparece em Estudantes e o lead passa a Convertido. |
| Entrega | Criar uma entrega para um estudante e marcá-la como entregue | A entrega aparece na lista e o indicador pendente é atualizado. |
| Lembrete | Criar e concluir um lembrete | O lembrete aparece na lista e pode ser marcado como concluído. |
| Persistência local | Recarregar a página no mesmo navegador | Os dados da demonstração continuam disponíveis. |
| Exportação | Exportar os dados | Um arquivo JSON é baixado. |

## 3. Prompt único de refinamento para executar no Lovable

Copie o texto abaixo depois de gerar/importar a primeira versão no Lovable:

---

Revise o projeto Estuda em Dia como um MVP que será usado em uma validação inicial com estudantes. Preserve a identidade visual, a linguagem acolhedora e o escopo enxuto. Faça uma revisão completa dos fluxos e corrija os problemas abaixo em uma única iteração:

1. **Persistência real:** substitua o uso de `localStorage` para registros operacionais por tabelas e operações do Lovable Cloud. O envio de um formulário público deve gravar o lead no backend, e o painel administrativo deve consultar os mesmos registros autenticados. Não deixe dados reais confinados ao navegador.
2. **Segurança do painel:** implemente autenticação e autorização de administrador no backend. Visitantes podem inserir leads pelo formulário público, mas não podem listar, consultar ou alterar leads, estudantes, entregas ou lembretes. Não proteja o painel apenas ocultando componentes no frontend. Crie e teste políticas de acesso para cada entidade.
3. **Integridade da conversão:** ao converter lead em estudante, preserve os dados originais, evite criar estudantes duplicados e atualize o status do lead de forma consistente. Dê feedback em caso de erro ou duplicidade.
4. **Formulário:** valide nome, WhatsApp, objetivo e curso; apresente mensagens de erro acessíveis; evite envio duplicado durante o carregamento; registre o lead antes de abrir o WhatsApp; preencha a mensagem com os valores corretos.
5. **Entregas e lembretes:** permita criar, consultar e atualizar os registros, vinculando cada entrega ao estudante correto. Valide campos e datas e mostre estados vazios quando ainda não houver registros.
6. **Experiência de uso:** inclua estados de carregamento, confirmação e falha para operações do painel; mantenha a interface acessível por teclado; confira contraste, rótulos de formulário e visualização mobile.
7. **Qualidade:** remova dados pessoais fictícios usados apenas como exemplo antes da produção, mantenha os registros de demonstração identificados em ambiente de desenvolvimento e confira se nenhuma chave, senha ou token foi incluído no frontend ou no repositório.

Ao terminar, execute testes cobrindo: criação de lead sem login, impossibilidade de visitante consultar dados internos, acesso administrativo autorizado, atualização de status, conversão em estudante, cadastro de entrega, conclusão de lembrete, persistência após recarregar e acesso a partir de outro dispositivo autenticado. Corrija falhas encontradas e faça a revisão de segurança antes da publicação. Não adicione pagamento integrado, marketplace ou chatbot neste momento.

---

## 4. Evidências a guardar para o portfólio

Depois de conectar o Lovable Cloud e publicar, registre capturas de tela reais de:

1. landing page no desktop;
2. landing page no celular;
3. formulário preenchido e confirmação de envio;
4. painel com interessado recebido;
5. conversão de lead em estudante;
6. controle de entregas e lembretes;
7. configuração de autenticação e permissões, sem expor credenciais.

Inclua as capturas na pasta `docs/screenshots/` e descreva no README o que foi testado. Não crie prints ilustrativos que possam ser confundidos com evidência de uma publicação real.
