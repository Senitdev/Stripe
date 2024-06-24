import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{
  slogin:string=""
  pass:string=""
  constructor(){}
  public formLogin=new FormGroup({
    login:new FormControl("",Validators.required),
    password:new FormControl("",Validators.required)
  })
ngOnInit(): void {

}
sloger(){
if(this.formLogin.value.login==""){
  this.slogin="Veuillez remplir le login";
}else{
  this.slogin=""
}
if(this.formLogin.value.password==""){
  this.pass="Veuillez remplir le mot de passe"
}else{
  this.pass=""
}
}
}
