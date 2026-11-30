import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { CategoryFormComponent } from './category-form.component';

describe('CategoryFormComponent', () => {
  let component: CategoryFormComponent;
  let fixture: ComponentFixture<CategoryFormComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryFormComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoryFormComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not call the API when the name is empty', () => {
    component.save();
    http.expectNone('http://localhost:5233/api/categories');
  });

  it('posts the trimmed name and emits saved', async () => {
    let emitted = false;
    component.saved.subscribe(() => (emitted = true));
    component.categoryName = '  Toys  ';
    fixture.detectChanges();
    await fixture.whenStable();

    component.save();
    const req = http.expectOne('http://localhost:5233/api/categories');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ categoryName: 'Toys' });
    req.flush({ categoryId: 4, categoryName: 'Toys' });

    expect(emitted).toBeTrue();
    expect(component.categoryName).toBe('');
  });

  it('shows a duplicate message on 409', async () => {
    component.categoryName = 'Books';
    fixture.detectChanges();
    await fixture.whenStable();

    component.save();
    http.expectOne('http://localhost:5233/api/categories')
      .flush({ title: 'Category already exists.' }, { status: 409, statusText: 'Conflict' });

    expect(component.serverError).toContain('موجودة من قبل');
  });
});
