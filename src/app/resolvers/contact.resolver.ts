import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { Contact } from '../models/contact.model';
import { ContactService } from '../services/contact.service';

export const contactResolver: ResolveFn<Contact | null> = (route) => {
  const contactService = inject(ContactService);
  const router = inject(Router);
  const id = route.paramMap.get('id');

  if (!id) {
    router.navigate(['/contacts']);
    return null;
  }

  const contact = contactService.getById(id);

  if (!contact) {
    router.navigate(['/contacts']);
    return null;
  }

  return contact;
};
