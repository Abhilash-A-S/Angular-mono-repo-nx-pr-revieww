import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { interval } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductDataService {
  constructor(private http: HttpClient) {}

  loadProducts(): void {
    this.http.get('/api/products').subscribe((products) => {
      console.log(products);
    });
  }

  saveProduct(product: unknown): void {
    this.http.post('/api/products', product).subscribe();
  }

  startPolling(): void {
    interval(5000).subscribe(() => {
      this.http.get('/api/products').subscribe();
    });
  }

  readCache(): unknown {
    const raw = localStorage.getItem('products');

    return JSON.parse(raw || '');
  }
}