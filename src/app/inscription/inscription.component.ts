import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css'
})
export class InscriptionComponent implements OnInit{
  Errormessage:string=""
  constructor(private produitservice:ProduitService){

  }
  public formInscris=new FormGroup({
    prenom:new FormControl("",Validators.required),
    nom:new FormControl("",Validators.required),
    adresse:new FormControl("",Validators.required),
    mobile:new FormControl("",Validators.required),
    username:new FormControl("",Validators.required),
    password:new FormControl("",Validators.required),
    email:new FormControl(null,Validators.compose([ Validators.pattern(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)])),
    confirmpass:new FormControl("",Validators.required),
    statut:new FormControl("ACTIVE"),
  })
ngOnInit(): void {

}
inscrire(){
return this.produitservice.inscription(this.formInscris.value).subscribe({
  next:data=>{
    alert("Inscription effectuée avec succès");
    this.formInscris.reset({
      'prenom':'',
      'nom':'',
      'adresse':'',
      'mobile':'',
      'password':'',
      'confirmpass':'',
      'username':'',
    })
  },error:err=>{
    this.Errormessage=err.error.message;
  }
})
}
}
