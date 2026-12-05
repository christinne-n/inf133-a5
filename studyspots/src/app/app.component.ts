import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//header component so it can be used in app.component.html
import { HeaderComponent } from './components/header/header.component';
import { SettingsService } from './services/settings.service';

@Component({
  selector: 'app-root',
  //components used in the html have to be listed here
  imports: [RouterOutlet, HeaderComponent],
  host: {
    '[class.dark-mode]': 'settings()?.darkMode',
    '[class.large-text]': 'settings()?.largeText'
  },
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
//main component that holds the whole site
export class AppComponent {
  title = 'studyspots';
  readonly settings = inject(SettingsService).settings;
}
