import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { ArtistasComponent } from './artistas/artistas.component';
import { AlbumesComponent } from './albumes/albumes.component';
import { ContactoComponent } from './contacto/contacto.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';

const routes: Routes = [
  // Login
  {
    path: 'login',
    component: LoginComponent
  },

  // Home
  {
    path: '',
    component: HomeComponent,
    canActivate: [authGuard]
  },

  // Artistas
  {
    path: 'artistas',
    component: ArtistasComponent,
    canActivate: [authGuard]
  },

  // Álbumes
  {
    path: 'albumes',
    component: AlbumesComponent,
    canActivate: [authGuard]
  },

  // Contacto
  {
    path: 'contacto',
    component: ContactoComponent,
    canActivate: [authGuard]
  },

  // Redirección si la ruta no existe
  {
    path: '**',
    redirectTo: 'login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }