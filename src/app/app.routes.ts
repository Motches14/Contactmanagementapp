import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { AuthGuard } from './services/core/authentication/auths.guard';

export 
    const routes: Routes = [
    { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'contact', component: ContactsComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];


