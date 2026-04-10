import { Routes } from '@angular/router';
import { LandingPage } from './landing-page/landing-page';
import { Home } from './home/home';
import { Aclass } from './aclass/aclass';
import { Bclass } from './bclass/bclass';
import { Cclass } from './cclass/cclass';
import { LoginRegister } from './login-register/login-register';
import { AboutUs } from './about-us/about-us';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'home', component: Home }, 
  { path: 'aclass', component: Aclass },
  { path: 'bclass', component: Bclass },
  { path: 'cclass', component: Cclass },
  { path: 'login', component: LoginRegister },
  { path: 'about', component: AboutUs },
  { path: '**', redirectTo: '' }
];