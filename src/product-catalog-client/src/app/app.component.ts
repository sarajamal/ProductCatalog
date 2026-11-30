import { Component, ViewChild } from '@angular/core';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { CategoryFormComponent } from './components/category-form/category-form.component';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, ProductFormComponent, CategoryFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Product Catalog';
  selectedProduct: Product | null = null;

  @ViewChild(ProductListComponent) productList!: ProductListComponent;
  @ViewChild(ProductFormComponent) productForm!: ProductFormComponent;

  onEdit(product: Product): void {
    this.selectedProduct = product;
  }

  onSaved(): void {
    this.selectedProduct = null;
    this.productList.load();
  }

  onCancelled(): void {
    this.selectedProduct = null;
  }

  // A new category was added: refresh the category dropdown in the products form
  onCategorySaved(): void {
    this.productForm.loadCategories();
  }
}
