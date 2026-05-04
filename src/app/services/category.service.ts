import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'categories';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private storageService: StorageService) {}

  getAll(): Category[] {
    return this.storageService.get<Category[]>(STORAGE_KEY) ?? [];
  }

  getById(id: string): Category | undefined {
    return this.getAll().find((category) => category.id === id);
  }

  create(category: Omit<Category, 'id' | 'createdAt'>): Category {
    const categories = this.getAll();
    const newCategory: Category = {
      ...category,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    categories.push(newCategory);
    this.storageService.set(STORAGE_KEY, categories);
    return newCategory;
  }

  update(id: string, changes: Omit<Category, 'id' | 'createdAt'>): Category | null {
    const categories = this.getAll();
    const index = categories.findIndex((category) => category.id === id);
    if (index === -1) {
      return null;
    }
    const updated: Category = {
      ...categories[index],
      ...changes,
    };
    categories[index] = updated;
    this.storageService.set(STORAGE_KEY, categories);
    return updated;
  }

  delete(id: string): boolean {
    const categories = this.getAll();
    const filtered = categories.filter((category) => category.id !== id);
    if (filtered.length === categories.length) {
      return false;
    }
    this.storageService.set(STORAGE_KEY, filtered);
    return true;
  }
}
