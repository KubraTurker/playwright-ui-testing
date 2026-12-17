import { expect, test } from "@playwright/test"
import { PageManager } from "../page-objects/page-manager"
import { faker } from '@faker-js/faker'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')

})

test('Naviagate to form layout page', async ({ page }) => {

    const pom = new PageManager(page)
    await pom.navigateTo.formLayoutPage()
    await pom.navigateTo.datePickerPage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.smartTablePage()

})

test('Parametrized page object methods', async ({ page }) => {

    const pom = new PageManager(page)
    const randomFullName = faker.person.fullName()
    const randomEmail = faker.internet.email({provider: 'test.com'})

    await pom.navigateTo.formLayoutPage()
    await pom.formLayoutsPage.submitUsingTheGridForm('kubra@test.com', 'Welcome', 'Option 2')
    await pom.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, true)
    // await pom.navigateTo.datePickerPage()
    // await pom.datepickerPage.selectCommonDatepickerDateFromToday(5)
    // await pom.datepickerPage.selectDatePickerRangeFromToday(7, 20)
    // await pom.navigateTo.smartTablePage()

})

