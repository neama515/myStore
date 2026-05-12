import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/enviroment';
import { IUserRes } from '../models/user.model';
import { AuthService } from './auth-service';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {

constructor(private _http:HttpClient,private _auth:AuthService){}
private apiURL=environment.apiURL + 'user'

getUsers(){
  return this._http.get<IUserRes>(this.apiURL)
}

// getUsers(){

//   const token=this._auth.checkIfLoggedInAndReturnToken()
//   if(token){
//     const headers = new HttpHeaders({Authorization:`Bearer ${token}`})
//   return this._http.get<IUserRes>(this.apiURL,{headers})
// }
// return null
// }

}
