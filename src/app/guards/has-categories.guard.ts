import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CategoryService } from '../services/category.service';

export const hasCategoriesGuard: CanActivateFn = () => {
  const categoryService = inject(CategoryService);
  const router = inject(Router);

  if (categoryService.getAll().length > 0) {
    return true;
  }

  alert('Vous devez créer au moins une catégorie avant d\'ajouter un contact.');
  return router.createUrlTree(['/categories/new']);
};
