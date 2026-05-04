import { Routes } from '@angular/router';
import { hasCategoriesGuard } from './guards/has-categories.guard';
import { contactResolver } from './resolvers/contact.resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then((m) => m.DashboardComponent),
  },
  {
    path: 'contacts',
    loadComponent: () =>
      import('./pages/contact-list/contact-list').then((m) => m.ContactListComponent),
  },
  {
    path: 'contacts/new',
    canActivate: [hasCategoriesGuard],
    loadComponent: () =>
      import('./pages/contact-form/contact-form').then((m) => m.ContactFormComponent),
  },
  {
    path: 'contacts/:id',
    resolve: { contact: contactResolver },
    loadComponent: () =>
      import('./pages/contact-detail/contact-detail').then((m) => m.ContactDetailComponent),
  },
  {
    path: 'contacts/:id/edit',
    canActivate: [hasCategoriesGuard],
    resolve: { contact: contactResolver },
    loadComponent: () =>
      import('./pages/contact-form/contact-form').then((m) => m.ContactFormComponent),
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./pages/category-list/category-list').then((m) => m.CategoryListComponent),
  },
  {
    path: 'categories/new',
    loadComponent: () =>
      import('./pages/category-form/category-form').then((m) => m.CategoryFormComponent),
  },
  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./pages/category-detail/category-detail').then((m) => m.CategoryDetailComponent),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/favorites/favorites').then((m) => m.FavoritesComponent),
  },
];
