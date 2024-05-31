import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { DetailProduitsComponent } from '../detail-produits/detail-produits.component';
import { ProduitService } from '../service/produit.service';
import { ValidePanierComponent } from '../valide-panier/valide-panier.component';
@Component({
  selector: 'app-liste-produit',
  standalone: true,
  imports: [CommonModule,MatIconModule],
  templateUrl: './liste-produit.component.html',
  styleUrl: './liste-produit.component.css'
})
export class ListeProduitComponent implements OnInit{

ListeProd:any;
Image=this.produitService.url+"/produit/load/";
constructor(private produitService:ProduitService,public dialog:MatDialog){}
  ngOnInit(): void {
 this.produitService.getAllProduit().subscribe({
  next:data=>{
    this.ListeProd=data;
  },
  error:err=>{
    console.log(err);
  }
 })
}
details(id:string) {
  this.produitService.idService=id;
  const dialogRef = this.dialog.open(DetailProduitsComponent,{
    width: '500px',
});
  }
  afficherPanier(){
    this.produitService.loginActive;
    const dialogRef = this.dialog.open(ValidePanierComponent,{
      width: '500px',
  });
  }

}
