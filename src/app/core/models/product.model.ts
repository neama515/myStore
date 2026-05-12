export interface IProduct{

_id:string,
name:string,
desc:string,
imgURL:string,
price:number,
stock:number,
slug:string


}

export interface IProductsRes{

message:string,
data:IProduct[]


}
export interface IProductRes{

message:string,
data:IProduct


}

