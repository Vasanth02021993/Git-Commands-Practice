
import { test, expect } from '../../fixtures/test-fixtures';
import { loginData } from '../../test-data/login-test-data';

test.describe('Skipped Tests and Assertion Failures', () => {

  // ==========================================
  // SECTION 1: SKIPPED TESTS
  // ==========================================

  // TC01 - Skip a particular test
  test.skip('TC01 - Forgot Password (Skipped)', async ({ loginPage }) => {

    await loginPage.open();

    console.log('Forgot Password test');

  });


  // TC02 - Conditional Skip
  test('TC02 - Mobile Login (Conditional Skip)', async ({ loginPage, isMobile }) => {

    test.skip(!isMobile, 'This test runs only on mobile devices');

    await loginPage.open();

    console.log('Mobile Login test executed');

  });


  // TC03 - Temporarily Skip
  test('TC03 - Invalid Login (Temporarily Skipped)', async ({ loginPage }) => {

    test.skip(true, 'Temporarily skipped for demonstration');

    await loginPage.open();

  });


  // TC04 - Known failing test using fixme
  test.fixme('TC04 - Password Reset (Fix Required)', async ({ loginPage }) => {

    await loginPage.open();

    console.log('Password Reset test');

  });


  // ==========================================
  // SECTION 2: ASSERTION FAILURES
  // ==========================================

  // TC05 - Incorrect Expected Result
  test('TC05 - Login Status Assertion Failure', async () => {

    const actualResult = 'Login Successful';

    const expectedResult = 'Login Successful';

    //const expectedResult = 'Login Failed';

    expect(actualResult).toBe(expectedResult);

  });


  // TC06 - Incorrect Page Title
  test('TC06 - Page Title Assertion Failure', async ({ loginPage }) => {

    await loginPage.open();

    await expect(loginPage.page).toHaveTitle('Incorrect Page Title');

  });


  // TC07 - Product Catalog Assertion Failure
  test('TC07 - Product Catalog Assertion Failure', async () => {

    const actualMessage = 'Products';


    //const expectedMessage = 'Invalid Product Catalog';
    const expectedMessage = 'Products';

    expect(actualMessage).toBe(expectedMessage);

  });


  // ==========================================
  // SECTION 3: SOFT ASSERTIONS
  // ==========================================

  // TC08 - Soft Assertion
  test('TC08 - Soft Assertion Example', async ({ loginPage }) => {

    await loginPage.open();

    // Assertion 1 - Will fail
    expect.soft('Login Page').toBe('Dashboard');

    console.log('Execution continues after first failure');

    // Assertion 2 - Will also fail
    //expect.soft('Username').toBe('Email');
    expect.soft('Username').toBe('Username');
    console.log('Execution continues after second failure');

  });

});
