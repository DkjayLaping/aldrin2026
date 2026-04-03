import { Routes } from '@angular/router';
import { LandingPage } from './landing-page/landing-page';
import { Home } from './home/home';
import { LoginRegister } from './login-register/login-register';
import { AboutUs } from './about-us/about-us';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'home', component: Home },
  { path: 'login', component: LoginRegister },
  { path: 'about', component: AboutUs },
  { path: '**', redirectTo: '' }
];