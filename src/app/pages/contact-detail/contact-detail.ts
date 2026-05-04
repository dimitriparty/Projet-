import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';
import { CategoryNamePipe } from '../../pipes/category-name.pipe';
import { CategoryColorPipe } from '../../pipes/category-color.pipe';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [RouterLink, DatePipe, CategoryNamePipe, CategoryColorPipe],
  template: `
    <div class="page">
      @if (contact) {
        <div class="detail-header">
          <h1>{{ contact.firstName }} {{ contact.lastName }}</h1>
          <div class="detail-actions">
            <span class="favorite-star" (click)="toggleFavorite()">
              {{ contact.favorite ? '★' : '☆' }}
            </span>
            <a [routerLink]="['/contacts', contact.id, 'edit']" class="btn btn-secondary">Modifier</a>
            <button (click)="deleteContact()" class="btn btn-danger">Supprimer</button>
          </div>
        </div>

        <div class="detail-card">
          <div class="detail-row">
            <span class="label">Email</span>
            <span>{{ contact.email }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Téléphone</span>
            <span>{{ contact.phone }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Entreprise</span>
            <span>{{ contact.company }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Poste</span>
            <span>{{ contact.jobTitle }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Catégorie</span>
            <span
              class="category-badge"
              [style.background-color]="contact.categoryId | categoryColor"
            >{{ contact.categoryId | categoryName }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Notes</span>
            <span>{{ contact.notes }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Créé le</span>
            <span>{{ contact.createdAt | date:'dd/MM/yyyy à HH:mm' }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Modifié le</span>
            <span>{{ contact.updatedAt | date:'dd/MM/yyyy à HH:mm' }}</span>
          </div>
        </div>

        <a routerLink="/contacts" class="back-link">← Retour à la liste</a>
      } @else {
        <p class="empty">Contact introuvable.</p>
        <a routerLink="/contacts" class="back-link">← Retour à la liste</a>
      }
    </div>
  `,
  styles: `
    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .detail-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .favorite-star {
      font-size: 24px;
      color: #f59e0b;
      cursor: pointer;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      font-size: 14px;
    }

    .btn-secondary {
      background-color: #64748b;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #475569;
    }

    .btn-danger {
      background-color: #dc2626;
      color: white;
    }

    .btn-danger:hover {
      background-color: #b91c1c;
    }

    .detail-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-bottom: 20px;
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
      min-width: 120px;
    }

    .category-badge {
      font-size: 12px;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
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
export class ContactDetailComponent implements OnInit {
  contact: Contact | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contactService: ContactService,
  ) {}

  ngOnInit(): void {
    this.contact = this.route.snapshot.data['contact'] as Contact;
  }

  toggleFavorite(): void {
    if (this.contact) {
      this.contactService.toggleFavorite(this.contact.id);
      this.contact = this.contactService.getById(this.contact.id);
    }
  }

  deleteContact(): void {
    if (this.contact && confirm('Voulez-vous vraiment supprimer ce contact ?')) {
      this.contactService.delete(this.contact.id);
      this.router.navigate(['/contacts']);
    }
  }
}
