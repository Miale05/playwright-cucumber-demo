exports.OrangeHrmDashboardPage = class OrangeHrmDashboardPage {

    constructor(page) {
        this.page = page
        this.dashboard_title = page.getByRole('heading', { name: 'Dashboard' });
        this.pim_module = page.getByRole('link', { name: 'PIM' });
    }

    async clickPIMModule() {
        await this.pim_module.click();
    }

}