import { Given, Then } from '@cucumber/cucumber';
import { BasePage } from '../pages/base.page.ts';

const basePage = new BasePage();

Given('I am on the search page', async function() {
    await basePage.navigateTo('/');
});

Then('I should see the search input field', async function() {
    const searchInput = await $('textarea[name="q"]');
    await expect(searchInput).toBeDisplayed();
});

Then('I should see the page title {string}', async function(expectedTitle) {
    const title = await browser.getTitle();
    await expect(title).toBe(expectedTitle);
});
