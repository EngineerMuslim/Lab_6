import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; 
import { Observable } from 'rxjs';
import { Product } from '../Models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private baseUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {} 

  getAllProducts(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  getProductByID(prodID: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${prodID}`);
  }
  // searchProducts(keyword: string): Observable<any> {
  //   return this.http.get(`${this.baseUrl}/search?q=${keyword}`);
  // }
searchProducts(keyword: string): Observable<any> {
  return this.http.get(`https://dummyjson.com/products/search?q=${keyword}`);
}
}

// import { Injectable } from '@angular/core';
// import { Product } from '../Models/product.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class ProductsService {

//   products: Product[] = [
//     {
//       id:1,
//       name:'Laptop',
//       price:20000,
//       quantity:10,
//       imgUrl:'https://tse2.mm.bing.net/th/id/OIP.xc3VPrHAf1glk5l_GSbvKQHaF2?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
//       categoryId:1
//     },
//     {
//       id:2,
//       name:'Mobile',
//       price:10000,
//       quantity:5,
//       imgUrl:'https://tse1.mm.bing.net/th/id/OIP.TK4A8eAseScAIuT8RY80mAHaHa?r=0&w=896&h=896&rs=1&pid=ImgDetMain&o=7&rm=3',
//       categoryId:1
//     },
//     {
//       id:3,
//       name:'Keyboard',
//       price:500,
//       quantity:15,
//       imgUrl:'https://tse1.mm.bing.net/th/id/OIP.Q7l345KAm2H1m67n-S2X6QHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
//       categoryId:2
//     }
//   ];

//   constructor() { }

//   getProductsByCatID(catID:number):Product[]
//   {
//     return this.products.filter(
//       p => p.categoryId == catID
//     );
//   }

//   getProductByID(prodID:number):Product | undefined
//   {
//     return this.products.find(
//       p => p.id == prodID
//     );
//   }

//   getAllProducts():Product[]
//   {
//     return this.products;
//   }
// }
