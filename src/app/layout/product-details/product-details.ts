import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { environment } from '../../../environments/enviroment';
import { Product } from '../product-list/product/product';

@Component({
  selector: 'app-product-details',
  imports: [Product],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit{

constructor(private _activeRoute:ActivatedRoute,private _productService:ProductService,private _cdr:ChangeDetectorRef){}
staticURL=environment.staticFilesURL
myProduct!:IProduct
relatedProducts!:IProduct[]


ngOnInit(): void {
// const slug = this._activeRoute.snapshot.params['slug']//return undefined so its not safe
// const slug = this._activeRoute.snapshot.paramMap.get('slug')
// if(slug){
// console.log(slug);
// this._productService.getProductDetails(slug).subscribe({
//   next:res=>{
// this.myProduct=res.data
// this._cdr.detectChanges()
// console.log(this.myProduct);

//   }
// })
// this._productService.getRelatedProducts(slug).subscribe({
//   next:res=>{
// this.relatedProducts=res.data
// this._cdr.detectChanges()
// console.log(this.relatedProducts);

//   }
// })
// }

this._activeRoute.paramMap.subscribe(value=>{
  const slug=value.get('slug')
  if(slug){









this._productService.getProductDetails(slug).subscribe({
  next:res=>{
this.myProduct=res.data
this._cdr.detectChanges()
console.log(this.myProduct);

  }
})




this._productService.getRelatedProducts(slug).subscribe({
  next:res=>{
this.relatedProducts=res.data
this._cdr.detectChanges()
console.log(this.relatedProducts);

  }
})











  }
})


}


}
