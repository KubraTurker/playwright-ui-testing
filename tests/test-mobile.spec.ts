import { expect, test } from "@playwright/test";



test('Input fields', async ({ page }) => {

    await page.goto('/')
    await page.locator('.sidebar-toggle').click()
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    await page.locator('.sidebar-toggle').click()
    const usingTheGridEmailInput = page.locator('nb-card', { hasText: "Using The Grid" }).getByRole('textbox', { name: "Email" })
    await usingTheGridEmailInput.fill('test@test.com')
  

})