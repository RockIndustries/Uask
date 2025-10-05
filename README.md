# U-Ask QA Automation

## Install Dependencies
npm install
npx playwright install

## Run Tests
npx playwright test       # headless
npx playwright test --headed  # see browser

## Configure Language
Language is set via `test-data.json` prompts (en/ar)

## Test Data
- English prompts under `en`
- Arabic prompts under `ar`
- Malicious inputs under `malicious`