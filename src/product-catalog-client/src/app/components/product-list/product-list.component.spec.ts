import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ProductListComponent } from './product-list.component';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the number of products next to the title', () => {
    const products = [1, 2, 3].map((id) => ({
      productId: id, productName: `Product ${id}`, price: 10, stock: 50, categoryId: 1
    }));
    TestBed.inject(HttpTestingController).expectOne((r) => r.method === 'GET').flush(products);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h2').textContent).toContain('(3)');
  });

  it('should not show a count while loading or when there are no products', () => {
    expect(fixture.nativeElement.querySelector('.product-count')).toBeNull();

    TestBed.inject(HttpTestingController).expectOne((r) => r.method === 'GET').flush([]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.product-count')).toBeNull();
  });
});
