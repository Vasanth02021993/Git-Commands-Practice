import { Page, Locator, expect } from '@playwright/test';

export class ProductCatalogPage {
  readonly page: Page;

  readonly productCatalog: Locator;
  readonly priceSection: Locator;
  readonly rebateFeeSection: Locator;
  readonly attributesSection: Locator;
  readonly medispanSection: Locator;

  constructor(page: Page) {
    this.page = page;

    this.productCatalog = page.getByRole('heading', { name: 'Product Catalog' });

    this.priceSection = page.getByRole('tab', { name: 'Price', exact: true });
    this.rebateFeeSection = page.getByRole('tab', { name: 'Rebate/Fee', exact: true });
    this.attributesSection = page.getByRole('tab', { name: 'Attributes', exact: true });
    this.medispanSection = page.getByRole('tab', { name: 'Medispan', exact: true });
  }

  // async verifyProductCatalogLoaded() {
  //   await expect(this.page).toHaveURL('**/admin/products');
  //   await expect(this.productCatalog).toBeVisible();
  // }

  
async verifyProductCatalogLoaded(): Promise<void> {
  await expect(this.page).toHaveURL(/\/admin\/products\/?$/, {
    timeout: 15000,
  });

  await expect(this.productCatalog).toBeVisible({
    timeout: 10000,
  });
}

  async verifyProductCatalogSections() {
    await expect(this.priceSection).toBeVisible();
    await expect(this.rebateFeeSection).toBeVisible();
    await expect(this.attributesSection).toBeVisible();
    await expect(this.medispanSection).toBeVisible();
  }
}
