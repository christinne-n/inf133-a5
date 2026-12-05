import { Component, inject } from '@angular/core';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings-page',
  imports: [],
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.css'
})
export class SettingsPageComponent {
  private readonly settingsService = inject(SettingsService);
  readonly settings = this.settingsService.settings;
  readonly loadFailed = this.settingsService.loadFailed;
  saving = false;
  saveFailed = false;

  async changeSetting(name: 'darkMode' | 'largeText', checkbox: HTMLInputElement) {
    const settings = this.settings();
    if (!settings || this.saving) {
      return;
    }

    this.saving = true;
    this.saveFailed = false;
    try {
      await this.settingsService.saveSetting(name, checkbox.checked);
    } catch {
      checkbox.checked = settings[name];
      this.saveFailed = true;
    } finally {
      this.saving = false;
    }
  }
}
