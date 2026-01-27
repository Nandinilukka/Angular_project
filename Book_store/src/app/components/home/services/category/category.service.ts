import { Injectable } from '@angular/core';
import { Category } from '../../types/category';
import { categories } from '../../sampleData/categories';
import { HttpClient } from '@angular/common/http';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';
import { Observable } from 'rxjs/internal/Observable';

@Injectable()
export class CategoryService {
  constructor(private http: HttpClient) {}

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>('http://localhost:5001/productcategories');
  }
}
