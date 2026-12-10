const { config } = require('./wdio.shared.conf');
const username = process.env.BROWSERSTACK_USERNAME || process.env.BROWSERSTACK_USER;
const accessKey = process.env.BROWSERSTACK_ACCESS_KEY || process.env.BROWSERSTACK_KEY;
const uploadedApp = process.env.BROWSERSTACK_APP_ID;

if (!username || !accessKey || !uploadedApp?.startsWith('bs://')) {
  throw new Error('Configura las credenciales de BrowserStack y BROWSERSTACK_APP_ID antes de ejecutar.');
}

exports.config = {
  ...config,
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
      deviceName: 'Google Pixel 9',
      osVersion: '17.0',
      projectName: 'QA II - finalQAPrueba',
      buildName: `Clock finalQA #${process.env.BUILD_NUMBER || 'local'}`,
      sessionName: 'Incisos de Google Clock',
      local: false,
      debug: true,
      video: true
    }
  }],
  services: [['browserstack', { browserstackLocal: false, testObservability: false }]],
};
