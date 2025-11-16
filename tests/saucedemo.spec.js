import { test, expect } from '@playwright/test';

test('user logs in, adds one product, verifies cart and logs out', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');                                   //SuaceDemo login page
  await page.waitForTimeout(1000);  

  await page.getByPlaceholder('Username').fill('standard_user');                   //Enter valid username
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('Password').fill('secret_sauce');                    // Enter correct password
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Login' }).click();                        // Logging in
  await page.waitForTimeout(1500);

  const productName = 'Sauce Labs Backpack';                                         // Adding one product to the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();         
  await page.waitForTimeout(1500);

  await page.locator('[data-test="shopping-cart-link"]').click();                    // go to the cart page
  await page.waitForTimeout(1500);

  const cartItemName = page.locator('.inventory_item_name');                         // product name verification
  await expect(cartItemName).toHaveText(productName);
  await page.waitForTimeout(1500);

  await page.locator('#react-burger-menu-btn').click();                              //Logout 
  await page.waitForTimeout(1000);

  await page.locator('#logout_sidebar_link').click();
  await page.waitForTimeout(1500);

  await expect(page).toHaveURL('https://www.saucedemo.com/');                        
});
