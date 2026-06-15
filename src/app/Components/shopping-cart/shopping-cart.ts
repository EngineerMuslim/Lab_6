import { Component } from '@angular/core';
import { Product } from '../../Models/product.model';
import { ProductsService } from '../../Services/products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.html'
})
export class ShoppingCartComponent
{
  products: Product[] = [];

  constructor(
    private productService: ProductsService,
    private router: Router
  )
  {
  }
ngOnInit() {
 this.productService.getAllProducts().subscribe((data: any) => {
  this.products = data.products;
});
}

  showDetails(id:number)
  {
    this.router.navigate(['products', id])
      .then(() =>
      {
        console.log('Navigation Completed');
      });
  }
}