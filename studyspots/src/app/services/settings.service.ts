import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

interface Settings {
  darkMode: boolean;
  largeText: boolean;
}

const SETTINGS_KEY = 'settings';
//both are off until the user turns them on
const DEFAULT_SETTINGS: Settings = { darkMode: false, largeText: false };

//one settings service shared by the whole site
@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  //signal that holds the current settings, null until they load
  private readonly currentSettings = signal<Settings | null>(null);
  //true if preferences couldnt load the settings
  private readonly failedToLoad = signal(false);

  //read only versions so pages can see the settings but not change them directly
  readonly settings = this.currentSettings.asReadonly();
  readonly loadFailed = this.failedToLoad.asReadonly();

  //load the saved settings as soon as the service starts
  constructor() {
    void this.loadSettings();
  }

  private async loadSettings() {
    try {
      //await waits for preferences to finish before going to the next line
      const { value } = await Preferences.get({ key: SETTINGS_KEY });
      this.currentSettings.set(this.parseSettings(value));
    } catch {
      //this makes the settings page show an error message
      this.failedToLoad.set(true);
    }
  }

  //turn the saved json string back into settings
  private parseSettings(value: string | null): Settings {
    try {
      //nothing is saved the first time so it uses null
      const saved = value ? JSON.parse(value) : null;
      //only true if it was saved as true, anything else counts as false
      return {
        darkMode: saved?.darkMode === true,
        largeText: saved?.largeText === true
      };
    } catch {
      //if the saved string is broken just use the defaults
      return DEFAULT_SETTINGS;
    }
  }

  //save one setting (darkMode or largeText) when its checkbox changes
  async saveSetting(name: keyof Settings, enabled: boolean) {
    //copy the current settings and only change the one that was clicked
    const settings = { ...this.currentSettings() ?? DEFAULT_SETTINGS, [name]: enabled };
    //save both settings together as one json string
    await Preferences.set({ key: SETTINGS_KEY, value: JSON.stringify(settings) });
    //update the signal so the site changes right away
    this.currentSettings.set(settings);
  }
}
