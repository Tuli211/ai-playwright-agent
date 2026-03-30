
import { chromium } from "@playwright/test";

let browser, page;

async function initBrowser() {
  if (!browser) {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();
  }
}

module.exports = {
  open_page: async ({ url }) => {
    await initBrowser();
    await page.goto(url);
    return { message: "Page opened" };
  },

  click: async ({ selector }) => {
    await page.click(selector);
    return { message: "Clicked element" };
  },

  type: async ({ selector, text }) => {
    await page.fill(selector, text);
    return { message: "Text entered" };
  }
};