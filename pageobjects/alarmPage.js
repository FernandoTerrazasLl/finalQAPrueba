const { id, ui, literal, openTab } = require('./clockPage');

class AlarmPage {
  get addButton() { return $('~Add alarm'); }
  get clockFace() { return id('material_clock_face'); }
  get hourSelector() { return id('material_hour_tv'); }
  get minuteSelector() { return id('material_minute_tv'); }
  get pickerOk() { return id('material_timepicker_ok_button'); }
  get labelField() { return id('label_input_field'); }
  get labelOk() { return $('android=new UiSelector().resourceId("android:id/button1")'); }

  displayedTime(time) {
    const [hours, minutes, period] = time.split(/[: ]/);
    const hour = this.uses24Hours ? (Number(hours) % 12) + (period === 'PM' ? 12 : 0) : Number(hours);
    return `${hour}:${minutes}`;
  }

  timeView(time) {
    const clockTime = this.displayedTime(time);
    return ui(`resourceId("com.google.android.deskclock:id/digital_clock").textMatches(${literal(`^0?${clockTime}(?:[ ]*[AP]M)?$`)})`);
  }

  expandedControl(time) {
    return ui(`resourceId("com.google.android.deskclock:id/arrow").descriptionContains(${literal(this.displayedTime(time))})`);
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
    const [, , minute, period] = match;
    await this.addButton.click();
    await this.hourSelector.waitForDisplayed();
    const periodButton = ui(`text(${literal(period)})`);
    this.uses24Hours = !(await periodButton.isExisting());
    const hour = this.displayedTime(time).split(':')[0];
    await this.hourSelector.click();
    const hourButton = this.clockFace.$(`android=new UiSelector().textMatches(${literal(`^0?${hour}$`)})`);
    await hourButton.waitForDisplayed();
    await hourButton.click();
    await this.minuteSelector.click();
    const minuteButton = this.clockFace.$(`android=new UiSelector().text(${literal(minute)})`);
    await minuteButton.waitForDisplayed();
    await minuteButton.click();
    if (!this.uses24Hours) await periodButton.click();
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
    if (await browser.isKeyboardShown()) await browser.hideKeyboard();
    await this.labelOk.waitForDisplayed();
    await this.labelOk.click();
    await this.labelField.waitForDisplayed({ reverse: true });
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

  switchFor(time) {
    return ui(`resourceId("com.google.android.deskclock:id/onoff").descriptionMatches(${literal(`^0?${this.displayedTime(time)}(?:[ ]*[AP]M)? alarm$`)})`);
  }

  get repeatSummary() {
    return id('repeat_summary');
  }

  async delete(time) {
    await this.expand(time);
    await id('delete').click();
  }
}

module.exports = new AlarmPage();
