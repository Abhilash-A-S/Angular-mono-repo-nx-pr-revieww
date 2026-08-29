import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>{{ title }}</h1>

    <button (click)="loadProducts()">
      Load Products
    </button>

    <div id="unsafe-box"></div>
  `,
})
export class App {
  title = 'Nx Shop';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    console.log('shop started');

    setInterval(() => {
      console.log('shop timer');
    }, 1000);

    const userId: any = '10';

    if (userId == 10) {
      console.log('matched');
    }
  }

  loadProducts(): void {
    this.http.get('/api/products').subscribe((products) => {
      console.log(products);
    });
  }

  unsafeDom(): void {
    const element = document.getElementById('unsafe-box');

    if (element) {
      element.innerHTML = '<img src=x onerror=alert(1)>';
    }
  }
}