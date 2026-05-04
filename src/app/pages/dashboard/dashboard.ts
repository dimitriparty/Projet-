import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../services/contact.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <div class="page">
      <h1>Tableau de bord</h1>
      <p class="welcome">Bienvenue sur Contact CRM — Code2Work</p>

      <div class="stats">
        <div class="stat-card">
          <span class="stat-number">{{ totalContacts }}</span>
          <span class="stat-label">Contacts</span>
          <a routerLink="/contacts" class="stat-link">Voir les contacts</a>
        </div>

        <div class="stat-card">
          <span class="stat-number">{{ totalCategories }}</span>
          <span class="stat-label">Catégories</span>
          <a routerLink="/categories" class="stat-link">Voir les catégories</a>
        </div>

        <div class="stat-card">
          <span class="stat-number">{{ totalFavorites }}</span>
          <span class="stat-label">Favoris</span>
          <a routerLink="/favorites" class="stat-link">Voir les favoris</a>
        </div>
      </div>

      <div class="recent-section">
        <h2>Derniers contacts ajoutés</h2>
        @if (recentContacts.length === 0) {
          <p class="empty">Aucun contact pour le moment.</p>
        } @else {
          <ul class="recent-list">
            @for (contact of recentContacts; track contact.id) {
              <li>
                <a [routerLink]="['/contacts', contact.id]">
                  {{ contact.firstName }} {{ contact.lastName }}
                </a>
                <span class="recent-date">{{ contact.createdAt | date:'dd/MM/yyyy' }}</span>
              </li>
            }
          </ul>
        }
      </div>
    </div>
  `,
  styles: `
    .welcome {
      color: #64748b;
      margin-bottom: 24px;
    }

    .stats {
      display: flex;
      gap: 20px;
      margin-bottom: 32px;
    }

    .stat-card {
      flex: 1;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .stat-number {
      font-size: 36px;
      font-weight: bold;
      color: #0b3d91;
    }

    .stat-label {
      font-size: 14px;
      color: #64748b;
    }

    .stat-link {
      margin-top: 8px;
      font-size: 13px;
      color: #0b3d91;
      text-decoration: none;
    }

    .stat-link:hover {
      text-decoration: underline;
    }

    .recent-section h2 {
      margin-bottom: 12px;
    }

    .empty {
      color: #94a3b8;
      font-style: italic;
    }

    .recent-list {
      list-style: none;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }

    .recent-list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #e2e8f0;
    }

    .recent-list li:last-child {
      border-bottom: none;
    }

    .recent-list a {
      color: #0b3d91;
      text-decoration: none;
    }

    .recent-list a:hover {
      text-decoration: underline;
    }

    .recent-date {
      font-size: 13px;
      color: #94a3b8;
    }
  `,
})
export class DashboardComponent implements OnInit {
  totalContacts = 0;
  totalCategories = 0;
  totalFavorites = 0;
  recentContacts: { id: string; firstName: string; lastName: string; createdAt: string }[] = [];

  constructor(
    private contactService: ContactService,
    private categoryService: CategoryService,
  ) {}

  ngOnInit(): void {
    const contacts = this.contactService.getAll();
    this.totalContacts = contacts.length;
    this.totalCategories = this.categoryService.getAll().length;
    this.totalFavorites = this.contactService.getFavorites().length;

    this.recentContacts = contacts
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5);
  }
}
