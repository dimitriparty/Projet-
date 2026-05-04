import { Injectable } from '@angular/core';
import { Contact } from '../models/contact.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'contacts';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  constructor(private storageService: StorageService) {}

  getAll(): Contact[] {
    return this.storageService.get<Contact[]>(STORAGE_KEY) ?? [];
  }

  getById(id: string): Contact | undefined {
    return this.getAll().find((contact) => contact.id === id);
  }

  create(contact: Omit<Contact, 'id' | 'createdAt' | 'updatedAt' | 'favorite'>): Contact {
    const contacts = this.getAll();
    const now = new Date().toISOString();
    const newContact: Contact = {
      ...contact,
      id: crypto.randomUUID(),
      favorite: false,
      createdAt: now,
      updatedAt: now,
    };
    contacts.push(newContact);
    this.storageService.set(STORAGE_KEY, contacts);
    return newContact;
  }

  update(id: string, changes: Omit<Contact, 'id' | 'createdAt' | 'updatedAt' | 'favorite'>): Contact | null {
    const contacts = this.getAll();
    const index = contacts.findIndex((contact) => contact.id === id);
    if (index === -1) {
      return null;
    }
    const updated: Contact = {
      ...contacts[index],
      ...changes,
      updatedAt: new Date().toISOString(),
    };
    contacts[index] = updated;
    this.storageService.set(STORAGE_KEY, contacts);
    return updated;
  }

  delete(id: string): boolean {
    const contacts = this.getAll();
    const filtered = contacts.filter((contact) => contact.id !== id);
    if (filtered.length === contacts.length) {
      return false;
    }
    this.storageService.set(STORAGE_KEY, filtered);
    return true;
  }

  toggleFavorite(id: string): Contact | null {  
    const contacts = this.getAll();
    const index = contacts.findIndex((contact) => contact.id === id);
    if (index === -1) {
      return null;
    }
    contacts[index] = {
      ...contacts[index],
      favorite: !contacts[index].favorite,
      updatedAt: new Date().toISOString(),
    };
    this.storageService.set(STORAGE_KEY, contacts);
    return contacts[index];
  }

  getFavorites(): Contact[] {
    return this.getAll().filter((contact) => contact.favorite);
  }

  getByCategory(categoryId: string): Contact[] {
    return this.getAll().filter((contact) => contact.categoryId === categoryId);
  }

  filterByName(search: string): Contact[] {
    const lower = search.toLowerCase();
    return this.getAll().filter(
      (contact) =>
        contact.firstName.toLowerCase().includes(lower) ||
        contact.lastName.toLowerCase().includes(lower)
    );
  }

  sort(contacts: Contact[], field: keyof Contact, direction: 'asc' | 'desc'): Contact[] {
    return [...contacts].sort((a, b) => {
      const valA = a[field];
      const valB = b[field];
      if (valA < valB) {
        return direction === 'asc' ? -1 : 1;
      }
      if (valA > valB) {
        return direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }
}
