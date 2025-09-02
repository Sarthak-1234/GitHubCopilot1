export class BasePage {
    private get title() { return $('h1') }

    async getPageTitle(): Promise<string> {
        return await this.title.getText();
    }

    async navigateTo(path: string) {
        await browser.url(path);
    }
}
