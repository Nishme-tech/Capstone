
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { UserService } from '../../services/user';
import { CartService } from '../../services/cart';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  userName: string = '';
  userRole: string = '';
  cartCount: number = 0;

  constructor(
    private userService: UserService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.updateNavbar();
  }

  updateNavbar(): void {

    const user = this.userService.getCurrentUser();

    if (user) {
      this.userName = user.name;
      this.userRole = user.role;
    }

    this.cartCount = this.cartService.getCartItems()
      .reduce((total, item) => total + item.quantity, 0);

  }

  logout(): void {

    this.userService.logout();

    this.userName = '';
    this.userRole = '';
    this.cartCount = 0;

    this.router.navigate(['/home']);

  }

}
