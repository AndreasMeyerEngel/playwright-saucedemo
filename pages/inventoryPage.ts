import { type Page, type Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator(".shopping_cart_link");
    this.inventoryItems = page.locator(".inventory_item");
  }

  async addSecondProductToCart(): Promise<void> {
    await this.inventoryItems
      .nth(1)
      .locator('button:has-text("Add to cart")')
      .click();
  }

  async addThirdProductToCart(): Promise<void> {
    await this.inventoryItems
      .nth(2)
      .locator('button:has-text("Add to cart")')
      .click();
  }

  async removeSecondProductFromCart(): Promise<void> {
    await this.inventoryItems
      .nth(1)
      .locator('button:has-text("Remove")')
      .click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }
}
