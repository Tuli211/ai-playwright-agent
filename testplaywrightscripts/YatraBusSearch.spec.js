import{test, expect} from '@playwright/test'
import {YatraUtils} from './Utils/YatraUtils'
const departureStation = 'Kolkata', destination = 'Jaipur';
const departMnth ='February' , departDay= '6th', departWeek='Friday',  departYear ='2026';
const travelMonth = 'Feb 2026';

test(`Test Search for Bus Service in Yatra App`,async({page})=>{
    await  page.goto('https://www.yatra.com/');
    const yatraUtils = new YatraUtils(page);
    await yatraUtils.popUpHandle();
    await yatraUtils.selectTravelCat({service:'Bus', 
        from: departureStation, 
        to: destination ,
        week: departWeek,
        month: travelMonth,
        day:departDay,
        year: departYear});
  //  await yatraUtils.searchForBus(departureStation,destination, departWeek, departMnth, departDay, departYear)
})

test(`Test Search for Holiday Service in Yatra App`, async({page})=>{
    await  page.goto('https://www.yatra.com/');
    const yatraUtils = new YatraUtils(page);
    await yatraUtils.popUpHandle();
    await yatraUtils.selectTravelCat({service:'Holidays', 
        from: departureStation, 
        to: destination ,
        month: travelMonth});
})