const fs = require('node:fs');
const path = require('node:path');
const { config } = require('./wdio.shared.conf');

const apk = process.env.APPIUM_APP_PATH;
const device = process.env.APPIUM_UDID;
const port = Number(process.env.APPIUM_PORT || '4725');

if (!device) {
  throw new Error('Define APPIUM_UDID para el emulador de pruebas.');
}
if (apk && !fs.existsSync(apk)) {
  throw new Error(`No se encontró el APK indicado en APPIUM_APP_PATH: ${apk}`);
}

exports.config = {
  ...config,
  hostname: '127.0.0.1',
  port,
  path: '/',
  protocol: 'http',
  services: [['appium', {
    args: { address: '127.0.0.1', port },
    logPath: 'reports'
  }]],
  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:udid': device,
    ...(apk ? { 'appium:app': path.resolve(apk) } : {}),
    'appium:appPackage': 'com.google.android.deskclock',
    'appium:appActivity': 'com.android.deskclock.DeskClock',
    'appium:language': 'en',
    'appium:locale': 'US',
    'appium:noReset': true,
    'appium:autoGrantPermissions': true
  }]
};
