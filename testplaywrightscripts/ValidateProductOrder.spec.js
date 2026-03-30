const{test, request, expect}= require('@playwright/test');
const loginPayLoad = {userEmail: "jha.tuli12@gmail.com", userPassword: "P@ssw0rd@1"};
let apiContext;
let token;
const product = 'ADIDAS ORIGINAL', price ='$ 11500';

test.beforeAll(async()=>{
    apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data : loginPayLoad 
        });

    expect(loginResponse.ok()).toBeTruthy();
    let loginResponseJson = await loginResponse.json();
    token = await loginResponseJson.token;
});

test.afterAll(async()=>{
    //Dispose all the response
    await apiContext.dispose();
});

test('Add product to cart', async({page})=>{
    page.addInitScript(value=>{
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/');
    const productlist = page.locator("div[class*='card-body']");
    const product_count = await productlist.count();
    for(let i=0; i<product_count; i++){
        await productlist.first().waitFor();
        const productname= await productlist.nth(i).locator('h5').textContent();
        if(productname === product){
            await productlist.nth(i).getByRole('button', {name: 'Add To Cart'}).click();
            break;
        }
    }
    await page.locator('button[routerlink*=cart]').click();
    const productdetails = page.locator("ul[class*='cartWrap'] div[class='cartSection']");
    expect(await productdetails.locator('h3').textContent()).toEqual(product);
    expect(await productdetails.locator('p').nth(1).textContent()).toContain(price);


});

test('Check Order list', async({page})=>{
    page.addInitScript(value=>{
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator("button[routerlink*='myorders']").click();
    const NoOrderMsg = page.locator(" //div[contains(text(),'You have No Orders to show at this time.')]");
    const orderlist = page.getByRole('heading', {name:'Your Orders'});
    await expect(NoOrderMsg.or(orderlist).first()).toBeVisible();
});