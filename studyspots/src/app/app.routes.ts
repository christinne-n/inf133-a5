import {Routes } from '@angular/router';
import {BrowsePageComponent} from './pages/browse-page/browse-page.component';
import {AddPageComponent} from './pages/add-page/add-page.component';
import {SettingsPageComponent} from './pages/settings-page/settings-page.component';

//list of urls and which page shows for each one
export const routes: Routes= [
  //home page is the browse page
  {path: '', component: BrowsePageComponent },
  {path: 'add', component: AddPageComponent },
  {path: 'settings', component: SettingsPageComponent }
];
