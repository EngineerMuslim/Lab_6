import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../Services/products'; 
import { Product } from '../../Models/product.model';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  keyword: string = ''; 
  private productService = inject(ProductsService);


  ngOnInit() {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.productService.getAllProducts().subscribe({
      next: (res: any) => {
        const formattedProducts = res.products.map((p: any) => ({
          id: p.id,
          name: p.title,
          price: p.price,
          quantity: p.stock,
          imgUrl: p.thumbnail,
          categoryId: 0
        }));
        this.products.set(formattedProducts);
      },
      error: (err) => console.error('Error loading products', err)
    });
  }

  search() {
    if (!this.keyword.trim()) {
      this.loadAllProducts();
      return;
    }
    this.productService.searchProducts(this.keyword).subscribe({
      next: (res: any) => {
        const formatted = res.products.map((p: any) => ({
           id: p.id, name: p.title, price: p.price, 
           quantity: p.stock, imgUrl: p.thumbnail, categoryId: 0
        }));
        this.products.set(formatted);
      }
    });
  }}