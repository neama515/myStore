export interface IUser{
  name:string,
  email:string,
  role:string
}

export interface IUserRes{
  message:string,
  data:IUser[]
}
