const{expect} = require('@playwright/test');
class YatraUtils{

    constructor(page){
        this.page = page;
        this.loginPopUp = this.page.locator("//div[contains(@class,'style_popup__a7PrI')]");
        this.popupClose = this.page.locator("//span[@class='style_cross__q1ZoV']/img[@alt='cross']");
        this.adpopUp = this.page.locator("//svg[@alt='currentColor']");
        this.departFrom = this.page.locator("//div[contains(@aria-label,'Depart From')]");
        this.formInput = this.page.locator('#input-with-icon-adornment');
        this.destination = this.page.locator("//div[contains(@aria-label,'Going To')]");
        this.departDateInput = this.page.locator("[aria-label='Departure Date inputbox']");
        this.nextBtn = this.page.locator("//button[@aria-label='Next Month']").last();
        this.searchBtn = this.page.locator("button:text('Search')");
        this.pickUpLbl = this.page.locator('#from-label');
        this.dropInLbl = this.page.locator('#to-label');
        this.pickUpInput = this.page.locator('#from-input');
        this.dropInInput = this.page.locator('#to-input');  //Delhi - IGI Airport-T1
        this.pickUpDateLbl = this.page.locator("//label[@for='departure-date']//following-sibling:: div");
        this.monthOfTravel = this.page.locator('#default-id');
        this.monthCount = 12;
        this.travelServices = this.page.locator("//div[@aria-label='Tab navigation']/button");
        this.monthLocator = this.page.locator("//span[@class='react-datepicker__current-month']");
        this.cityDrp = this.page.locator("//div[contains(@class,'SearchPanel_regionDetails')]");
        this.cityInput = this.page.locator('.Input_input__hHazC');
        this.cityList = this.page.locator("//button[contains(@class,'SearchItems_details')]");
        this.checkInDateDrp = this.page.locator("//p[text()='Check-in Date']//parent::div");
        this.checkOutDateDrp = this.page.locator("//p[text()='Check-out Date']//parent::div");
        this.selectRoomDrp = this.page.locator("//p[text()='Room & Guest']//parent::div");
        this.addRoomBtn = this.page.locator("//button[normalize-space()='Add Room']");
        this.applyBtn = this.page.locator("//button[normalize-space()='Apply']");
        this.calendarHeader = this.page.locator("//div[@class='CustomDatePicker_customHeader__AVbBu']");
        this.nextMonthBtn = this.page.locator("div.CustomDatePicker_customHeader__AVbBu")
                    .last()
                    .locator("button")
                    .nth(1);
        
    }

    async popUpHandle(){
       if (await this.loginPopUp.count() && await this.loginPopUp.isVisible()) {
            await this.popupClose.click();
        }
        if (await this.adpopUp.count() && await this.adpopUp.first().isVisible()) {
            await this.adpopUp.first().click();
        }
    }


    async selectTravelCat({service, from, to, week, month, day, year, checkIn, checkOut}){
        const  travelCat = await this.travelServices.locator(`span:text('${service}')`);
        await travelCat.click();

    switch(service){
            case 'Flights' :
                break;

            case 'Hotels' :
                await this.searchForHotels(from, checkIn, checkOut);
                break;

            case 'Holidays' :
                await this.searchForHoliday(from, to, month);
                break;

            case 'Bus' :
                await this.searchForBus(from, to, week, month, day, year);
                break;

            case 'Trains' :
                await this.searchForTrain(from, to, week, month, day, year);
                break;

            case 'Cabs' :
                break;

            default: throw new Error(`Unexpected Service: ${service}`);
        }
    }

    async searchForBus(from, to, week, month, day, year){
        await this.selectDepartFrom(from);
        await this.selectDestination(to);
        await this.selectDepartDate(week, month, day, year);
        await this.selectSearchBtn();
    }

    async searchForTrain(from, to, week, month, day, year){
        await this.selectDepartFrom(from);
        await this.selectDestination(to);
        await this.selectDepartDate(week, month, day, year);
        await this.selectSearchBtn();
    }

    async searchForCabs(aviation, from , to , date){
        if(aviation === 'AriportToHome'){
            await this.page.locator("label[for='Arrival']").click();
        }
        await this.selectPickUpLocation(from);
        await this.selectDropLocation(to);
    }

    async searchForHoliday(from, to, month){
        await this.selectDepartFrom(from);
        await this.selectDestination(to);
        await this.selectMonthofTravel(month);
        await this.selectSearchBtn();
    }

    async searchForHotels(city, checkIn, checkOut){
          await this.selectCity(city);
          await this.selectCheckIn(checkIn);
          await this.selectCheckOut(checkOut);
          await this.guestDetails(3,2);
          await this.addRoomBtn.click();
          expect(await this.page.getByText('Room 2')).toBeVisible();
          await this.applyBtn.click();
          await this.selectSearchBtn();
    }

