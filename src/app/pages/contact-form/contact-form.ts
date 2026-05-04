import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Contact } from '../../models/contact.model';
import { Category } from '../../models/category.model';
import { ContactService } from '../../services/contact.service';
import { CategoryService } from '../../services/category.service';
import { phoneValidator } from '../../validators/phone.validator';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="page">
      <h1>{{ isEditMode ? 'Modifier le contact' : 'Nouveau contact' }}</h1>

      <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="form-card">
        <div class="form-row">
          <div class="form-group">
            <label for="firstName">Prénom</label>
            <input id="firstName" formControlName="firstName" class="input" />
            @if (contactForm.get('firstName')?.invalid && contactForm.get('firstName')?.touched) {
              <span class="error">Le prénom est requis.</span>
            }
          </div>
          <div class="form-group">
            <label for="lastName">Nom</label>
            <input id="lastName" formControlName="lastName" class="input" />
            @if (contactForm.get('lastName')?.invalid && contactForm.get('lastName')?.touched) {
              <span class="error">Le nom est requis.</span>
            }
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" type="email" formControlName="email" class="input" />
            @if (contactForm.get('email')?.invalid && contactForm.get('email')?.touched) {
              <span class="error">Email invalide.</span>
            }
          </div>
          <div class="form-group">
            <label for="phone">Téléphone</label>
            <input id="phone" formControlName="phone" class="input" />
            @if (contactForm.get('phone')?.hasError('required') && contactForm.get('phone')?.touched) {
              <span class="error">Le téléphone est requis.</span>
            }
            @if (contactForm.get('phone')?.hasError('invalidPhone') && contactForm.get('phone')?.touched) {
              <span class="error">Format de téléphone invalide.</span>
            }
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="company">Entreprise</label>
            <input id="company" formControlName="company" class="input" />
          </div>
          <div class="form-group">
            <label for="jobTitle">Poste</label>
            <input id="jobTitle" formControlName="jobTitle" class="input" />
          </div>
        </div>

        <div class="form-group">
          <label for="categoryId">Catégorie</label>
          <select id="categoryId" formControlName="categoryId" class="input">
            <option value="">-- Choisir une catégorie --</option>
            @for (category of categories; track category.id) {
              <option [value]="category.id">{{ category.name }}</option>
            }
          </select>
          @if (contactForm.get('categoryId')?.invalid && contactForm.get('categoryId')?.touched) {
            <span class="error">La catégorie est requise.</span>
          }
        </div>

        <div class="form-group">
          <label for="notes">Notes</label>
          <textarea id="notes" formControlName="notes" class="input textarea" rows="4"></textarea>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="contactForm.invalid" class="btn btn-primary">
            {{ isEditMode ? 'Enregistrer' : 'Créer' }}
          </button>
          <a routerLink="/contacts" class="btn btn-cancel">Annuler</a>
        </div>
      </form>
    </div>
  `,
  styles: `
    .form-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 24px;
      margin-top: 16px;
    }

    .form-row {
      display: flex;
      gap: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 16px;
      flex: 1;
    }

    label {
      font-weight: 600;
      font-size: 14px;
      margin-bottom: 4px;
      color: #334155;
    }

    .input {
      padding: 8px 12px;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
    }

    .input:focus {
      outline: none;
      border-color: #0b3d91;
      box-shadow: 0 0 0 2px rgba(11, 61, 145, 0.15);
    }

    .textarea {
      resize: vertical;
    }

    .error {
      color: #dc2626;
      font-size: 12px;
      margin-top: 4px;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      margin-top: 8px;
    }

    .btn {
      padding: 10px 20px;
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

    .btn-primary:disabled {
      background-color: #94a3b8;
      cursor: not-allowed;
    }

    .btn-cancel {
      background-color: #e2e8f0;
      color: #334155;
    }

    .btn-cancel:hover {
      background-color: #cbd5e1;
    }
  `,
})
export class ContactFormComponent implements OnInit {
  contactForm!: FormGroup;
  categories: Category[] = [];
  isEditMode = false;
  contactId = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private contactService: ContactService,
    private categoryService: CategoryService,
  ) {}

  ngOnInit(): void {
    this.categories = this.categoryService.getAll();

    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, phoneValidator]],
      company: [''],
      jobTitle: [''],
      categoryId: ['', Validators.required],
      notes: [''],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.contactId = id;
      const contact = this.contactService.getById(id);
      if (contact) {
        this.contactForm.patchValue({
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
          phone: contact.phone,
          company: contact.company,
          jobTitle: contact.jobTitle,
          categoryId: contact.categoryId,
          notes: contact.notes,
        });
      }
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      return;
    }

    const formValue = this.contactForm.value as Omit<Contact, 'id' | 'createdAt' | 'updatedAt' | 'favorite'>;

    if (this.isEditMode) {
      this.contactService.update(this.contactId, formValue);
    } else {
      this.contactService.create(formValue);
    }

    this.router.navigate(['/contacts']);
  }
}
