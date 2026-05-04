import { Pipe, PipeTransform } from '@angular/core';
import { CategoryService } from '../services/category.service';

@Pipe({
  name: 'categoryColor',
  standalone: true,
})
export class CategoryColorPipe implements PipeTransform {
  constructor(private categoryService: CategoryService) {}

  transform(categoryId: string): string {
    const category = this.categoryService.getById(categoryId);
    return category ? category.color : '#94a3b8';
  }
}
