
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { users } from '../data/users';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  userList: User[] = users;

  currentUser: User | null = null;

  // Register a new user
  registerUser(user: User): boolean {

    const existingUser = this.userList.find(
      u => u.email === user.email
    );

    if (existingUser) {
      return false;
    }

    this.userList.push(user);

    return true;
  }

  // Login user
  loginUser(email: string, password: string): User | null {

    const user = this.userList.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      this.currentUser = user;
      return user;
    }

    return null;
  }

  // Get all registered users
  getAllUsers(): User[] {
    return this.userList;
  }

  // Logout user
  logout(): void {
    this.currentUser = null;
  }

  // Check currently logged-in user
  getCurrentUser(): User | null {
    return this.currentUser;
  }

  // Check login status
  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
}