    async selectCity(cityName){
        await this.cityDrp.click();
        await this.cityInput.fill(cityName);
        await this.cityList.allTextContents();
        await this.cityList.first().click();
    }

    async selectCheckIn(loginDate){
        await this.checkInDateDrp.click();
        await this.selectCheckInOutDate(loginDate);
        await this.page.mouse.click(5, 5);
    }

     async selectCheckOut(date){
        await this.checkOutDateDrp.click();
        await this.selectCheckInOutDate(date);
        await this.page.mouse.click(5, 5);
    }

    async selectCheckInOutDate(dateText){
        const normalizedDate = dateText.replace(/(\d+)(st|nd|rd|th)/, "$1");
        const date = new Date(normalizedDate);
        if(isNaN(date.getTime())){ throw new Error(`Invalid date after normalization: ${dateText}`);  }
        const day = await this.addOrdinalSuffix(date.getDate());
        const monthName = date.toLocaleString("en-US", { month: "long" });
        const year = date.getFullYear();
        const monthYear = `${monthName} ${year}`
        for (let i = 0; i < this.monthCount; i++) {
            const months = await this.calendarHeader.allTextContents();
            if (months.some(m => m.trim() === monthYear)) { break; }
            await this.nextMonthBtn.click();
            await this.page.waitForTimeout(100);
        }
        const checkInOutDate = this.page.locator(
            `//div[contains(@aria-label, '${monthName} ${day}, ${year}')]`
        );
        await checkInOutDate.click();
    }

    async selectDepartFrom(station){
         await this.departFrom.click();
         await this.formInput.fill(station);
         await this.page.locator(`//li//div[contains(text(),"${station}")]`).first().click();
    }

    async selectDestination(station){
        await this.destination.click();
        await this.formInput.fill(station);
        await this.page.locator(`//li//div[contains(text(),"${station}")]`).first().click();
    }
    async selectPickUpLocation(depart){
        await this.pickUpLbl.click();
        await this.pickUpInput.fill(depart);
        await this.page.locator(`//li[contains(text(),"${depart}")]`).waitFor({state: 'visible'});
        await this.page.locator(`//li[contains(text(),"${depart}")]`).click();
    }

    async selectDropLocation(destination){
        await this.dropInLbl.click();
        await this.dropInInput.fill(to);
        await this.page.locator(`//li[contains(text(),"${destination}")]`).waitFor({state: 'visible'});
        await this.page.locator(`//li[contains(text(),"${destination}")]`).click();
    }


    async selectDepartDate(week, month, day, year){
        await this.departDateInput.click();
        await this.selectDate(week, month, day, year);
        
    }

    async selectMonthofTravel(month){
        await this.monthOfTravel.click();
       // await this.page.locator(`li[data-value="${month}"]`).waitFor({state: 'visible'});
        await this.page.locator(`li[data-value='${month}']`).click();
    }

    async pickUpDate(){
        this.pickUpDateLbl.click();
        

    }
    async switchToNextMnth(value) {
        for (let i = 0; i < this.monthCount; i++) {
            const months = await this.monthLocator.allTextContents();
            if (months.some(m => m.trim() === value)) return;
            await this.nextBtn.click();
            await this.page.waitForTimeout(300);
        }
    throw new Error(`Month ${value} not found in date picker`);
   }

   async selectDate(week, month, day, year){
     const monthYear = `${month} ${year}`;
     await this.switchToNextMnth(monthYear);
         const date = this.page.locator(
            `//div[@aria-label='Choose ${week}, ${month} ${day}, ${year}']`
        );
        await date.click();
   }

   async guestDetails(adult, child){
        await this.selectRoomDrp.click();
        // Adult section
            const adultSection = this.page.locator("//p[text()='Adults']//following-sibling::div");

            await adultSection
                .getByRole('button', { name: adult.toString() })
                .click();

            // Stop if no children
            if (child === 0) return;

            // Children section
            const childrenSection = this.page.locator("//p[text()='Children']//parent::div//following-sibling::div");
            await childrenSection
                .getByRole('button', { name: child.toString() })
                .click();
                
        // Select child ages (example: loop)
        for (let i = 1; i <= child; i++) {
            expect(await this.page
               .getByRole('heading',{name: `Child ${i} (Age)`})).toBeVisible();
            await this.page
               .getByRole('heading',{name: `Child ${i} (Age)`})
               .locator("//following-sibling::div")
               .getByRole('button',{name: i})
               .click();
        }
   }

  async addOrdinalSuffix(day) {
        if (day >= 11 && day <= 13) return `${day}th`;

        switch (day % 10) {
            case 1: return `${day}st`;
            case 2: return `${day}nd`;
            case 3: return `${day}rd`;
            default: return `${day}th`;
        }
}

    async selectSearchBtn(){
        await expect(this.searchBtn).toBeEnabled();
        await this.searchBtn.click();
    }

}
module.exports={YatraUtils};