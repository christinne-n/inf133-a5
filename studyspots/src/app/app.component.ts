import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//header component so it can be used in app.component.html
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  //components used in the html have to be listed here
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
//main component that holds the whole site
export class AppComponent {
  title = 'studyspots';
}
