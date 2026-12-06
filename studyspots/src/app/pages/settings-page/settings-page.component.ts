import { Component, inject } from '@angular/core';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings-page',
  imports: [],
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.css'
})
export class SettingsPageComponent {
  //get the settings service (does the same thing as putting it in the constructor)
  private readonly settingsService = inject(SettingsService);
  //current settings and if loading failed, both used in the html
  readonly settings = this.settingsService.settings;
  readonly loadFailed = this.settingsService.loadFailed;
  //true while a setting is saving so the checkboxes cant be clicked twice
  saving = false;
  saveFailed = false;

  async changeSetting(name: 'darkMode' | 'largeText', checkbox: HTMLInputElement) {
    const settings = this.settings();
    //stop if the settings havent loaded yet or something is already saving
    if (!settings || this.saving) {
      return;
    }

    this.saving = true;
    this.saveFailed = false;
    try {
      await this.settingsService.saveSetting(name, checkbox.checked);
    } catch {
      //saving failed so put the checkbox back to how it was
      checkbox.checked = settings[name];
      this.saveFailed = true;
    } finally {
      //finally runs either way so the checkboxes work again
      this.saving = false;
    }
  }
}
