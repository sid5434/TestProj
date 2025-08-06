import { test, expect } from '@playwright/test';

class MagentoPage {
  constructor(public page) {}

  async navigate() {
    await this.page.goto('https://magento.softwaretestingboard.com/', { timeout: 60000 });
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page).toHaveTitle(/Home Page/);
  }

  async hoverToTees() {
    // Wait for 'Women' main menu to be visible and hover
    const womenMenu = this.page.locator('a[id="ui-id-4"]');
    await womenMenu.waitFor({ state: 'visible', timeout: 10000 });
    await womenMenu.hover();
    // Wait for 'Tops' submenu under Women and hover
    const topsMenu = this.page.locator('a[id="ui-id-9"]');
    await topsMenu.waitFor({ state: 'visible', timeout: 10000 });
    await topsMenu.hover();
    // Wait for 'Tees' submenu under Tops and hover/click
    const teesMenu = this.page.locator('a[id="ui-id-13"]');
    await teesMenu.waitFor({ state: 'visible', timeout: 10000 });
    await teesMenu.hover();
    await teesMenu.click();
    // Wait for navigation to complete
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page).toHaveURL('https://magento.softwaretestingboard.com/women/tops-women/tees-women.html');
  }

  async searchWomenTees() {
    const searchBox = this.page.locator('input[type="text"][name="q"]');
    await searchBox.fill('Women Tees');
    await searchBox.press('Enter');
    const products = this.page.locator('.product-item');
    const count = await products.count();
    expect(count).toBeGreaterThanOrEqual(5);
  }

  async selectSecondProduct() {
    const products = this.page.locator('.product-item');
    await products.nth(1).click();
    // Validate product detail page by checking for product title
    const productTitle = this.page.locator('h1.page-title span');
    await expect(productTitle).toBeVisible();
  }

  async selectSizeAndColorAddToCart() {
    await this.page.locator('div[option-label="M"]').click();
    await this.page.locator('div[option-label="Blue"]').click();
    const addToCartBtn = this.page.locator('button#product-addtocart-button');
    await expect(addToCartBtn).toBeEnabled({ timeout: 10000 });
    await addToCartBtn.click();
  }

  async verifyAddToCartToast() {
    const toast = this.page.locator('div.message-success.success.message');
    await expect(toast).toBeVisible();
    await expect(toast).toContainText('You added');
  }
}

test('Magento multistep product add to cart', async ({ page }) => {
  const magento = new MagentoPage(page);
  await magento.navigate();
  await magento.hoverToTees();
  await magento.searchWomenTees();
  await magento.selectSecondProduct();
  await magento.selectSizeAndColorAddToCart();
  await magento.verifyAddToCartToast();
});
