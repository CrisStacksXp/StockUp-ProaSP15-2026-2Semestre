# 🧠 StockUp — Contexto e Diretrizes do Projeto

## 1. Identidade do projeto

O StockUp é uma aplicação web de gerenciamento de estoque voltada para pequenas e médias empresas, como petshops, mercados, lojas de eletrônicos e lojas de materiais de construção.

Seu objetivo é facilitar o controle de mercadorias, entradas, saídas, vendas, valores e disponibilidade de produtos.

### Objetivos funcionais
- Cadastro, edição e listagem de produtos.
- Registro de entrada de mercadorias.
- Registro de vendas e saída de produtos.
- Cálculo do total vendido.
- Dashboard com indicadores do negócio.
- Monitoramento e alertas de estoque baixo.
- Autenticação e cadastro de usuários.

O projeto é um integrador de um curso Front-end e também possui finalidade educacional. Priorize soluções que permitam compreender a implementação e suas responsabilidades.

## 2. Tecnologias e arquitetura

Tecnologias utilizadas:
- Vite + JavaScript Vanilla.
- HTML5 e CSS3.
- Tailwind CSS.
- Firebase Authentication.
- Cloud Firestore.
- ApexCharts.
- GSAP, quando necessário.
- Phosphor Icons.
- SVG para elementos gráficos.

### Estrutura principal

- `src/components/`: componentes reutilizáveis.
- `src/pages/app/`: páginas internas da aplicação.
- `src/pages/public/`: páginas públicas.
- `src/services/`: serviços de autenticação e banco de dados.
- `src/styles/`: estilos complementares.
- `src/util/`: funções utilitárias e roteamento.
- `src/main.js`: inicialização da aplicação.
- `src/style.css`: estilos globais e identidade visual.

A aplicação utiliza SPA com History API.

**Regra:** preserve a arquitetura atual. Não introduza frameworks, bibliotecas ou padrões arquiteturais novos sem necessidade.

## 3. Funcionalidades e responsabilidades das páginas

### DashboardPage
Apresenta uma visão geral do negócio:
- Indicadores de vendas e movimentações.
- Total vendido.
- Gráfico de movimentações utilizando ApexCharts.
- Visão geral do estoque.
- Priorização dos produtos mais críticos.

A listagem de estoque deve priorizar produtos com menor disponibilidade, organizando-os do estado mais crítico ao mais seguro.

### ListProductsPage
Responsável pela consulta e administração dos produtos.

Informações:
- Nome.
- Categoria.
- Valor.
- Quantidade.
- Status do estoque.

Classificação visual:
- Estoque muito baixo: vermelho `#fb2c36`.
- Estoque baixo: laranja `#ff6900`.
- Atenção: amarelo `#f0b100`.
- Zona segura: verde `#00bc7d`.

Implementar:
- Listagem dinâmica.
- Edição de produtos.
- Paginação centralizada na parte inferior.
- Atualização dos dados conforme as alterações realizadas.

### RegisterProductsPage
Responsável pelo cadastro de novos produtos.

Campos:
- Nome.
- Categoria.
- Quantidade inicial.
- Valor unitário.

Validar os dados antes de realizar o cadastro.

### NewSalesPage
Responsável pelo registro de vendas.

Implementar:
- Busca de produtos cadastrados.
- Adição de produtos ao carrinho.
- Remoção de produtos do carrinho.
- Controle de quantidade.
- Cálculo automático do subtotal e total.
- Confirmação da venda.
- Atualização do estoque após a conclusão da operação.

Impedir vendas com quantidade superior à disponibilidade.

### GoodsReceiptPage
Responsável pelo registro de entrada de mercadorias.

Informações:
- Produto.
- Data.
- Quantidade recebida.
- Observação opcional.

Possuir uma segunda seção para visualizar os produtos adicionados e suas respectivas movimentações.

A confirmação da entrada deve atualizar a quantidade disponível no estoque.

### AboutStockUp
Página institucional do projeto.

Responsável por apresentar a proposta, funcionalidades e diferenciais do StockUp.

Corrigir os estilos existentes e implementar efeitos de parallax tanto durante a rolagem para baixo quanto para cima.

Utilizar animações sutis e transições suaves, respeitando a estrutura atual.

### MenuComponent
Responsável pelas opções complementares da aplicação.

Desenvolver as seguintes telas:
- LGPD e privacidade.
- Central de dúvidas.
- Plano atual do usuário.
- Configurações.

Utilizar informações fictícias claramente identificadas quando não houver integração real disponível.

As configurações devem possuir funcionalidades coerentes com a aplicação, como:
- Alteração de tema.
- Preferências de notificações.
- Dados de perfil.
- Preferências de exibição.

Não apresentar funcionalidades fictícias como se fossem integrações reais.

## 4. Identidade visual e UI/UX

O StockUp possui uma identidade visual moderna, tecnológica, minimalista e profissional.

A interface deve transmitir:
- Organização.
- Profissionalismo.
- Clareza.
- Confiabilidade.
- Facilidade de utilização.

### Diretrizes visuais

- Priorizar cores sólidas e contrastes equilibrados.
- Utilizar verde e azul em pequenos detalhes.
- Aplicar gradientes discretos quando fizer sentido.
- Utilizar elementos lineares e detalhes gráficos relacionados à identidade da marca.
- Manter hierarquia visual clara.
- Evitar excesso de elementos decorativos.
- Evitar aparência genérica de dashboards produzidos por IA.
- Utilizar espaçamentos consistentes.
- Priorizar componentes reutilizáveis.

