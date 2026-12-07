import { test } from '../../fixtures/test-fixtures';
import { loginData } from '../../test-data/login-test-data';

test('Valid user Login', async ({ loginPage, productCatalogPage }) => {

  await loginPage.open();

  // await loginPage.verifyLoginPageLoaded();

  await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password
  );

  await productCatalogPage.verifyProductCatalogLoaded();
  await productCatalogPage.verifyProductCatalogSections();

});
