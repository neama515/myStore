import {  IProductRes } from './../models/product.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/enviroment';
import {  IProductsRes } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

constructor(private _http:HttpClient){}

private apiURL = environment.apiURL + 'product'
getProducts(){
return this._http.get<IProductsRes>(this.apiURL)

}
getProductDetails(slug:string){
return this._http.get<IProductRes>(this.apiURL+'/'+slug)

}
getRelatedProducts(slug:string){
return this._http.get<IProductsRes>(this.apiURL+'/related/'+slug)

}



}
