import{test,expect} from '@playwright/test'
import { YatraUtils} from './Utils/YatraUtils'
const city = 'Pune', checkInDate = 'Tuesday, March 11th, 2026';
const checkOutDate = 'Thursday, March 19th, 2026';

test('Test Search of Hotels in Yatra ', async({page})=>{
    await page.goto('https://www.yatra.com/');
  const yatraUtils = new YatraUtils(page);
   await yatraUtils.popUpHandle();
   await yatraUtils.selectTravelCat({service:'Hotels', from: city,
    checkIn: checkInDate,
    checkOut: checkOutDate});

})