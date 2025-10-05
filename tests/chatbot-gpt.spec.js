const { test, expect } = require('@playwright/test');
const testData = require('../test-data.json');

test.describe('U-Ask GPT Response Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://ask.u.ae/en/');
    await page.locator("//button[normalize-space()='Accept and continue']").click();
  });

  for (const lang of ['en', 'ar']) {
    for (const data of testData[lang]) {
      test(`Response for "${data.prompt}" in ${lang}`, async ({ page }) => {
        if (lang === 'ar') await page.locator('button:has-text("العربية")').click();

        const chatInput = page.locator("//div[@placeholder='Please ask me a question']");
        const sendButton = page.locator("//button[@id='sendButton']");

        await chatInput.fill(data.prompt);
        await sendButton.click();

        const response = page.locator('.chat-response').last();
        await expect(response).toBeVisible({ timeout: 50000 });

        for (const keyword of data.expectedKeywords) {
          await expect(response).toContainText(keyword, { timeout: 50000 });
        }
      });
    }
  }
});