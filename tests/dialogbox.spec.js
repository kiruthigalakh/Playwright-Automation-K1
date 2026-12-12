import { test, expect } from '@playwright/test';

test('Dialog Alerts', async ({page}) => { 
await page.goto('https://www.selenium.dev/selenium/web/alerts.html#'); 
const result = page.locator('#empty-alert'); 
})