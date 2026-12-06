const { id, ui, literal, openTab } = require('./clockPage');

class AlarmPage {
  get addButton() { return $('~Add alarm'); }
  get clockFace() { return id('material_clock_face'); }
  get hourSelector() { return id('material_hour_tv'); }
  get minuteSelector() { return id('material_minute_tv'); }
  get pickerOk() { return id('material_timepicker_ok_button'); }
  get labelField() { return $('//android.widget.EditText'); }
  get labelOk() { return $('android=new UiSelector().resourceId("android:id/button1")'); }

  timeView(time) {
    const [clockTime] = time.split(' ');
    return ui(`resourceId("com.google.android.deskclock:id/digital_clock").textContains(${literal(clockTime.replace(/^0/, ''))})`);
  }

  expandedControl(time) {
    const [clockTime] = time.split(' ');
    return ui(`resourceId("com.google.android.deskclock:id/arrow").descriptionContains(${literal(clockTime.replace(/^0/, ''))})`);
  }

  label(value) {
    return ui(`text(${literal(value)})`);
  }

  day(name) {
    return ui(`description(${literal(name)})`);
  }

  async open() {
    await openTab('alarm');
    await this.addButton.waitForDisplayed();
  }

  async selectTime(time) {
    const match = /^(0?[1-9]|1[0-2]):([0-5]\d) (AM|PM)$/.exec(time);
    if (!match) throw new Error(`Hora no válida: ${time}`);
    const [, hour, minute, period] = match;
    await this.addButton.click();
    await this.hourSelector.waitForDisplayed();
    await this.hourSelector.click();
    const hourButton = this.clockFace.$(`android=new UiSelector().text(${literal(String(Number(hour)))})`);
    await hourButton.waitForDisplayed();
    await hourButton.click();
    await this.minuteSelector.click();
    const minuteButton = this.clockFace.$(`android=new UiSelector().text(${literal(minute)})`);
    await minuteButton.waitForDisplayed();
    await minuteButton.click();
    const meridiem = ui(`text(${literal(period)})`);
    await meridiem.click();
  }

  async saveTime() {
    await this.pickerOk.click();
    await this.pickerOk.waitForDisplayed({ reverse: true });
  }

  async expand(time) {
    const arrow = this.expandedControl(time);
    await arrow.waitForDisplayed();
    if ((await arrow.getAttribute('content-desc')).startsWith('Expand')) await arrow.click();
  }

  async openLabel(time) {
    await this.expand(time);
    const labelControl = $('//*[@resource-id="com.google.android.deskclock:id/edit_label" or @resource-id="com.google.android.deskclock:id/label" or @text="Label" or @content-desc="Label"]');
    await labelControl.waitForDisplayed();
    await labelControl.click();
    await this.labelField.waitForDisplayed();
  }

  async confirmLabel(value) {
    await this.labelOk.click();
    await this.label(value).waitForDisplayed();
  }

  async selectDays(first, second) {
    for (const name of [first, second]) {
      const day = this.day(name);
      await day.waitForDisplayed();
      if (!(await this.isDaySelected(day))) await day.click();
    }
  }

  async isDaySelected(day) {
    return (await day.getAttribute('checked')) === 'true' ||
      (await day.getAttribute('selected')) === 'true';
  }

  async switchFor(time) {
    const clock = this.timeView(time);
    return clock.$('xpath=./ancestor::*[.//*[@class="android.widget.Switch"]][1]//*[@class="android.widget.Switch"]');
  }

  async delete(time) {
    await this.expand(time);
    await id('delete').click();
  }
}

module.exports = new AlarmPage();
