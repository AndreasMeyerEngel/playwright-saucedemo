import { test, expect } from "@playwright/test";

// Importa Page Objects usados ANTES do fluxo de checkout
import { LoginPage } from "../pages/loginPage";
import { InventoryPage } from "../pages/inventoryPage";
import { CartPage } from "../pages/cartPage";

// Importa os dados de teste
import { USERS } from "../fixtures/usersData";
import { CHECKOUT_INFO } from "../fixtures/checkoutData";

// Importa o fluxo de negócio
import { completeCheckout } from "../flows/checkoutFlow";

test.describe("Cenários de Teste Saucedemo", () => {
  test("Cenário 1: Fluxo de compra (standard_user)", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.login(USERS.standard, USERS.password);
    await expect(page).toHaveURL(/.*inventory\.html/);

    // 2. Ações no inventário
    await inventoryPage.addSecondProductToCart();
    await inventoryPage.addThirdProductToCart();
    await inventoryPage.removeSecondProductFromCart();

    // 3. Acessar carrinho
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart\.html/);

    // 4. Validação
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems.first()).toContainText("Sauce Labs Bolt T-Shirt");

    // 5. Finalizar o pedido
    await completeCheckout(page, CHECKOUT_INFO);
  });

  test("Cenário 2: Fluxo de compra (performance_glitch_user)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.login(USERS.glitch, USERS.password);
    await expect(page).toHaveURL(/.*inventory\.html/);

    // 2. Ações no inventário
    await inventoryPage.addSecondProductToCart();
    await inventoryPage.addThirdProductToCart();
    await inventoryPage.removeSecondProductFromCart();

    // 3. Acessar carrinho
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart\.html/);

    // 4. Validação
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems.first()).toContainText("Sauce Labs Bolt T-Shirt");

    // 5. Finalizar o pedido
    await completeCheckout(page, CHECKOUT_INFO);
  });

  // NESSE CENÁRIO, TEMOS UM BUG NO SAUCEDEMO, POIS ELE PERMITE FINALIZAR O PEDIDO COM O CARRINHO VAZIO
  test("Cenário 3: Tentar finalizar pedido com carrinho vazio (standard_user)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.login(USERS.standard, USERS.password);
    await expect(page).toHaveURL(/.*inventory\.html/);

    // 2. Acessar carrinho
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart\.html/);
    await expect(cartPage.cartItems).toHaveCount(0);

    // 3. Tentar finalizar o pedido
    await completeCheckout(page, CHECKOUT_INFO);
  });
});
