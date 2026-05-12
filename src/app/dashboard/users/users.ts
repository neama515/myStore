import { IUser } from '../../core/models/user.model';
import { UserService } from './../../core/services/user-service';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {

private _userService=inject(UserService)
users!:IUser[]
ngOnInit(): void {
this._userService.getUsers()?.subscribe({
  next:res=>{
    this.users=res.data
    console.log(this.users);

  }
})
}

}
