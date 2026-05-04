import { AbstractControl, ValidationErrors } from '@angular/forms';

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;

  if (!value) {
    return null;
  }

  const phoneRegex = /^[+]?[\d\s\-().]{6,20}$/;

  if (!phoneRegex.test(value)) {
    return { invalidPhone: true };
  }

  return null;
}
