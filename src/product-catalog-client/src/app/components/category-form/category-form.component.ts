import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Category } from '../../models/product.model';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css'
})
export class CategoryFormComponent {
  // Tells the page a category was added, so the products form reloads its list
  @Output() saved = new EventEmitter<Category>();

  @ViewChild('f') form?: NgForm;

  categoryName = '';
  // Error from the API (e.g. duplicate name), shown under the field
  serverError = '';
  successMessage = '';

  constructor(private categoryService: CategoryService) {}

  save(): void {
    this.serverError = '';
    this.successMessage = '';

    if (this.form?.invalid) {
      this.form.control.markAllAsTouched();
      return;
    }

    const name = this.categoryName.trim();
    this.categoryService.create(name).subscribe({
      next: (category) => {
        this.successMessage = `✅ تمت إضافة الفئة «${category.categoryName}».`;
        this.categoryName = '';
        this.resetFormState();
        this.saved.emit(category);
      },
      error: (err: HttpErrorResponse) => {
        this.serverError = err.status === 409
          ? `⚠️ الفئة «${name}» موجودة من قبل.`
          : 'تعذّر إضافة الفئة.';
      }
    });
  }

  cancel(): void {
    this.categoryName = '';
    this.serverError = '';
    this.successMessage = '';
    this.resetFormState();
  }

  // Typing again hides the old API error
  clearServerError(): void {
    this.serverError = '';
  }

  private resetFormState(): void {
    this.form?.control.markAsPristine();
    this.form?.control.markAsUntouched();
  }
}
