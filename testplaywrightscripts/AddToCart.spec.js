const{test, expect} = require('@playwright/test')

test('Verify Add to Cart feature', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login/');
    await page.locator('#userEmail').fill('jha.tuli12@gmail.com');
    await page.locator('#userPassword').fill('P@ssw0rd@1');
    await page.locator('input[type=submit]').click();
    await expect(page.getByRole('heading',{name: 'Automation'})).toBeVisible();
    const productList = page.locator('div.card div.card-body');
    const count = await productList.count();
    await productList.first().textContent();

    for(let i=0; i< count; i++){
        const product = productList.locator('h5 b');
        if(await product.nth(i).textContent()=== 'iphone 13 pro'){
           await productList.nth(i).getByRole('button', {name: 'Add To Cart'}).click();
           break;
        }
    }
    await page.locator('button[routerlink*=cart]').click();
    const productdetails = page.locator('ul[class*=cartWrap] div[class=cartSection]');
    expect(await productdetails.locator('h3').textContent()).toEqual('iphone 13 pro');
})

test('Verify Cart page', async({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login/');
    await page.locator('#userEmail').fill('jha.tuli12@gmail.com');
    await page.locator('#userPassword').fill('P@ssw0rd@1');
    await page.locator('input[type=submit]').click();
    await expect(page.getByRole('heading',{name: 'Automation'})).toBeVisible();
    
    await page.getByRole('button', {name:'Cart'}).first().click();
    await expect(page.getByRole('heading', {name:'No Products in Your Cart !'}).first()).toBeVisible();
    await page.getByRole('button',{name:'Continue Shopping'}).click();
    
})