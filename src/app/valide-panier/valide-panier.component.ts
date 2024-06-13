import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialogClose } from '@angular/material/dialog';
import { loadStripe } from '@stripe/stripe-js';
import { environnement } from '../environnement';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-valide-panier',
  standalone: true,
  imports: [CommonModule,MatDialogClose],
  templateUrl: './valide-panier.component.html',
  styleUrl: './valide-panier.component.css'
})
export class ValidePanierComponent implements OnInit{
  constructor(private produitService:ProduitService,private http:HttpClient){}
  stripePromise=loadStripe(environnement.stripe);
  listePanier:any;
  filterProduit:any[]=[];
  montantTTc=0;
  qteTotal=0;
  ngOnInit(): void {
  this.produitService.getPanier(this.produitService.loginActive,"Encours").subscribe({
    next:data=>{
      this.listePanier=data;
      this.filterProduit=this.listePanier;
      //afficher le montant TTC du panier
      this.montant();
    },
    error:err=>{
      console.log(err);
    }
  })
 }
 updatePanier(){
  return this.produitService.miseAjourPanier();
}
 montant(){
  this.listePanier.forEach((element: any) => {
    this.montantTTc+=element.prix;
    this.qteTotal+=element.qte;
  });
  }

  async validerPaiement(){
    if(this.montantTTc>=10){
      const payment={
        name:'Iphone',
        currency:'USD',
        amount:this.montantTTc,
        description:"Paiement commande N°",
        quantity:1,
        client:this.produitService.loginActive,
        cancelUrl:'http://localhost:4200/cancel',
        successUrl:'http://localhost:4200/success'
      };
      const stripe=await this.stripePromise;
  //api call
  this.http.post(`${environnement.serverUl}/payment`,payment).subscribe(
    (data:any)=>{
      stripe?.redirectToCheckout({
        sessionId:data.id,
      });

    },
  );
    }

  }

  //Supprimer un objet du panier
  deleteProduit(idProd:number){
   // Actualise la base en cas de suppression multiple;

   //A modifier pour optimiser en se basant sur
   this.produitService.supprimerPanier(idProd).subscribe({
    next:data=>{
      this.montantTTc=0;
      alert("Produit supprimer avec succès");
     /* this.listePanier=this.filterProduit.filter(p=>p.id!=idProd);*/
     this.produitService.getPanier(this.produitService.loginActive,"Encours").subscribe({
      next:data=>{
        this.listePanier=data;
        this.montant();
      }
     });

    },
    error:err=>{
      console.log(err);
    }
   })


  }
}
