const{expect} = require('@playwright/test');
class Dashboardpage{

    constructor(page){
        this.page = page;
        this.products= page.locator('[id=products]'); 
        this.productList= page.locator('div.card div.card-body');
        this.addtocart = page.locator('button[routerlink*=cart]');

    }
    async isProductListVisible(){
        let result = await this.products.isVisible();
        return result;            
    }

    async addProductToCart(productname){
        let isVisible = await this.isProductListVisible();
        const size = await this.productList.count();
       if(isVisible){
            for(let i=0; i< size; i++){
            await this.productList.first().textContent();
            const product = await this.productList.locator('h5 b');
                if(await product.nth(i).textContent()=== productname){
                    await this.productList.nth(i).getByRole('button', {name: 'Add To Cart'}).click();
                    break;
                }
            }
          //  await this.page.waitForFunction(() => {
            // Check that a specific global JS variable or DOM state indicates completion
          //  return window.someProcessFinished === true;
          // });

        }
    }

}
module.exports={Dashboardpage};
