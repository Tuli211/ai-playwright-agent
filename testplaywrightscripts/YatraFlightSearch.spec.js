import {test, expect} from '@playwright/test';
import { text } from 'stream/consumers';
const departureStation = 'Srinagar', destination = 'New Delhi';
const departMnth ='February' , departDay= '6th', departWeek='Friday',  departYear ='2026';
const returnMnth='March', returnDay= '15th', returnWeek='Sunday', returnYear = departYear;
const departMnthYear = departMnth.concat(" ", departYear);
const returnMnthYear = returnMnth.concat(" ", returnYear);
const noOfAdult = 2 , noOfChild = 2, noOfInfant = 1;

test('Test Flight Search For Booking in Yatra App', async({page})=>{
   await  page.goto('https://www.yatra.com/');
  // Close popup if it appears
  const popupClose = page.locator("//span[@class='style_cross__q1ZoV']/img[@alt='cross']");
  if (await popupClose.isVisible()) {
    await popupClose.click();
  }
  const adpopUp = page.locator("//svg[@alt='currentColor']");
  if(await adpopUp.isVisible()){await page.click("currentColor");}

  await expect(page.locator("//img[@aria-label='Yatra Logo']")).toBeVisible();

  await expect(page.locator("[aria-label='One Way']")).toHaveAttribute('aria-checked','true');
  await page.locator("[aria-label='Round Trip']").check();

  await page.locator("[aria-label='Departure From New Delhi inputbox']").click();
  const departureFrom = page.locator('#input-with-icon-adornment');
  await departureFrom.fill(departureStation);
  await page.locator(`//div[contains(@class,'newclick')]//span[text()='${departureStation}']`).click();
  
  await page.locator("[aria-label='Going To Mumbai inputbox']").click();
  const goingTo = page.locator('#input-with-icon-adornment');
  await goingTo.fill(destination);
  await page.locator(`//div[contains(@class,'newclick')]//span[text()='${destination}']`).click();
  await page.locator("[aria-label='Departure Date inputbox']").click();

let monthLocator = page.locator("//span[@class='react-datepicker__current-month']");
const nextBtn = page.locator("//button[@aria-label='Next Month']").last();

const monthCount = 12;

for (let i = 0; i < monthCount; i++) {
  const months = await monthLocator.allTextContents();

  // Click Next ONLY if required month is NOT present
  if (!months.some(m => m.trim() === departMnthYear)) {
    await nextBtn.click();
  } else {
     break;
  }
}
  const departDate = page.locator(`//div[@aria-label='Choose ${departWeek}, ${departMnth} ${departDay}, ${departYear}']/span`);
  await departDate.waitFor({ state: 'visible' });
  await departDate.click();
  const returnInput = page.locator("[aria-label='Return Date inputbox']");
  await returnInput.waitFor({ state: 'visible' });
  await returnInput.click();

for (let i = 0; i < monthCount; i++) {
  const months = await monthLocator.allTextContents();

  // Click Next ONLY if required month is NOT present
  if (!months.some(m => m.trim() === returnMnthYear)) {
    await nextBtn.click();
    await page.waitForTimeout(200);
  } else {
    break;
  }
}
const returnDate = page.locator(`//div[@aria-label='Choose ${returnWeek}, ${returnMnth} ${returnDay}, ${returnYear}']`);
await returnDate.waitFor({ state: 'visible' });
await returnDate.click();

await page.locator("[aria-label='Travellers class inputbox']").click();
await page.locator(`//p[@aria-label='Adult']/following-sibling::div//li[@aria-label='Select age ${noOfAdult}']`).click();
await page.locator(`//p[@aria-label='Child']/following-sibling::div//li[@aria-label='Select age ${noOfChild}']`).click();
await page.locator(`//p[@aria-label='Infant']/following-sibling::div//li[@aria-label='Select age ${noOfInfant}']`).click();
await expect( page.locator("//p[text()='Choose Travel Class']")).toBeVisible();
await page.locator("//label[@aria-label='Business']").click();
await page.getByRole("button",{name:'Done'}).click();

await page.getAttribute('aria-label','Student Extra Baggage, 2 of 4').check();
await page.getByRole("button",{name:'Search'}).click();

await page.screenshot({ path: 'Yatrabooking.png', fullPage: true });

  })