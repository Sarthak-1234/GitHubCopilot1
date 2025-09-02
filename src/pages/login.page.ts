import { BasePage } from './base.page.ts';

export class LoginPage extends BasePage {
    private get username() { return $('#username') }
    private get password() { return $('#password') }
    private get submitBtn() { return $('button[type="submit"]') }

    async login(username: string, password: string) {
        await this.username.setValue(username);
        await this.password.setValue(password);
        await this.submitBtn.click();
    }
}
