export interface ILogin{
email:string,
password:string
}
export interface ILoginRes{
data:string,
token:string
}

export interface ITokenDecoded{
  id:string,role:string,name:string,iat:number,exp:number
}
