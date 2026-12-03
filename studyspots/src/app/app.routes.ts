import {Routes } from '@angular/router';
import {BrowsePageComponent} from './pages/browse-page/browse-page.component';
import {AddPageComponent} from './pages/add-page/add-page.component';
import {SettingsPageComponent} from './pages/settings-page/settings-page.component';

export const routes: Routes= [
  {path: '', component: BrowsePageComponent },
  {path: 'add', component: AddPageComponent },
  {path: 'settings', component: SettingsPageComponent }
];