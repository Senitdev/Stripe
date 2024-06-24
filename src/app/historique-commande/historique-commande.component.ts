import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialogClose } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-historique-commande',
  standalone: true,
  imports: [CommonModule,MatDialogClose],
  templateUrl: './historique-commande.component.html',
  styleUrl: './historique-commande.component.css'
})
export class HistoriqueCommandeComponent implements OnInit {
constructor(private activeRoute:ActivatedRoute, private produitServe:ProduitService){}
ListePanier:any;
ngOnInit(): void {
  const login=this.produitServe.loginActive;
 this.produitServe.getPanier(login,"valide").subscribe({
  next:data=>{
  this.ListePanier=data;
  },
  error:err=>{
    console.log(err);
  }
 })

}
}
