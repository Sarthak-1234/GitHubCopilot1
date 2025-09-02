import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/login.page.ts';

const loginPage = new LoginPage();

Given('I am on the login page', async () => {
    await browser.url('/login');
});

When('I login with valid credentials', async () => {
    await loginPage.login('testuser', 'password123');
});

Then('I should see the dashboard', async () => {
    await expect(browser).toHaveUrl('/dashboard');
});
