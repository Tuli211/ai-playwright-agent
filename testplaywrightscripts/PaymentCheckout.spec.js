import {test, request, expect} from '@playwright/test';
import {POManager} from '../pageobjects/POManager';
//js object-->string --> object
const testdata = JSON.parse(JSON.stringify(require('../testdataset/PlaceOrderTestData.json')));

test(`@Web Validate checkout feature`, async({page})=>{
    
    const PoManager = new POManager(page);

   // const username ='jha.tuli12@gmail.com', password ='P@ssw0rd@1';
   // const product ='iphone 13 pro';
   // const countryCode = 'Indi';
   // const countryName = 'India';
   // const cardName = 'John Tribbiani';

    const loginPage = PoManager.getLoginPage();
    await loginPage.loginToApp(testdata.username, testdata.password);

    const dashboardpage = PoManager.getDashboardPage();
    await dashboardpage.isProductListVisible();
    await dashboardpage.addProductToCart(testdata.product);

    const checkoutPage = PoManager.getCheckoutPage();
    await checkoutPage.navigateToCart();
    await checkoutPage.verifyCartSection(testdata.product);
    await checkoutPage.selectCountryAndCardDetails(testdata.countryCode, testdata.countryName, testdata.cardName);
    const orderId = (await checkoutPage.getOrderIdAndSuccessMsg()).replace(/[^a-z0-9]/gi, ' ').trim().split(' ').pop();
    console.log('Order ID: ', orderId);

    await checkoutPage.verifyOrderId(orderId);
  //  await page.screenshot({ path: 'screenshot.png', fullPage: true });

});