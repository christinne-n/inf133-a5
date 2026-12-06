import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//header component so it can be used in app.component.html
import { HeaderComponent } from './components/header/header.component';
//settings service so dark mode and large text work on every page
import { SettingsService } from './services/settings.service';

@Component({
  selector: 'app-root',
  //components used in the html have to be listed here
  imports: [RouterOutlet, HeaderComponent],
  //adds the dark-mode and large-text classes to the whole app when theyre turned on
  host: {
    '[class.dark-mode]': 'settings()?.darkMode',
    '[class.large-text]': 'settings()?.largeText'
  },
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'studyspots';
  readonly settings = inject(SettingsService).settings;
}
