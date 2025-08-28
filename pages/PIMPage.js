exports.PIMPage = class PIMPage {

    constructor(page) {
        this.page = page
        
        //Tab Menu Options
        this.addEmployee_button = page.getByRole('link', { name: 'Add Employee' });
        this.employeeList_button = page.getByRole('link', { name: 'Employee List' });

        //Add Employee Form
        this.firstName_textbox = page.getByPlaceholder('First Name');
        this.middleName_textbox = page.getByPlaceholder('Middle Name');
        this.lastName_textbox = page.getByPlaceholder('Last Name');
        this.employeeId_textbox = page.locator('div').filter({ hasText: /^Employee Full NameRequiredRequiredEmployee Id$/ }).getByRole('textbox').nth(3);
        this.userImage_file = page.locator('input[type="file"]');
        this.details_toggle = page.locator('form span');
        this.username_textbox = page.locator('div:nth-child(4) > .oxd-grid-2 > div > .oxd-input-group > div:nth-child(2) > .oxd-input');
        this.enableUser_checkbox = page.locator('label').filter({ hasText: 'Enabled' }).locator('span');
        this.password_textbox = page.locator('input[type="password"]').first();
        this.confirmPassword_textbox = page.locator('input[type="password"]').nth(1);
        this.save_button = page.getByRole('button', { name: 'Save' });

        //Employee List
        this.search_textbox = page.getByPlaceholder('Type for hints...').first();
        this.search_button = page.getByRole('button', { name: 'Search' });

    }

    async clickAddEmployeeScreen() {
        await this.addEmployee_button.click();
    }

    async clickEmployeeListScreen() {
        await this.employeeList_button.click();
    }

    async fillFirstNameTextbox(firstname) {
        await this.firstName_textbox.click();
        await this.firstName_textbox.fill(firstname);
    }

    async fillMiddleNameTextbox(middlename) {
        await this.middleName_textbox.click();
        await this.middleName_textbox.fill(middlename);
    }

    async fillLastNameTextbox(lastname) {
        await this.lastName_textbox.click();
        await this.lastName_textbox.fill(lastname);
    }

    async uploadUserImage(imagePath) {
        await this.userImage_file.setInputFiles(imagePath);
    }

    async clickDetailsToggle() {
        await this.details_toggle.click();
    }

    async fillUsernameTextbox(username) {
        await this.username_textbox.click();
        await this.username_textbox.fill(username);
    }

    async clickEnableUserCheckbox() {
        await this.enableUser_checkbox.click();
    }

    async fillPasswordTextbox(password) {
        await this.password_textbox.click();
        await this.password_textbox.fill(password);
    }

    async fillConfirmPasswordTextbox(confirmPassword) {
        await this.confirmPassword_textbox.click();
        await this.confirmPassword_textbox.fill(confirmPassword);
    }

    async clickSaveButton() {
        await this.save_button.click();
    }

    async searchEmployee(employeeName, employeeLastName) {
        await this.search_textbox.fill(employeeName + ' ' + employeeLastName);
    }

    async clickSearchButton() {
        await this.search_button.click();
    }

}