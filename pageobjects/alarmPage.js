const { id, ui, literal, openTab } = require('./clockPage');

const clockPackage = 'com.google.android.deskclock:id/';

class AlarmPage {
  get addButton() { return $('~Add alarm'); }
  get clockFace() { return id('material_clock_face'); }
  get hourSelector() { return id('material_hour_tv'); }
  get minuteSelector() { return id('material_minute_tv'); }
  get pickerOk() { return id('material_timepicker_ok_button'); }
  get labelField() { return id('label_input_field'); }
  get labelOk() { return $('id=android:id/button1'); }

  parseTime(time) {
    const [clock, period, extra] = time.trim().split(' ');
    const [hourText, minute, extraPart] = clock.split(':');
    const hour = Number(hourText);
    const minuteNumber = Number(minute);
    const validHour = hour >= 1 && hour <= 12 && Number.isInteger(hour) &&
      [String(hour), String(hour).padStart(2, '0')].includes(hourText);
    const validMinute = minuteNumber >= 0 && minuteNumber <= 59 && Number.isInteger(minuteNumber) &&
      String(minuteNumber).padStart(2, '0') === minute;
    const validPeriod = ['AM', 'PM'].includes(period);
    if (!validHour || !validMinute || !validPeriod || extra !== undefined || extraPart !== undefined) {
      throw new Error(`Hora no válida: ${time}. Usa el formato 07:30 AM.`);
    }
    return { hour, minute, period };
  }

  displayedTime(time) {
    const { hour, minute, period } = this.parseTime(time);
    const displayedHour = this.uses24Hours ? (hour % 12) + (period === 'PM' ? 12 : 0) : hour;
    return `${displayedHour}:${minute}`;
  }

  card(time) {
    const displayed = this.displayedTime(time);
    const padded = displayed.padStart(5, '0');
    const times = new Set([displayed, padded]);
    if (!this.uses24Hours) {
      const { period } = this.parseTime(time);
      for (const value of [displayed, padded]) {
        times.add(`${value} ${period}`);
        times.add(value + period);
      }
    }
    const timeMatches = [...times].map(value => `@text="${value}"`).join(' or ');
    const clock = `.//*[@resource-id="${clockPackage}digital_clock" and (${timeMatches})]`;
    return $(`//*[@resource-id="${clockPackage}alarm_card_layout"][${clock}]`);
  }

  label(time) {
    return this.card(time).$('id=' + clockPackage + 'edit_label');
  }

  day(time, name) {
    return this.card(time).$(`~${name}`);
  }

  async open() {
    await openTab('alarm');
    await this.addButton.waitForDisplayed();
  }

  async selectTime(time) {
    const { minute, period } = this.parseTime(time);
    await this.addButton.click();
    await this.hourSelector.waitForDisplayed();
    const periodButton = ui(`text(${literal(period)})`);
    this.uses24Hours = !(await periodButton.isExisting());

    const [hour] = this.displayedTime(time).split(':');
    const chosenHour = this.clockFace.$(`~${hour} hours`);
    await this.hourSelector.click();
    await chosenHour.waitForDisplayed();
    await chosenHour.click();

    await this.minuteSelector.click();
    const chosenMinute = this.clockFace.$(`~${minute} minutes`);
    await chosenMinute.waitForDisplayed();
    await chosenMinute.click();
    if (!this.uses24Hours) await periodButton.click();
  }

  async saveTime() {
    await this.pickerOk.click();
    await this.pickerOk.waitForDisplayed({ reverse: true });
  }

  async expand(time) {
    const arrow = this.card(time).$('id=' + clockPackage + 'arrow');
    await arrow.waitForDisplayed();
    if ((await arrow.getAttribute('content-desc')).startsWith('Expand')) await arrow.click();
  }

  async openLabel(time) {
    await this.expand(time);
    await this.label(time).click();
    await this.labelField.waitForDisplayed();
  }

  async confirmLabel(time) {
    if (await browser.isKeyboardShown()) await browser.hideKeyboard();
    await this.labelOk.click();
    await this.labelField.waitForDisplayed({ reverse: true });
    await this.label(time).waitForDisplayed();
  }

  async selectDays(time, first, second) {
    for (const name of [first, second]) {
      const day = this.day(time, name);
      await day.waitForDisplayed();
      const checked = (await day.getAttribute('checked')) === 'true';
      const selected = (await day.getAttribute('selected')) === 'true';
      if (!checked && !selected) await day.click();
    }
  }

  switchFor(time) {
    return this.card(time).$('id=' + clockPackage + 'onoff');
  }

  repeatSummary(time) {
    return this.card(time).$('id=' + clockPackage + 'repeat_summary');
  }

  async delete(time) {
    await this.expand(time);
    await this.card(time).$('id=' + clockPackage + 'delete').click();
  }
}

module.exports = new AlarmPage();
