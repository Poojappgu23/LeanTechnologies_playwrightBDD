"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginPage = void 0;
class LoginPage {
    constructor(page) {
        this.page = page;
    }
    async login(username, password) {
        await this.page.fill('input[data-test="username"]', username);
        await this.page.fill('input[data-test="password"]', password);
        await this.page.click('input[data-test="login-button"]');
    }
}
exports.LoginPage = LoginPage;
