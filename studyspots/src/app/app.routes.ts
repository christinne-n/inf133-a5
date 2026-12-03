import {Routes } from '@angular/router';
//import each page so the routes can use it
import {BrowsePageComponent} from './pages/browse-page/browse-page.component';
import {AddPageComponent} from './pages/add-page/add-page.component';
import {SettingsPageComponent} from './pages/settings-page/settings-page.component';

//list of urls and which page shows for each one
export const routes: Routes= [
  //home page is the browse page
  {path: '', component: BrowsePageComponent },
  //localhost:4200/add
  {path: 'add', component: AddPageComponent },
  //localhost:4200/settings
  {path: 'settings', component: SettingsPageComponent }
];
