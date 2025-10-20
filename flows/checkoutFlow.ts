import { type Page, expect } from "@playwright/test";
import { CartPage } from "../pages/cartPage";
import { CheckoutOnePage } from "../pages/checkoutOnePage";
import { CheckoutTwoPage } from "../pages/checkoutTwoPage";
import { CheckoutCompletePage } from "../pages/checkoutCompletePage";
import type { CheckoutInfo } from "../fixtures/checkoutData";

/**
 * Encapsula o fluxo de checkout completo a partir da página do carrinho.
 * @param page A instância da página do Playwright
 * @param checkoutData Os dados de informação do checkout (nome, sobrenome, cep)
 */
export async function completeCheckout(
  page: Page,
  checkoutData: CheckoutInfo
): Promise<void> {
  const cartPage = new CartPage(page);
  const checkoutOnePage = new CheckoutOnePage(page);
  const checkoutTwoPage = new CheckoutTwoPage(page);
  const checkoutCompletePage = new CheckoutCompletePage(page);

  await cartPage.clickCheckout();
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);

  await checkoutOnePage.fillCheckoutInfo(
    checkoutData.firstName,
    checkoutData.lastName,
    checkoutData.postalCode
  );
  await expect(page).toHaveURL(/.*checkout-step-two\.html/);

  await checkoutTwoPage.clickFinish();
  await expect(page).toHaveURL(/.*checkout-complete\.html/);

  await expect(checkoutCompletePage.completeHeader).toHaveText(
    "Thank you for your order!"
  );
}
