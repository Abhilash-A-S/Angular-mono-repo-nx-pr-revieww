

import { Component, Input } from '@angular/core';

@Component({
  selector: 'shop-product-card',
  standalone: true,
  template: `
    <article>
      <h3>{{ title }}</h3>

      <div [innerHTML]="description"></div>

      <button (click)="selectProduct()">
        Select
      </button>
    </article>
  `,
})
export class ProductCard {
  @Input() title = '';

  @Input() description = '';

  private unusedDebugValue = 123;

  selectProduct(): void {
    console.log('product selected');
  }
}