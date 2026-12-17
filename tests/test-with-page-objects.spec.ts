import { test } from '../fixture'
import { faker } from '@faker-js/faker'


test('Naviagate to form layout page', async ({ pom }) => {

    await pom.navigateTo.formLayoutPage()
    await pom.navigateTo.datePickerPage()
    await pom.navigateTo.toasterPage()
    await pom.navigateTo.smartTablePage()

})

test('Parametrized page object methods', async ({ pom }) => {

    const randomFullName = faker.person.fullName()
    const randomEmail = faker.internet.email({ provider: 'test.com' })

    await pom.navigateTo.formLayoutPage()
    await pom.formLayoutsPage.submitUsingTheGridForm('kubra@test.com', 'Welcome', 'Option 2')
    await pom.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, true)
    await pom.navigateTo.datePickerPage()
    await pom.datepickerPage.selectCommonDatepickerDateFromToday(5)
    await pom.datepickerPage.selectDatePickerRangeFromToday(7, 20)
    await pom.navigateTo.smartTablePage()

})

