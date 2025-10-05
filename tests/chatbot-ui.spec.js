const { test, expect } = require('@playwright/test');

test.describe('U-Ask Chatbot UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://ask.u.ae/en/');
    await page.locator("//button[normalize-space()='Accept and continue']").click();
  });

  test('Chat widget loads correctly', async ({ page }) => {
    const chatInput = page.locator("//div[@placeholder='Please ask me a question']");
    await expect(chatInput).toBeVisible();
  });

  test('User can send message and input clears', async ({ page }) => {
    const chatInput = page.locator("//div[@placeholder='Please ask me a question']");
    const sendButton = page.locator("//button[@id='sendButton']");

    await chatInput.fill('Hello');
    await sendButton.click();

    await expect(chatInput).toHaveText('');
    const messages = page.locator('.chat-message');
    await expect(messages.last()).toContainText('Hello');
  });

  test('Multilingual support works (LTR & RTL)', async ({ page }) => {
    await page.locator('button:has-text("العربية")').click();
    const chatInput = page.locator("//div[@placeholder='Please ask me a question']");
    await expect(chatInput).toHaveAttribute('dir', 'rtl');

    await page.locator('button:has-text("English")').click();
    await expect(chatInput).toHaveAttribute('dir', 'ltr');
  });
});