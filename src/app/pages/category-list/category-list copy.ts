import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../models/category.model';
import { CategoryService } from '../../services/category.service';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Liste des catégories</h1>
        <a routerLink="/categories/new" class="btn btn-primary">+ Nouvelle catégorie</a>
      </div>

      @if (categories.length === 0) {
        <p class="empty">Aucune catégorie pour le moment.</p>
      } @else {
        <ul class="category-list">
          @for (category of categories; track category.id) {
            <li>
              <div class="category-info">
                <span class="color-dot" [style.background-color]="category.color"></span>
                <a [routerLink]="['/categories', category.id]" class="category-name">
                  {{ category.name }}
                </a>
                <span class="contact-count">{{ getContactCount(category.id) }} contact(s)</span>
              </div>
              <div class="category-actions">
                <button
                  (click)="deleteCategory(category.id)"
                  class="btn btn-danger btn-small"
                  [disabled]="getContactCount(category.id) > 0"
                  [title]="getContactCount(category.id) > 0
                    ? 'Impossible : cette catégorie contient des contacts'
                    : 'Supprimer cette catégorie'"
                >
                  Supprimer
                </button>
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

    .btn-danger {
      background-color: #dc2626;
      color: white;
    }

    .btn-danger:hover {
      background-color: #b91c1c;
    }

    .btn-danger:disabled {
      background-color: #fca5a5;
      cursor: not-allowed;
    }

    .btn-small {
      padding: 4px 12px;
      font-size: 13px;
    }

    .empty {
      color: #94a3b8;
      font-style: italic;
    }

    .category-list {
      list-style: none;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }

    .category-list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid #e2e8f0;
    }

    .category-list li:last-child {
      border-bottom: none;
    }

    .category-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .color-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      display: inline-block;
    }

    .category-name {
      font-weight: 600;
      color: #0b3d91;
      text-decoration: none;
    }

    .category-name:hover {
      text-decoration: underline;
    }

    .contact-count {
      font-size: 13px;
      color: #94a3b8;
    }
  `,
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];

  constructor(
    private categoryService: CategoryService,
    private contactService: ContactService,
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categories = this.categoryService.getAll();
  }

  getContactCount(categoryId: string): number {
    return this.contactService.getByCategory(categoryId).length;
  }

  deleteCategory(id: string): void {
    if (confirm('Voulez-vous vraiment supprimer cette catégorie ?')) {
      this.categoryService.delete(id);
      this.loadCategories();
    }
  }
}
