import { AuthService } from './../../core/services/auth-service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-account',
  imports: [],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit{




  constructor(private _authService: AuthService) {}
user: any;

ngOnInit() {
  this._authService.getUserStatus().subscribe(user => {
    this.user = user;
    console.log(this.user);

  });
}
}
