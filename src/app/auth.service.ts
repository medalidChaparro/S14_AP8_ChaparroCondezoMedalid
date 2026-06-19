import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private email = 'admin@miapp.com';
  private password = '123456';

  constructor() { }

  login(correo: string, clave: string): boolean {

    if (correo === this.email && clave === this.password) {
      localStorage.setItem('login', 'true');
      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('login');
  }

  isLogged(): boolean {
    return localStorage.getItem('login') === 'true';
  }

}