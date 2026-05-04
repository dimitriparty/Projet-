import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Contact } from '../../models/contact.model';
import { Category } from '../../models/category.model';
import { ContactService } from '../../services/contact.service';
import { CategoryService } from '../../services/category.service';
import { CategoryNamePipe } from '../../pipes/category-name.pipe';
import { CategoryColorPipe } from '../../pipes/category-color.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [RouterLink, FormsModule, CategoryNamePipe, CategoryColorPipe, HighlightDirective],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Liste des contacts</h1>
        <a routerLink="/contacts/new" class="btn btn-primary">+ Nouveau contact</a>
      </div>

      <div class="filters">
        <input
          type="text"
          placeholder="Rechercher par nom..."
          [(ngModel)]="searchTerm"
          (input)="applyFilters()"
          class="input"
        />

        <select [(ngModel)]="selectedCategoryId" (change)="applyFilters()" class="input">
          <option value="">Toutes les catégories</option>
          @for (category of categories; track category.id) {
            <option [value]="category.id">{{ category.name }}</option>
          }
        </select>

        <label class="checkbox-label">
          <input
            type="checkbox"
            [(ngModel)]="showFavoritesOnly"
            (change)="applyFilters()"
          />
          Favoris uniquement
        </label>
      </div>

      <div class="sort-bar">
        <span>Trier par :</span>
        <button (click)="applySort('lastName')" [class.active]="sortField === 'lastName'" class="sort-btn">Nom</button>
        <button (click)="applySort('firstName')" [class.active]="sortField === 'firstName'" class="sort-btn">Prénom</button>
        <button (click)="applySort('company')" [class.active]="sortField === 'company'" class="sort-btn">Entreprise</button>
        <button (click)="applySort('createdAt')" [class.active]="sortField === 'createdAt'" class="sort-btn">Date</button>
        <button (click)="toggleDirection()" class="sort-btn">
          {{ sortDirection === 'asc' ? '↑ Croissant' : '↓ Décroissant' }}
        </button>
      </div>

      @if (filteredContacts.length === 0) {
        <p class="empty">Aucun contact trouvé.</p>
      } @else {
        <ul class="contact-list">
          @for (contact of filteredContacts; track contact.id) {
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
                @if (contact.favorite) {
                  <span class="favorite-star" (click)="toggleFavorite(contact.id)">★</span>
                } @else {
                  <span class="favorite-star empty-star" (click)="toggleFavorite(contact.id)">☆</span>
                }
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
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      font-size: 14px;
    }

    .btn-primary {
      background-color: #0b3d91;
      color: white;
    }

    .btn-primary:hover {
      background-color: #092d6e;
    }

    .filters {
      display: flex;
      gap: 12px;
      align-items: center;
      margin-bottom: 12px;
    }

    .input {
      padding: 8px 12px;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      font-size: 14px;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      white-space: nowrap;
    }

    .sort-bar {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-bottom: 16px;
      font-size: 14px;
    }

    .sort-btn {
      padding: 4px 10px;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      background: white;
      cursor: pointer;
      font-size: 13px;
    }

    .sort-btn.active {
      background-color: #0b3d91;
      color: white;
      border-color: #0b3d91;
    }

    .empty {
      color: #94a3b8;
      font-style: italic;
      margin-top: 20px;
    }

    .contact-list {
      list-style: none;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }

    .contact-list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #e2e8f0;
    }

    .contact-list li:last-child {
      border-bottom: none;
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

    .contact-info {
      display: flex;
      flex-direction: column;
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

    .empty-star {
      color: #d1d5db;
    }

    .category-badge {
      font-size: 12px;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
    }
  `,
})
export class ContactListComponent implements OnInit {
  contacts: Contact[] = [];
  filteredContacts: Contact[] = [];
  categories: Category[] = [];

  searchTerm = '';
  selectedCategoryId = '';
  showFavoritesOnly = false;
  sortField: keyof Contact = 'lastName';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
    private contactService: ContactService,
    private categoryService: CategoryService,
  ) {}

  ngOnInit(): void {
    this.categories = this.categoryService.getAll();
    this.loadContacts();
  }

  loadContacts(): void {
    this.contacts = this.contactService.getAll();
    this.applyFilters();
  }

  applyFilters(): void {
    let result = this.contacts;

    if (this.searchTerm.trim()) {
      const lower = this.searchTerm.toLowerCase();
      result = result.filter(
        (c) =>
          c.firstName.toLowerCase().includes(lower) ||
          c.lastName.toLowerCase().includes(lower),
      );
    }

    if (this.selectedCategoryId) {
      result = result.filter((c) => c.categoryId === this.selectedCategoryId);
    }

    if (this.showFavoritesOnly) {
      result = result.filter((c) => c.favorite);
    }

    this.filteredContacts = this.contactService.sort(result, this.sortField, this.sortDirection);
  }

  applySort(field: keyof Contact): void {
    if (this.sortField === field) {
      this.toggleDirection();
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.applyFilters();
  }

  toggleDirection(): void {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.applyFilters();
  }

  toggleFavorite(id: string): void {
    this.contactService.toggleFavorite(id);
    this.loadContacts();
  }

}
