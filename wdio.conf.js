const fs = require('node:fs');
const path = require('node:path');

const appId = 'com.google.android.deskclock';
const username = process.env.BROWSERSTACK_USERNAME || process.env.BROWSERSTACK_USER;
const accessKey = process.env.BROWSERSTACK_ACCESS_KEY || process.env.BROWSERSTACK_KEY;
const uploadedApp = process.env.BROWSERSTACK_APP_ID;

if (!username || !accessKey || !uploadedApp?.startsWith('bs://')) {
  throw new Error('Configura las credenciales de BrowserStack y BROWSERSTACK_APP_ID antes de ejecutar.');
}

exports.config = {
  runner: 'local',
  specs: [['./features/*.feature']],
  maxInstances: 1,
  user: username,
  key: accessKey,
  hostname: 'hub.browserstack.com',
  port: 443,
  path: '/wd/hub',
  protocol: 'https',
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': uploadedApp,
    'appium:language': 'en',
    'appium:locale': 'US',
    'bstack:options': {
      deviceName: 'Google Pixel 8',
      osVersion: '14.0',
      projectName: 'QA II - finalQAPrueba',
      buildName: `Clock finalQA #${process.env.BUILD_NUMBER || 'local'}`,
      sessionName: 'Incisos de Google Clock',
      local: false,
      debug: true,
      video: true
    }
  }],
  services: [['browserstack', { browserstackLocal: false, testObservability: false }]],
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
