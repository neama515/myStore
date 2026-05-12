import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, MaybeAsync, RedirectCommand, Resolve, Router, RouterStateSnapshot } from '@angular/router';
import { IProduct, IProductRes } from '../models/product.model';
import { ProductService } from '../services/product-service';
import { catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductDetailsResolver implements Resolve<IProductRes | null>{

  constructor(private _productService:ProductService,private _router:Router){}


resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<IProductRes | RedirectCommand | null> {
  const slug = route.paramMap.get('slug')
if(!slug){
  this._router.navigate(['/products'])
  return of(null)
}

return this._productService.getProductDetails(slug).pipe(catchError(err=>{
  this._router.navigate(['/products'])
    return of(null)

}))
}


}
