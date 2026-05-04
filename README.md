# Contact CRM — Code2Work

A mini-CRM application built with **Angular 20** and **TypeScript** (strict mode) for managing contacts and categories. All data is persisted in **localStorage** (no backend required).

## Features

- **Contact CRUD**: Create, read, update and delete contacts
- **Category CRUD**: Create, read, update and delete categories (deletion is blocked if the category contains contacts)
- **Favorites management**: Mark/unmark contacts as favorites, dedicated favorites page
- **Filtering**: Filter contacts by name, category, or favorites
- **Sorting**: Sort contacts by last name, first name, company, or creation date (ascending/descending)
- **Dashboard**: Overview with statistics (total contacts, categories, favorites) and recent contacts
- **Reactive Forms**: All forms use Angular Reactive Forms with validation
- **Custom Pipes**: `categoryName` and `categoryColor` pipes to transform category IDs in templates
- **Custom Directive**: `appHighlight` attribute directive for hover highlighting
- **Route Guard**: `hasCategoriesGuard` prevents creating a contact if no category exists
- **Route Resolver**: `contactResolver` pre-loads contact data before displaying the detail page
- **Custom Validator**: `phoneValidator` checks phone number format

## Tech Stack

- Angular 20 (standalone components, no NgModules)
- TypeScript 5.8+ (strict mode, no `any`)
- CSS (no external UI library)
- localStorage for data persistence
- ESLint + Prettier for code quality

## Project Structure

```
src/app/
├── components/
│   ├── header/          # Navigation header
│   └── footer/          # Footer
├── directives/
│   └── highlight.directive.ts
├── guards/
│   └── has-categories.guard.ts
├── models/
│   ├── category.model.ts
│   └── contact.model.ts
├── pages/
│   ├── category-detail/
│   ├── category-form/
│   ├── category-list/
│   ├── contact-detail/
│   ├── contact-form/
│   ├── contact-list/
│   ├── dashboard/
│   └── favorites/
├── pipes/
│   ├── category-color.pipe.ts
│   └── category-name.pipe.ts
├── resolvers/
│   └── contact.resolver.ts
├── services/
│   ├── category.service.ts
│   ├── contact.service.ts
│   └── storage.service.ts
├── validators/
│   └── phone.validator.ts
├── app.config.ts
├── app.routes.ts
└── app.ts
```

## Routes

| Route | Component | Description |
|---|---|---|
| `/` | DashboardComponent | Home page with statistics |
| `/contacts` | ContactListComponent | Contact list with filters and sorting |
| `/contacts/new` | ContactFormComponent | Create a new contact (guarded) |
| `/contacts/:id` | ContactDetailComponent | Contact detail (resolved) |
| `/contacts/:id/edit` | ContactFormComponent | Edit a contact (guarded + resolved) |
| `/categories` | CategoryListComponent | Category list |
| `/categories/new` | CategoryFormComponent | Create a new category |
| `/categories/:id` | CategoryDetailComponent | Category detail |
| `/favorites` | FavoritesComponent | Favorite contacts |

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- Angular CLI 20 (`npm install -g @angular/cli@20`)

### Installation

```bash
cd contact-crm
npm install
```

### Development

```bash
ng serve
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### Build

```bash
ng build
```

### Linting

```bash
ng lint
```

## Data Models

### Contact

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier (UUID) |
| firstName | string | First name |
| lastName | string | Last name |
| email | string | Email address |
| phone | string | Phone number |
| company | string | Company |
| jobTitle | string | Job title |
| categoryId | string | Reference to Category.id |
| favorite | boolean | Favorite status (default: false) |
| notes | string | Free-text notes |
| createdAt | string | Creation date (ISO 8601) |
| updatedAt | string | Last modification date (ISO 8601) |

### Category

| Field | Type | Description |
|---|---|---|
| id | string | Unique identifier (UUID) |
| name | string | Category name |
| color | string | Hex color code |
| createdAt | string | Creation date (ISO 8601) |

## Created with Angular CLI
