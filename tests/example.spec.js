import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test('skapa uppgift', async ({ page }) => {
  await page.getByTestId('title-input').fill('Lär Playwright')
  await page.getByTestId('description-input').fill('Skriv E2E-tester')
  await page.getByTestId('create-task').click()

  await expect(page.getByTestId('task-list')).toContainText('Lär Playwright')
})

test('slutför uppgift', async ({ page }) => {
  await page.getByTestId('title-input').fill('Klarmarkera mig')
  await page.getByTestId('description-input').fill('Ska bli Slutförd')
  await page.getByTestId('create-task').click()

  await page.getByTestId('complete-task').click()

  await expect(page.getByTestId('task-status')).toHaveText('Slutförd')
})

test('ta bort uppgift', async ({ page }) => {
  await page.getByTestId('title-input').fill('Ta bort mig')
  await page.getByTestId('description-input').fill('Ska försvinna')
  await page.getByTestId('create-task').click()

  await page.getByTestId('delete-task').click()

  await expect(page.getByTestId('task-list')).not.toContainText('Ta bort mig')
})