import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Category } from '../../models/category.model';
import { Contact } from '../../models/contact.model';
import { CategoryService } from '../../services/category.service';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-category-detail',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <div class="page">
      @if (category) {
        <div class="detail-header">
          <div class="title-row">
            <span class="color-dot" [style.background-color]="category.color"></span>
            <h1>{{ category.name }}</h1>
          </div>
        </div>

        <div class="detail-card">
          <div class="detail-row">
            <span class="label">Couleur</span>
            <span class="color-preview" [style.background-color]="category.color">
              {{ category.color }}
            </span>
          </div>
          <div class="detail-row">
            <span class="label">Nombre de contacts</span>
            <span>{{ contacts.length }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Créée le</span>
            <span>{{ category.createdAt | date:'dd/MM/yyyy à HH:mm' }}</span>
          </div>
        </div>

        @if (contacts.length > 0) {
          <h2>Contacts dans cette catégorie</h2>
          <ul class="contact-list">
            @for (contact of contacts; track contact.id) {
              <li>
                <a [routerLink]="['/contacts', contact.id]">
                  {{ contact.lastName }} {{ contact.firstName }}
                </a>
              </li>
            }
          </ul>
        }

        <a routerLink="/categories" class="back-link">← Retour aux catégories</a>
      } @else {
        <p class="empty">Catégorie introuvable.</p>
        <a routerLink="/categories" class="back-link">← Retour aux catégories</a>
      }
    </div>
  `,
  styles: `
    .detail-header {
      margin-bottom: 20px;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .color-dot {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: inline-block;
    }

    .detail-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-bottom: 24px;
    }

    .detail-row {
      display: flex;
      padding: 12px 16px;
      border-bottom: 1px solid #e2e8f0;
    }

    .detail-row:last-child {
      border-bottom: none;
    }

    .label {
      font-weight: 600;
      color: #64748b;
      min-width: 160px;
    }

    .color-preview {
      color: white;
      padding: 2px 10px;
      border-radius: 4px;
      font-size: 13px;
    }

    h2 {
      margin-bottom: 12px;
    }

    .contact-list {
      list-style: none;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .contact-list li {
      padding: 10px 16px;
      border-bottom: 1px solid #e2e8f0;
    }

    .contact-list li:last-child {
      border-bottom: none;
    }

    .contact-list a {
      color: #0b3d91;
      text-decoration: none;
    }

    .contact-list a:hover {
      text-decoration: underline;
    }

    .back-link {
      color: #0b3d91;
      text-decoration: none;
    }

    .back-link:hover {
      text-decoration: underline;
    }

    .empty {
      color: #94a3b8;
      font-style: italic;
      margin-bottom: 12px;
    }
  `,
})
export class CategoryDetailComponent implements OnInit {
  category: Category | undefined;
  contacts: Contact[] = [];

  constructor(
    private route: ActivatedRoute,
    private categoryService: CategoryService,
    private contactService: ContactService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.category = this.categoryService.getById(id);
      if (this.category) {
        this.contacts = this.contactService.getByCategory(this.category.id);
      }
    }
  }
}
