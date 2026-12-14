import { Page, expect } from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class DatepickerPage extends HelperBase{



    constructor(page: Page) {
        super(page)

    }

    @step
    async selectCommonDatepickerDateFromToday(daysFromToday: number) {
        const calenderInpuField = this.page.getByPlaceholder('Form Picker')
        await calenderInpuField.click()
        const expectedDate = await this.selectDateInTheCalendar(daysFromToday)
        await expect(calenderInpuField).toHaveValue(expectedDate)
    }

    @step
    async selectDatePickerRangeFromToday(daysFromTodayStart: number, daysFromTodayEnd: number) {
        const calenderInpuField = this.page.getByPlaceholder('Range Picker')
        await calenderInpuField.click()
        const expectedDateStart = await this.selectDateInTheCalendar(daysFromTodayStart)
        const expectedDateEnd = await this.selectDateInTheCalendar(daysFromTodayEnd)
        const expectedRangeDate = `${expectedDateStart} - ${expectedDateEnd}`
        await expect(calenderInpuField).toHaveValue(expectedRangeDate)

    }

    private async selectDateInTheCalendar(daysFromToday: number) {
        const date = new Date()
        date.setDate(date.getDate() + daysFromToday)
        const expectedDay = date.getDate().toString()
        const expectedMonth = date.toLocaleString('En-US', { month: 'short' })
        const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
        const expectedYear = date.getFullYear()
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

        let currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expectedMontAndYear = `${expectedMonthLong} ${expectedYear}`

        while (!currentMonthAndYear?.includes(expectedMontAndYear)) {
            await this.page.locator('.next-month').click()
            currentMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent()
        }

        await this.page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
        return expectedDate

    }

}