import { NotificationFormComponent } from './notification-form.component';

describe('Notification preferences', () => {
  it('starts with temperature and heartbeat alerts enabled', () => {
    const preferences = new NotificationFormComponent();
    expect(preferences.form.value).toEqual({ temperature: true, heartbeat: true, firmware: false });
  });

  it('confirms save after a setting is changed', () => {
    const preferences = new NotificationFormComponent();
    preferences.form.get('firmware')?.setValue(true);
    preferences.save();
    expect(preferences.form.value.firmware).toBeTrue();
    expect(preferences.saved).toBeTrue();
  });
});
