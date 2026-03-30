import{expect, test} from '@playwright/test'
import { YatraUtils } from './Utils/YatraUtils'
const departureStation = 'patna', destination = 'chandigarh';
const departMnth ='January' , departDay= '4th', departWeek='Sunday',  departYear ='2026';

test('Test Train Search in Yatra App', async({page})=>{
    await page.goto('https://www.yatra.com/');
    const yatraUtils = new YatraUtils(page);
    await yatraUtils.popUpHandle();
    await yatraUtils.selectTravelCat('Trains',departureStation.toUpperCase(),destination.toUpperCase(),departWeek,departMnth, departDay, departYear);
    //await page.waitForEvent();
    await expect(page).toHaveURL('train/b2c/search');
    const currentUrl = page.url();
    console.log(currentUrl);
})