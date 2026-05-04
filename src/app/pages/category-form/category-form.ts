import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="page">
      <h1>Nouvelle catégorie</h1>

      <form [formGroup]="categoryForm" (ngSubmit)="onSubmit()" class="form-card">
        <div class="form-group">
          <label for="name">Nom</label>
          <input id="name" formControlName="name" class="input" />
          @if (categoryForm.get('name')?.invalid && categoryForm.get('name')?.touched) {
            <span class="error">Le nom est requis.</span>
          }
        </div>

        <div class="form-group">
          <label for="color">Couleur</label>
          <div class="color-input-row">
            <input id="color" type="color" formControlName="color" class="color-picker" />
            <span class="color-value">{{ categoryForm.get('color')?.value }}</span>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="categoryForm.invalid" class="btn btn-primary">
            Créer
          </button>
          <a routerLink="/categories" class="btn btn-cancel">Annuler</a>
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
      max-width: 500px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 16px;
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
    }

    .input:focus {
      outline: none;
      border-color: #0b3d91;
      box-shadow: 0 0 0 2px rgba(11, 61, 145, 0.15);
    }

    .color-input-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .color-picker {
      width: 50px;
      height: 36px;
      padding: 2px;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      cursor: pointer;
    }

    .color-value {
      font-size: 14px;
      color: #64748b;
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
export class CategoryFormComponent implements OnInit {
  categoryForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private categoryService: CategoryService,
  ) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      color: ['#0b3d91'],
    });
  }

  onSubmit(): void {
    if (this.categoryForm.invalid) {
      return;
    }

    const formValue = this.categoryForm.value as { name: string; color: string };
    this.categoryService.create(formValue);
    this.router.navigate(['/categories']);
  }
}
