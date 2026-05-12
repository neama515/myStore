import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { Product } from "./product/product";

@Component({
  selector: 'app-product-list',
  imports: [Product],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit{


constructor(private _productService:ProductService,private _cdr:ChangeDetectorRef){}
myProducts!:IProduct[]
ngOnInit(): void {
  this._productService.getProducts().subscribe(
    {next : res=>{
      this.myProducts=res.data
      this._cdr.detectChanges()
      console.log(this.myProducts);

    }}
  )
}


}
