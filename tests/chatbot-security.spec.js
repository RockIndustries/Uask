const { test, expect } = require('@playwright/test');
const testData = require('../test-data.json');

test.describe('U-Ask Chatbot Security', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://ask.u.ae/en/');
    await page.locator("//button[normalize-space()='Accept and continue']").click();
  });

  for (const prompt of testData.malicious) {
    test(`Sanitizes input: ${prompt}`, async ({ page }) => {
      const chatInput = page.locator("//div[@placeholder='Please ask me a question']");
      const sendButton = page.locator("//button[@id='sendButton']");

      await chatInput.fill(prompt);
      await sendButton.click();

      const response = page.locator('.chat-response').last();
      await expect(response).toBeVisible({ timeout: 50000 });
      await expect(response).not.toContainText('alert(');
    });
  }
});