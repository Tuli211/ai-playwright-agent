const{expect} = require('@playwright/test');
class CartandCheckoutpage{

    constructor(page){
        this.page = page;
       this.addtocart = page.locator('button[routerlink*=cart]');
       this.myCartTitle = page.getByRole('heading',{name:'My Cart'});
       this.cartItems = page.locator('.cart .infoWrap');
       this.checkout = page.getByRole('button',{name:'Checkout'});
       this.enterCountry = page.getByPlaceholder('Select Country');
       this.enterCardName = page.locator("//div[text()='Name on Card ']/following-sibling::input");
       this.placeOrderBtn = page.locator("//a[normalize-space()='Place Order']");
       this.thankYouTitle = page.getByRole('heading', {name:'Thankyou for the order.'});
       this.orderId = page.locator("//td/label[@class='ng-star-inserted']");
       this.orderBtn = page.locator("button[routerlink='/dashboard/myorders']");
    }
 
    async navigateToCart(){
        await this.addtocart.click();
       // await this.page.waitForLoadState('domcontentloaded');
        await this.myCartTitle.isVisible();

    }

    async verifyCartSection(productname){
        await this.cartItems.waitFor({ state: 'visible', timeout: 10000 });
        if(!await this.cartItems.isVisible()){
            console.log('Cart is Empty');
             return; 
        }
        const cartItemName = await this.cartItems.locator('.cartSection h3').textContent();
        if(cartItemName?.trim() === productname){
            console.log('Product is Added to the Cart');
        }
        await this.checkout.waitFor({ state: 'visible', timeout: 10000 });
        await this.checkout.click();
    }

    async selectCountryAndCardDetails(countryCode, countryName, cardName){
        await this.enterCountry.waitFor({ state: 'visible', timeout: 10000 });
        await this.enterCountry.pressSequentially(countryCode,{
            delay: 200,   // 200 ms between each keystroke
            timeout: 5000 // 5 seconds max to complete typing
        });
        await this.page.getByText(countryName, { exact: true }).click();
        await this.enterCardName.fill(cardName);
    }

    async getOrderIdAndSuccessMsg(){

        await this.placeOrderBtn.click();
        await expect(this.thankYouTitle).toBeVisible();
        const productOrderId = await this.orderId.textContent();
        return productOrderId;
    }

    async verifyOrderId(orderId){
        await this.orderBtn.click();
      //  await this.page.waitForFunction(() => {
      //      return window.someProcessFinished === true;
      //   });
        const bool = await this.getOrderIDLocator(orderId).isVisible();
        return bool ;
    }

    getOrderIDLocator(id){
        return this.page.locator("//tr[@class='ng-star-inserted']/th[text()='"+ id +"']");
    }

}
module.exports={CartandCheckoutpage};