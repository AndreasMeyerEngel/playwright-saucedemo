import { type Page, type Locator } from "@playwright/test";

export class CheckoutTwoPage {
  readonly page: Page;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.finishButton = page.locator('[data-test="finish"]');
  }

  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }
}
