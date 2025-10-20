# Testes Automatizados - Saucedemo

Projeto de testes automatizados End-to-End (E2E) para o site [Saucedemo](https://www.saucedemo.com) utilizando Playwright e TypeScript com o padrão Page Object Model (POM).

## Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Executando os Testes](#executando-os-testes)
- [Visualizando Relatórios](#visualizando-relatórios)
- [Cenários de Teste - Saucedemo](#cenários-de-teste---saucedemo)
- [Desafio: Plano de Teste para TodoMVC - React](#desafio-plano-de-teste-para-todomvc---react)
- [Arquitetura e Design Patterns](#arquitetura-e-design-patterns)

## Sobre o Projeto

Este projeto implementa testes automatizados para o fluxo de compra completo do site Saucedemo, incluindo:

- Login com diferentes tipos de usuários
- Adição e remoção de produtos do carrinho
- Fluxo completo de checkout
- Validação de carrinho vazio (identificação de bug)

Adicionalmente, o projeto contém um plano de teste detalhado para a aplicação TodoMVC (React), demonstrando a capacidade de análise e planejamento de cenários de teste.

## Tecnologias Utilizadas

- **Playwright** v1.56.1 - Framework de automação de testes E2E
- **TypeScript** - Linguagem de programação
- **Node.js** - Ambiente de execução
- **Page Object Model (POM)** - Padrão de design para organização dos testes

## Estrutura do Projeto

```
teste/
├── pages/                           # Page Objects (Mapeamento de páginas)
│   ├── loginPage.ts                # Página de login
│   ├── inventoryPage.ts            # Página de inventário/produtos
│   ├── cartPage.ts                 # Página do carrinho
│   ├── checkoutOnePage.ts          # Página de informações do checkout
│   ├── checkoutTwoPage.ts          # Página de revisão do pedido
│   └── checkoutCompletePage.ts     # Página de confirmação do pedido
│
├── fixtures/                       # Dados de teste (Test Data)
│   ├── usersData.ts               # Credenciais dos usuários
│   └── checkoutData.ts            # Dados de checkout (nome, endereço, etc)
│
├── flows/                          # Fluxos de negócio reutilizáveis
│   └── checkoutFlow.ts            # Fluxo completo de checkout
│
├── tests/                          # Arquivos de teste
│   └── saucedemo.spec.ts          # Cenários de teste do Saucedemo
│
├── test-results/                   # Resultados dos testes (gerado automaticamente)
├── playwright-report/              # Relatório HTML (gerado automaticamente)
├── playwright.config.ts            # Configurações do Playwright
├── package.json                    # Dependências do projeto
├── Desafio_To_Do.md               # Plano de teste para TodoMVC
└── README.md                       # Documentação do projeto
```

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior)
- **npm** (geralmente instalado junto com o Node.js)

Para verificar se estão instalados:

```bash
node --version
npm --version
```

## Instalação

### Passo 1: Clone diretório do projeto

### Passo 2: Instale as dependências

```bash
npm install
```

Este comando irá instalar:

- Playwright e seus browsers
- TypeScript types
- Todas as dependências necessárias

### Passo 3: Instale os navegadores do Playwright (se necessário)

```bash
npx playwright install
```

Este comando baixa e instala os navegadores (Chromium, Firefox, WebKit) necessários para executar os testes.

## Executando os Testes

### Executar todos os testes

```bash
npm test
```

ou

```bash
npx playwright test
```

### Executar testes em um navegador específico

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Executar um arquivo de teste específico

```bash
npx playwright test tests/saucedemo.spec.ts
```

### Executar um teste específico por nome

```bash
npx playwright test -g "Cenário 1"
```

### Executar testes em modo debug

```bash
npx playwright test --debug
```

### Executar testes com interface visual (headed mode)

```bash
npx playwright test --headed
```

### Executar testes em modo UI (interface interativa)

```bash
npx playwright test --ui
```

## Visualizando Relatórios

Após executar os testes, você pode visualizar o relatório HTML:

```bash
npm run report
```

ou

```bash
npx playwright show-report
```

O relatório será aberto automaticamente no navegador e mostrará:

- Status de cada teste (passou/falhou)
- Tempo de execução
- Screenshots e traces (em caso de falha)
- Logs detalhados

## Cenários de Teste - Saucedemo

### Cenário 1: Fluxo de compra (standard_user)

**Objetivo:** Validar o fluxo completo de compra com um usuário padrão

**Passos:**

1. Realiza login com `standard_user`
2. Adiciona o 2º produto ao carrinho
3. Adiciona o 3º produto ao carrinho
4. Remove o 2º produto do carrinho
5. Acessa o carrinho e valida que há apenas 1 item ("Sauce Labs Bolt T-Shirt")
6. Preenche as informações de checkout
7. Finaliza o pedido
8. Valida a mensagem de confirmação: "Thank you for your order!"

### Cenário 2: Fluxo de compra (performance_glitch_user)

**Objetivo:** Validar o mesmo fluxo com um usuário que simula problemas de performance

**Passos:** Idênticos ao Cenário 1, mas usando `performance_glitch_user`

**Observação:** Este cenário testa a robustez dos testes em cenários de lentidão.

### Cenário 3: Tentar finalizar pedido com carrinho vazio (standard_user)

**Objetivo:** Identificar comportamento do sistema ao tentar finalizar compra sem produtos

**Passos:**

1. Realiza login com `standard_user`
2. Acessa o carrinho (vazio)
3. Tenta finalizar o pedido sem produtos

**BUG IDENTIFICADO:** O sistema permite finalizar o pedido mesmo com o carrinho vazio, quando deveria exibir uma mensagem de erro ou bloquear o botão de checkout.

---


## Arquitetura e Design Patterns

### Page Object Model (POM)

O projeto utiliza o padrão **Page Object Model** para separar a lógica de interação com a UI da lógica dos testes. Cada página do site tem uma classe correspondente:

#### LoginPage ([loginPage.ts](pages/loginPage.ts))

Responsável pelas interações na página de login:

- `goto()`: Navega para a página inicial
- `login(username, password)`: Preenche credenciais e clica no botão de login

**Elementos mapeados:**

- Campo de usuário (`data-test="username"`)
- Campo de senha (`data-test="password"`)
- Botão de login (`data-test="login-button"`)

#### InventoryPage ([inventoryPage.ts](pages/inventoryPage.ts))

Gerencia a página de produtos/inventário:

- `addSecondProductToCart()`: Adiciona o 2º produto ao carrinho
- `addThirdProductToCart()`: Adiciona o 3º produto ao carrinho
- `removeSecondProductFromCart()`: Remove o 2º produto do carrinho
- `goToCart()`: Navega para o carrinho

**Elementos mapeados:**

- Link do carrinho (`.shopping_cart_link`)
- Itens do inventário (`.inventory_item`)

#### CartPage ([cartPage.ts](pages/cartPage.ts))

Gerencia a página do carrinho de compras:

- `clickCheckout()`: Inicia o processo de checkout

**Elementos mapeados:**

- Botão de checkout (`data-test="checkout"`)
- Itens no carrinho (`.cart_item`)

#### CheckoutOnePage ([checkoutOnePage.ts](pages/checkoutOnePage.ts))

Gerencia a primeira etapa do checkout (informações pessoais):

- `fillCheckoutInfo(firstName, lastName, postalCode)`: Preenche os dados e avança

**Elementos mapeados:**

- Campo de nome (`data-test="firstName"`)
- Campo de sobrenome (`data-test="lastName"`)
- Campo de CEP (`data-test="postalCode"`)
- Botão continuar (`data-test="continue"`)

#### CheckoutTwoPage ([checkoutTwoPage.ts](pages/checkoutTwoPage.ts))

Gerencia a página de revisão do pedido:

- `clickFinish()`: Finaliza o pedido

**Elementos mapeados:**

- Botão finalizar (`data-test="finish"`)

#### CheckoutCompletePage ([checkoutCompletePage.ts](pages/checkoutCompletePage.ts))

Gerencia a página de confirmação:

**Elementos mapeados:**

- Cabeçalho de confirmação (`.complete-header`)

### Fixtures (Dados de Teste)

#### usersData.ts ([usersData.ts](fixtures/usersData.ts))

Contém as credenciais dos usuários para teste:

```typescript
export const USERS = {
  standard: "standard_user",
  glitch: "performance_glitch_user",
  password: "secret_sauce",
};
```

**Nota:** Em um ambiente real, essas credenciais deveriam estar em variáveis de ambiente (`.env`) ou em um gerenciador de segredos.

#### checkoutData.ts ([checkoutData.ts](fixtures/checkoutData.ts))

Define a estrutura e dados de checkout:

```typescript
export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const CHECKOUT_INFO: CheckoutInfo = {
  firstName: "Ronaldinho",
  lastName: "Gaúcho",
  postalCode: "99500000",
};
```

### Flows (Fluxos de Negócio)

#### checkoutFlow.ts ([checkoutFlow.ts](flows/checkoutFlow.ts))

Encapsula o fluxo completo de checkout para reutilização:

```typescript
completeCheckout(page, checkoutData);
```

**O que faz:**

1. Clica no botão de checkout no carrinho
2. Preenche as informações pessoais (nome, sobrenome, CEP)
3. Clica em finalizar
4. Valida a mensagem de confirmação

**Vantagens:**

- Reduz duplicação de código
- Facilita manutenção
- Permite reutilização em múltiplos testes

### Configuração do Playwright

O arquivo [playwright.config.ts](playwright.config.ts) define:

- **testDir**: `./tests` - Diretório dos testes
- **baseURL**: `https://www.saucedemo.com` - URL base da aplicação
- **fullyParallel**: `true` - Executa testes em paralelo
- **retries**: 2 tentativas em CI, 0 localmente
- **reporter**: `html` - Relatório em formato HTML
- **trace**: `on-first-retry` - Captura trace apenas em falhas

**Browsers configurados:**

- Chromium (Chrome)
- Firefox

## Boas Práticas Implementadas

1. **Separação de Responsabilidades**: Page Objects, Fixtures e Flows bem definidos
2. **Reutilização de Código**: Fluxos comuns encapsulados em funções
3. **Tipagem Forte**: Uso de TypeScript e interfaces
4. **Data-Driven Testing**: Dados de teste separados da lógica
5. **Locators Resilientes**: Uso de `data-test` attributes quando possível
6. **Assertions Explícitas**: Validações claras e legíveis
7. **Nomenclatura Descritiva**: Nomes de métodos e variáveis autoexplicativos


## Troubleshooting

### Erro: "Executable doesn't exist"

**Solução:** Execute `npx playwright install` para instalar os browsers.

### Testes falhando por timeout

**Solução:** Aumente o timeout no `playwright.config.ts`:

```typescript
timeout: 60000, // 60 segundos
```

### Erro: "Cannot find module"

**Solução:** Execute `npm install` para instalar as dependências.

## Contribuindo

Para contribuir com este projeto:

1. Siga as convenções de código existentes
2. Mantenha o padrão Page Object Model
3. Adicione testes para novas funcionalidades
4. Documente mudanças significativas
5. Use a sintaxe Gherkin (Given-When-Then) para novos cenários

## Licença

ISC

## Autor

Andreas Engel

## Links Úteis

- [Documentação do Playwright](https://playwright.dev/)
- [Saucedemo](https://www.saucedemo.com)
- [TodoMVC - React](https://todomvc.com/examples/react/dist/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
