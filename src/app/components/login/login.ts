
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { UserService } from '../../services/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  errorMessage: string = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  loginUser(): void {

    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }

    const user = this.userService.loginUser(
      this.email,
      this.password
    );

    if (user) {

      if (user.role === 'ADMIN') {
        this.router.navigate(['/admin']);
      }
      else if (user.role === 'USER') {
        this.router.navigate(['/user']);
      }

    } else {

      this.errorMessage = 'Invalid email or password';

    }
  }
}
