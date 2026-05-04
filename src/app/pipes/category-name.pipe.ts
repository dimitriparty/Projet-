import { Pipe, PipeTransform } from '@angular/core';
import { CategoryService } from '../services/category.service';

@Pipe({
  name: 'categoryName',
  standalone: true,
})
export class CategoryNamePipe implements PipeTransform {
  constructor(private categoryService: CategoryService) {}

  transform(categoryId: string): string {
    const category = this.categoryService.getById(categoryId);
    return category ? category.name : 'Sans catégorie';
  }
}
