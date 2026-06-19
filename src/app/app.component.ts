import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  title = 'music-app';

  constructor(
    public router: Router,
    private auth: AuthService
  ) {}

  logout(): void {
    this.auth.logout();
    alert('✅ Sesión cerrada correctamente.');
    this.router.navigate(['/login']);
  }

}