import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-register',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './login-register.html',
  styleUrl: './login-register.css',
})
export class LoginRegister {
  activeTab: string = 'login';

  username = 'hero123';
  password = 'heropassword';
  errorMessage = '';

 
  regFullName = '';
  regHeroName = '';
  regEmail = '';
  regPassword = '';
  regHeroClass = '';

  constructor(private router: Router) {}

  showTab(tabName: string): void {
    this.activeTab = tabName;
  }

  login() {
    if (this.username === 'hero123' && this.password === 'heropassword') {
      this.errorMessage = '';
      this.router.navigate(['/landing-page']);
    } else {
      this.errorMessage = 'Invalid Hero ID or Access Code';
    }
  }

  register() {
    if (this.regFullName && this.regHeroName && this.regEmail && this.regPassword && this.regHeroClass) {
      alert(`Registration successful! Welcome, ${this.regHeroName}!`);
      this.activeTab = 'login';
      this.username = this.regHeroName;
      this.password = this.regPassword;
    } else {
      alert('Please fill in all fields');
    }
  }
}