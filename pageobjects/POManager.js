const {Loginpage} = require('./Loginpage');
const {Dashboardpage} = require('./Dashboardpage');
const {CartandCheckoutpage} = require('./CartandCheckoutpage');

class  POManager{

    constructor(page){

        this.page = page;
        this.loginPage = new Loginpage(this.page);
        this.dashboardpage = new Dashboardpage(this.page);
        this.checkoutPage = new CartandCheckoutpage(this.page);
    }

    getLoginPage(){

        return this.loginPage;
    }

    getDashboardPage(){

        return this.dashboardpage;
    }

    getCheckoutPage(){

        return this.checkoutPage;
    }

}
module.exports = {POManager};