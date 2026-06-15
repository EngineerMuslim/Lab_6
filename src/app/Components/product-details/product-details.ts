import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../Services/products';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html'
})
export class ProductDetailsComponent
{
  product:any;

  productService = inject(ProductsService);

  constructor(
    private activatedRoute: ActivatedRoute
  )
  {
  }

  ngOnInit()
  {
    let id = Number(
      this.activatedRoute.snapshot.paramMap.get('id')
    );

    this.product =
      this.productService.getProductByID(id);
  }
}