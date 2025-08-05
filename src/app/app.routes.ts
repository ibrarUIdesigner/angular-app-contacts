import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Contacts } from './pages/contacts/contacts';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'contacts', component: Contacts },
  { path: '**', redirectTo: 'dashboard' }
];
