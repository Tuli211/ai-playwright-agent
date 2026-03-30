const{expect} = require('@playwright/test');
class Loginpage{

    constructor(page){
        this.page = page;
        this.email= page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signin = page.locator('[value=Login]');

    }

    async loginToApp(username , password){
        await this.page.goto('https://rahulshettyacademy.com/client/#/',{
            waitUntil: 'load', // default is 'load', can also try 'domcontentloaded' or 'networkidle'
           timeout: 60000     // increase timeout if site is slow
        });
        await this.email.fill(username);
        await this.password.fill(password);
        await this.signin.click();
        await this.validateUserLogin();
    }

    async validateUserLogin(){
         await expect(this.page.getByRole('heading',{name: 'Automation'})).toBeVisible();
         console.log('Login Successful');
    }
}
module.exports = {Loginpage};

