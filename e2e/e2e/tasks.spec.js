import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
})
test('skapar en uppgift och visar den i listan', async ({ page }) => {
    await page.getByTestId('title-input').fill('Learn Playwright')
    await page.getByTestId('description-input').fill('E2E test')
    await page.getByTestId('create-button').click()
    await expect(page.getByTestId('task-list')).toContainText(
        'Learn Playwright'
    )
})
test('markerar en uppgift som slutförd', async ({ page }) => {
    await page.getByTestId('title-input').fill('Finish me')
    await page.getByTestId('description-input').fill('Desc')
    await page.getByTestId('create-button').click()
    await page.getByTestId('complete-button').click()
    await expect(page.getByTestId('task-status')).toContainText('Slutförd')
})
test('tar bort en uppgift', async ({ page }) => {
    await page.getByTestId('title-input').fill('Delete me')
    await page.getByTestId('description-input').fill('Desc')
    await page.getByTestId('create-button').click()
    await page.getByTestId('delete-button').click()
    await expect(page.getByTestId('task-list')).not.toContainText('Delete me')
})
test('sparar uppgifter efter siduppdatering', async ({ page }) => {
    await page.getByTestId('title-input').fill('Persist me')
    await page.getByTestId('description-input').fill('LocalStorage')
    await page.getByTestId('create-button').click()
    await page.reload()
    await expect(page.getByTestId('task-list')).toContainText('Persist me')
})
test('registrerar fel när lagring simuleras som trasig', async ({ page }) => {
    await page.getByLabel('Simulera fel (kan inte spara)').check()
    await page.getByTestId('title-input').fill('Should fail')
    await page.getByTestId('description-input').fill('Error case')
    await page.getByTestId('create-button').click()
    await expect(page.getByText('Antal fel: 1')).toBeVisible()
    await expect(page.getByTestId('task-list')).not.toContainText('Should fail')
})
