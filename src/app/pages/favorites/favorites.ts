import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';
import { CategoryNamePipe } from '../../pipes/category-name.pipe';
import { CategoryColorPipe } from '../../pipes/category-color.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [RouterLink, CategoryNamePipe, CategoryColorPipe, HighlightDirective],
  template: `
    <div class="page">
      <h1>Contacts favoris</h1>

      @if (favorites.length === 0) {
        <p class="empty">Aucun contact en favori pour le moment.</p>
        <a routerLink="/contacts" class="back-link">→ Voir tous les contacts</a>
      } @else {
        <ul class="favorite-list">
          @for (contact of favorites; track contact.id) {
            <li appHighlight>
              <div class="contact-info">
                <a [routerLink]="['/contacts', contact.id]" class="contact-name">
                  {{ contact.lastName }} {{ contact.firstName }}
                </a>
                <span class="contact-details">
                  {{ contact.company }}
                  @if (contact.company && contact.jobTitle) { — }
                  {{ contact.jobTitle }}
                </span>
              </div>
              <div class="contact-actions">
                <span class="favorite-star" (click)="removeFavorite(contact.id)">★</span>
                <span
                  class="category-badge"
                  [style.background-color]="contact.categoryId | categoryColor"
                >
                  {{ contact.categoryId | categoryName }}
                </span>
              </div>
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    .empty {
      color: #94a3b8;
      font-style: italic;
      margin-bottom: 12px;
    }

    .back-link {
      color: #0b3d91;
      text-decoration: none;
    }

    .back-link:hover {
      text-decoration: underline;
    }

    .favorite-list {
      list-style: none;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-top: 16px;
    }

    .favorite-list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #e2e8f0;
    }

    .favorite-list li:last-child {
      border-bottom: none;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
    }

    .contact-name {
      font-weight: 600;
      color: #0b3d91;
      text-decoration: none;
    }

    .contact-name:hover {
      text-decoration: underline;
    }

    .contact-details {
      font-size: 13px;
      color: #64748b;
      margin-top: 2px;
    }

    .contact-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .favorite-star {
      font-size: 20px;
      color: #f59e0b;
      cursor: pointer;
    }

    .favorite-star:hover {
      color: #d97706;
    }

    .category-badge {
      font-size: 12px;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
    }
  `,
})
export class FavoritesComponent implements OnInit {
  favorites: Contact[] = [];

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favorites = this.contactService.getFavorites();
  }

  removeFavorite(id: string): void {
    this.contactService.toggleFavorite(id);
    this.loadFavorites();
  }

}
