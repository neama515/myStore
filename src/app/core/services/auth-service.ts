import { Injectable } from '@angular/core';
import { ILogin, ILoginRes, ITokenDecoded } from '../models/auth.model';
import { environment } from '../../../environments/enviroment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import {jwtDecode} from 'jwt-decode'
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
private apiURL=environment.apiURL+'auth/'

constructor(private _http:HttpClient,private _router:Router){}

private userData=new BehaviorSubject<ITokenDecoded | null>(null)

login(data:ILogin){
return this._http.post<ILoginRes>(this.apiURL+'login',data).pipe(tap(res=>{

console.log(this.decodeToken(res.data));
const role =this.decodeToken(res.data).role
if(role==='admin'){
  this._router.navigate(['/dashboard'])
}else{
  this._router.navigate(['/home'])
}


this.getLoggedUser(res.data)
this.storeToken(res.data)


}))}

getUserStatus(){
  return this.userData.asObservable()
}

private getLoggedUser(token:string){
const decoded = this.decodeToken(token)
this.userData.next(decoded)
}



private tokenStorageKey='token'
private storeToken(token:string){
localStorage.setItem(this.tokenStorageKey,token)

}

private decodeToken(token:string){
 return jwtDecode<ITokenDecoded>(token)
}



logout(){
this.clearToken()
this.userData.next(null)
}


private clearToken(){
  localStorage.removeItem(this.tokenStorageKey)
}


private getTokenFromLocalStorage(){
  return localStorage.getItem(this.tokenStorageKey)
}


checkIfLoggedIn(){
  const token =this.getTokenFromLocalStorage()
  if(token){
    const decode=this.decodeToken(token)
    const exp=decode.exp * 1000
    console.log(exp);
    console.log(Date.now());
if(Date.now()<exp){
  this.userData.next(decode)
}else{
  this.logout()}
    // this.getLoggedUser(token)
  }else{
    this.userData.next(null)
  }
}
checkIfLoggedInAndReturnRole(){
  const token =this.getTokenFromLocalStorage()
  if(token){
    const decode=this.decodeToken(token)
    const exp=decode.exp * 1000
    console.log(exp);
    console.log(Date.now());
if(Date.now()<exp){
  return decode.role
}
  }
  return null
}
checkIfLoggedInAndReturnToken(){
  const token =this.getTokenFromLocalStorage()
  if(token){
    const decode=this.decodeToken(token)
    const exp=decode.exp * 1000
    console.log(exp);
    console.log(Date.now());
if(Date.now()<exp){
  return token
}
  }
  return null
}

}


