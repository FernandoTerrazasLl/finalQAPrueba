const fs = require('node:fs');
const path = require('node:path');
const appId = 'com.google.android.deskclock';

exports.config = {
  runner: 'local',
  specs: [['./features/*.feature']],
  maxInstances: 1,
  logLevel: 'warn',
  waitforTimeout: 8000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 0,
  framework: 'cucumber',
  cucumberOpts: {
    require: ['./features/step-definitions/*.js'],
    timeout: 60000,
    strict: true
  },
  reporters: [
    'spec',
    ['junit', { outputDir: 'reports/junit' }],
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false,
      useCucumberStepReporter: true
    }]
  ],
  async before() {
    await browser.updateSettings({ waitForIdleTimeout: 100, waitForSelectorTimeout: 1000 });
    fs.mkdirSync('reports', { recursive: true });
    fs.writeFileSync('reports/session.json', JSON.stringify({ sessionId: browser.sessionId }, null, 2));
  },
  async beforeScenario() {
    await browser.terminateApp(appId).catch(() => {});
    await browser.execute('mobile: clearApp', { appId });
    await browser.activateApp(appId);
    await browser.setOrientation('PORTRAIT');
  },
  async afterScenario(world, result) {
    if (!result.passed) {
      const key = world.pickle.tags[0].name.slice(1);
      await browser.saveScreenshot(path.join('reports', `${key}-fallo.png`)).catch(() => {});
      const page = await browser.getPageSource().catch(() => '');
      if (page) fs.writeFileSync(path.join('reports', `${key}-fallo.xml`), page);
    }
  }
};
