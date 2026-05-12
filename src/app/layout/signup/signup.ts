import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ICanComponentDeactivate } from '../../core/models/canDeactivate.model';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements ICanComponentDeactivate{
CanDeactivate(){
if(this.signup.dirty){
  return confirm('Are you sure you want leave without signup?')
}
return true
}
signup=new FormGroup({
  name:new FormControl(''),
  email:new FormControl(''),
  password:new FormControl('')
})
onSubmit(){
  this.signup.markAsPristine()
}
}
