import { Component } from '@angular/core';
import { AuthService } from '../core/services/auth-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email, submit } from '@angular/forms/signals';
import { ILogin } from '../core/models/auth.model';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {


constructor(private _authService:AuthService){}

loginForm=new FormGroup({
  email:new FormControl('',Validators.required),
  password:new FormControl('',Validators.required)
})


onSubmit(){
  console.log("submit");

  if(this.loginForm.valid){
  this._authService.login(this.loginForm.value as ILogin).subscribe({
    next:res=>{
      console.log(res);

    }
  })
}
}

}