Utilizar `src/style.css` como referência principal para cores, variáveis, tipografia e padrões globais.

**Não inventar novas cores ou estilos globais sem verificar os padrões existentes.**

### Animações

Referências visuais: Awwwards.

Priorizar:
- Parallax.
- Transições entre páginas.
- Animações de entrada.
- Microinterações.
- Efeitos magnéticos pontuais.
- Feedback visual em botões e elementos interativos.

GSAP pode ser utilizado quando realmente agregar valor.

Evitar animações excessivas e garantir uma alternativa para usuários com `prefers-reduced-motion`.

### Ícones

- Phosphor Icons para ícones gerais da interface.
- Simple Icons para marcas e tecnologias.
- SVG para recursos gráficos personalizados.

Evitar misturar bibliotecas de ícones desnecessariamente.

## 5. Responsividade e acessibilidade

Todas as páginas devem se adaptar à viewport do usuário.

Diretrizes:
- Evitar rolagem desnecessária.
- Utilizar `min-height`, `max-height` e unidades relativas quando apropriado.
- Permitir rolagem interna quando houver conteúdo extenso.
- Não cortar informações para forçar uma página sem scroll.
- Garantir funcionamento em dispositivos móveis.
- Utilizar HTML semântico.
- Manter contraste adequado.
- Garantir navegação por teclado.
- Adicionar textos alternativos quando necessários.
- Respeitar preferências de movimento reduzido.

### VLibras

Integrar o VLibras à aplicação para oferecer acessibilidade em Libras.

Antes de implementar, verificar se já existe alguma integração e evitar scripts duplicados.

Utilizar a integração oficial e posicionar o widget sem prejudicar a navegação ou os componentes existentes.

## 6. Firebase e integridade dos dados

Firebase é responsável pela autenticação e persistência dos dados.

Diretrizes:
- Reutilizar os serviços existentes em `src/services/`.
- Separar autenticação de operações do banco de dados.
- Utilizar operações assíncronas corretamente.
- Tratar erros e estados de carregamento.
- Validar os dados antes de enviá-los.
- Evitar operações duplicadas.
- Atualizar a interface após operações bem-sucedidas.
- Proteger páginas e operações que exigem autenticação.
- Garantir que cada usuário acesse somente os dados autorizados pelas regras de segurança.

### Regras de movimentação

As operações de estoque devem preservar a integridade dos dados.

- Entrada: acrescenta quantidade ao estoque.
- Venda: subtrai quantidade do estoque.
- Cancelamento de operação: deve considerar a reversão da movimentação.
- Venda: não pode resultar em estoque negativo.

Sempre que uma operação envolver múltiplas alterações relacionadas, avaliar o uso de transações do Firestore.

Não confiar exclusivamente nas validações do frontend. Regras de segurança e validações no banco também são necessárias.

## 7. Regras de implementação

1. Preserve a estrutura atual do projeto.
2. Antes de modificar um arquivo, entenda suas dependências.
3. Reutilize componentes e funções existentes.
4. Evite duplicação de código.
5. Mantenha responsabilidades separadas.
6. Utilize nomes claros e consistentes.
7. Não remova funcionalidades existentes sem autorização.
8. Não substitua arquivos inteiros quando uma alteração localizada resolver o problema.
9. Não crie arquivos desnecessários.
10. Não instale bibliotecas sem justificar sua necessidade.
11. Não altere arquivos fora do escopo solicitado.
12. Preserve compatibilidade com Vite e JavaScript Vanilla.

## 8. Fluxo de trabalho obrigatório

Para cada tarefa, siga esta sequência:

### ETAPA 1 — Análise
- Identifique os arquivos relacionados.
- Leia apenas os arquivos necessários.
- Entenda as funcionalidades existentes.
- Verifique dependências e possíveis impactos.

### ETAPA 2 — Planejamento
- Defina os arquivos que precisam ser alterados.
- Escolha a solução mais simples.
- Identifique possíveis riscos.
- Não implemente funcionalidades fora do escopo.

### ETAPA 3 — Implementação
- Execute a tarefa solicitada.
- Preserve os padrões existentes.
- Evite refatorações desnecessárias.

### ETAPA 4 — Verificação
- Verifique erros de JavaScript.
- Verifique a estrutura HTML.
- Confira responsividade.
- Teste as interações implementadas.
- Verifique possíveis regressões.

### ETAPA 5 — Relatório
Ao finalizar, informe:

- Funcionalidades implementadas.
- Arquivos modificados.
- Como testar.
- Problemas encontrados.
- Pendências existentes.

Não afirmar que algo foi testado se a verificação não foi executada.

## 9. Eficiência e controle de contexto

O consumo de tokens deve ser tratado como um recurso.

- Não leia o projeto inteiro em todas as tarefas.
- Consulte apenas os arquivos relacionados.
- Não repita informações já documentadas neste arquivo.
- Evite explicações extensas durante a implementação.
- Não apresente planos excessivamente detalhados para tarefas simples.
- Não refatore código sem necessidade.
- Antes de criar uma funcionalidade, verifique se ela já existe.
- Caso encontre uma dúvida que possa comprometer a implementação, pergunte antes de realizar alterações significativas.

Priorize precisão, simplicidade e consistência.

## 10. Princípio fundamental

O StockUp também é um projeto de aprendizado.

Toda implementação deve considerar:

**"Esta solução é funcional, coerente com a arquitetura e permite que o estudante compreenda o que está sendo desenvolvido?"**

Priorize código legível, organizado, reutilizável e fácil de manter.