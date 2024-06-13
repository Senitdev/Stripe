import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-categorie',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './categorie.component.html',
  styleUrl: './categorie.component.css'
})
export class CategorieComponent implements OnInit{
  constructor(private produitservcie:ProduitService){}
  formCategorie=new FormGroup({
    libelle:new FormControl("",Validators.required),
    icone:new FormControl("",Validators.required)
  })
ngOnInit(): void {

}
addCategorie(){
  return this.produitservcie.ajoutCategore(this.formCategorie.value).subscribe({
    next:data=>{
      alert("Catégorie enregistré avec succès")
      this.formCategorie.reset({
        'libelle':'',
        'icone':'',
      });
    },
    error:err=>{
      alert(err.error.message);
    }
  })
}

}
