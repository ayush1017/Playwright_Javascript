// Write a Test Script to open a browser and go to physics wallah url in playwright.

import {test,expect, chromium} from '@playwright/test'

test('Test 1', async({page})=>{
      await page.goto('https://www.pw.live/');
  await page.getByRole('button', { name: 'Login/Register' }).click();
  await page.getByRole('textbox', { name: 'E.g' }).click();
  await page.getByRole('textbox', { name: 'E.g' }).fill('8080255609');
  await page.getByRole('button', { name: 'Get OTP' }).click();
})