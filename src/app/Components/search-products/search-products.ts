import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../Services/products';

@Component({
  selector: 'app-search-products',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-products.html'
})
export class SearchProducts {
  keyword: string = '';
  products: any[] = [];
  private productService = inject(ProductsService);

  search() {
    if (!this.keyword.trim()) return;
    this.productService.searchProducts(this.keyword).subscribe({
      next: (res: any) => this.products = res.products,
      error: (err) => console.error(err)
    });
  }
}
