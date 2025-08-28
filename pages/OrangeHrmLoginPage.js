exports.OrangeHrmLoginPage = class OrangeHrmLoginPage {

    constructor(page) {
        this.page = page
        this.username_textbox = page.getByPlaceholder('Username')
        this.password_textbox = page.getByPlaceholder('Password')
        this.login_button = page.getByRole('button', { name: 'Login' })
    }

    async insertarCredenciales(username, password) {
        await this.username_textbox.click()
        await this.username_textbox.fill(username)
        await this.password_textbox.click()
        await this.password_textbox.fill(password)
    }

    async clickLoginButton() {
        await this.login_button.click()
    }

}