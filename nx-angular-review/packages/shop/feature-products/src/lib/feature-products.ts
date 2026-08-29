import { Component } from '@angular/core';
import { ProductCard } from '@org/shop/shared-ui';
import { interval } from 'rxjs';
@Component({
  selector: 'lib-feature-products',
  standalone: true,
  template: `
    <h2>{{ heading }}</h2>

    <button (click)="refreshProducts()">
      Refresh
    </button>

    <p>{{ productCount }}</p>
  `,
  imports: [ProductCard],
})
export class FeatureProducts {
  heading = 'Products';

  productCount = 0;

  private unusedValue = 'never-used';

  ngOnInit(): void {
    interval(2000).subscribe(() => {
      this.productCount++;
    });
  }

  refreshProducts(): void {
    console.log('refresh products');
  }

  unsafeRender(): void {
    const element = document.querySelector('#products');

    if (element) {
      element.innerHTML = '<script>alert("xss")</script>';
    }
  }
}