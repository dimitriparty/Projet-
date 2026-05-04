import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <nav class="nav">
        <a class="logo" routerLink="/">Contact CRM</a>
        <ul class="nav-links">
          <li>
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
              Accueil
            </a>
          </li>
          <li>
            <a routerLink="/contacts" routerLinkActive="active">Contacts</a>
          </li>
          <li>
            <a routerLink="/categories" routerLinkActive="active">Catégories</a>
          </li>
          <li>
            <a routerLink="/favorites" routerLinkActive="active">Favoris</a>
          </li>
        </ul>
      </nav>
    </header>
  `,
  styles: `
    .header {
      background-color: #0b3d91;
      color: white;
      padding: 0 20px;
    }

    .nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1200px;
      margin: 0 auto;
      height: 60px;
    }

    .logo {
      font-size: 20px;
      font-weight: bold;
      color: white;
      text-decoration: none;
    }

    .nav-links {
      list-style: none;
      display: flex;
      gap: 20px;
      margin: 0;
      padding: 0;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 8px 12px;
      border-radius: 4px;
    }

    .nav-links a:hover {
      background-color: rgba(255, 255, 255, 0.15);
    }

    .nav-links a.active {
      background-color: rgba(255, 255, 255, 0.25);
    }
  `,
})
export class HeaderComponent {}
