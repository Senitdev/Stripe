import { CommonModule } from '@angular/common';
import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthentificationService } from '../service/authentification.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,RouterLink,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{
  slogin=""
  pass=""
  constructor(private authentifier:AuthentificationService){}
  public formLogin:any=new FormGroup({
    login:new FormControl<string>("",Validators.required),
    password:new FormControl<string |  null>("",Validators.required)
  })
ngOnInit(): void {

}
sloger(){
  const logform:any=new FormData();
  logform.append('username',"pape");
  logform.append('password',this.formLogin.value.password);
if(this.formLogin.value.login==""){
  this.slogin="Veuillez remplir le login";
}else{
  this.slogin=""
}
if(this.formLogin.value.password==""){
  this.pass="Veuillez remplir le mot de passe";
}else{
  this.pass=""
}
const donneFiltre=["acces-token","{","",":","}",""];
let i:number;
let myString;
let jwttokenformat:string;
let role:string;
 let body=new URLSearchParams;
 let curentDate=new Date();
 let mondateformat:string;
 body.set('username',this.formLogin.value.login);
 body.set('password',this.formLogin.value.password);
 let options = {
   headers: new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded')
};
this.authentifier.seConnecter(body.toString(),options).subscribe({
  next:data=>{
    myString=JSON.stringify(data);
    jwttokenformat=(myString.substring(myString.indexOf("acces-token")+14,myString.length-2));
    role=(myString.substring(myString.indexOf(" role")+10,19));
    mondateformat=(myString.substring(myString.indexOf(" expire")+12,30));
    let date=mondateformat.substring(0,10)
    let time=mondateformat.substring(11,16)
    localStorage.setItem("token",jwttokenformat);
    localStorage.setItem("time",time);
    localStorage.setItem("date",date);
  },
  error:err=>{
    console.log(err);
  }

})
}

}
