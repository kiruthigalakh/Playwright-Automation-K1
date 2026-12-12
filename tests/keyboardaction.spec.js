import { test, expect } from '@playwright/test';

test('type and keyboard keys', async ({page}) => { 
await page.goto('https://the-internet.herokuapp.com/key_presses'); 
const input = page.locator('#target'); 
const result = page.locator('#result'); await input.click(); 
await page.keyboard.type('Playwright'); 
await expect(input).toHaveValue('Playwright'); 
await expect(result).toHaveText(/You entered:\s*t/i); await page.keyboard.press('ControlOrMeta+A');
 await expect(result).toHaveText(/You entered:\s*t/i);
 })
