import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

interface Settings {
  darkMode: boolean;
  largeText: boolean;
}

const SETTINGS_KEY = 'settings';
const DEFAULT_SETTINGS: Settings = { darkMode: false, largeText: false };

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private readonly currentSettings = signal<Settings | null>(null);
  private readonly failedToLoad = signal(false);

  readonly settings = this.currentSettings.asReadonly();
  readonly loadFailed = this.failedToLoad.asReadonly();

  constructor() {
    void this.loadSettings();
  }

  private async loadSettings() {
    try {
      const { value } = await Preferences.get({ key: SETTINGS_KEY });
      this.currentSettings.set(this.parseSettings(value));
    } catch {
      this.failedToLoad.set(true);
    }
  }

  private parseSettings(value: string | null): Settings {
    try {
      const saved = value ? JSON.parse(value) : null;
      return {
        darkMode: saved?.darkMode === true,
        largeText: saved?.largeText === true
      };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  async saveSetting(name: keyof Settings, enabled: boolean) {
    const settings = { ...this.currentSettings() ?? DEFAULT_SETTINGS, [name]: enabled };
    await Preferences.set({ key: SETTINGS_KEY, value: JSON.stringify(settings) });
    this.currentSettings.set(settings);
  }
}
