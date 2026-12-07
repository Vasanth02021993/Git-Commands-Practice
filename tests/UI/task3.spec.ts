
import { test, expect } from '@playwright/test';
import { Task3Page } from '../../pages/task3Page';
import { HomePage } from '../../pages/HomePage';
import { loginData2 } from '../../test-data/login-test-data';

test.describe('Login and Logout Scenarios', () => {

    test.describe.configure({ mode: 'serial' });

    loginData2.forEach((data, index) => {

        test(`Login and logout scenario ${index + 1}`, async ({ page }) => {

            const task3Page = new Task3Page(page);
            const homePage = new HomePage(page);

            // Step 1: Open application
            await task3Page.open();

            // Step 2: Login
            await task3Page.login(data.username, data.password);

            console.log('Current URL:', page.url());

console.log('Page content:',
    (await page.locator('body').innerText()).substring(0, 3000)
);

console.log('Logout text count:',
    await page.getByText('Logout', { exact: true }).count()
);

console.log('Page HTML:',
    (await page.locator('body').innerHTML()).substring(0, 5000)
);

            // Step 3: Wait for dashboard
            await page.waitForTimeout(2000);

            // Step 4: Inspect Logout elements
            const logoutDetails = await page
                .locator('span.menu-span')
                .evaluateAll(elements =>
                    elements.map(element => {
                        const rect = element.getBoundingClientRect();
                        const style = window.getComputedStyle(element);

                        return {
                            text: element.textContent?.trim(),
                            className: element.className,
                            display: style.display,
                            visibility: style.visibility,
                            width: rect.width,
                            height: rect.height,
                            parentHTML: element.parentElement?.outerHTML,
                            grandParentHTML: element.parentElement?.parentElement?.outerHTML
                        };
                    })
                );

            console.log(
                'Logout Element Details:',
                JSON.stringify(logoutDetails, null, 2)
            );

            // Step 5: Inspect exact Logout text
            const logoutTextDetails = await page
                .getByText('Logout', { exact: true })
                .evaluateAll(elements =>
                    elements.map(element => ({
                        tag: element.tagName,
                        className: element.className,
                        visible: element.checkVisibility(),
                        html: element.outerHTML
                    }))
                );

            console.log(
                'Logout Text Details:',
                JSON.stringify(logoutTextDetails, null, 2)
            );

            // DEBUGGING ONLY:
            // Temporarily stop here.
            // We will add logout verification after identifying the correct locator.

        });

    });

});
