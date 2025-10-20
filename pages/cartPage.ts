import { type Page, type Locator } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItems = page.locator(".cart_item");
  }

  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
