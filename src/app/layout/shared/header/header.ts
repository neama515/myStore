import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {


constructor(private _authService:AuthService,private _router: Router){

}
userName=''


ngOnInit(): void {
this._authService.getUserStatus().subscribe({
  next:data=>{
    if(data){
      this.userName=data.name
    }else{
      this.userName=''
    }
  }
})
}

logout() {
  this._authService.logout();

  this._router.navigate(['/login']).then(() => {
    window.location.reload();
  });
}

}
