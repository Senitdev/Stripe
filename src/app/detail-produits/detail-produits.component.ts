import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-detail-produits',
  standalone: true,
  imports: [MatDialogContent,MatButton,MatDialogClose],
  templateUrl: './detail-produits.component.html',
  styleUrl: './detail-produits.component.css'
})
export class DetailProduitsComponent implements OnInit {
  constructor(private produitService:ProduitService,private route:Router){}
produit:any;
id:string=this.produitService.idService;
Image=this.produitService.url+"/produit/load/";
ngOnInit(): void {
  this.produitService.detailProduit(this.id).subscribe({
    next:data=>{
    this.produit=data;
    },
    error:err=>{
      console.log(err);
    }
  })
}
//Formulaire pour remplir le panier
public FormPanier=new FormGroup({
  idProduit:new FormControl(this.id,Validators.required),
  qte:new FormControl("", Validators.required),
  libelleProduit:new FormControl("",Validators.required),
  prix:new FormControl("",Validators.required),
  login:new FormControl("",Validators.required),
  statut:new FormControl("",Validators.required)
}
)
ajouterPanier(){

  this.FormPanier.value.libelleProduit=this.produit.libelle;
  this.FormPanier.value.qte="1";
  if(this.produit.prixpromo>1){
    this.FormPanier.value.prix=this.produit.prixpromo;
  }else{
    this.FormPanier.value.prix=this.produit.prix;
  }
  this.FormPanier.value.login=this.produitService.loginActive;
  this.FormPanier.value.statut="Encours"
  this.produitService.addPanier(this.FormPanier.value).subscribe({
  next:data=>{
    alert("Produit ajouter au panier");
  },
  error:err=>{
    console.log(err);
  }
})
}

}
