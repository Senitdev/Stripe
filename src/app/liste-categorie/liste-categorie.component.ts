import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CategorieComponent } from '../categorie/categorie.component';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-liste-categorie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste-categorie.component.html',
  styleUrl: './liste-categorie.component.css'
})
export class ListeCategorieComponent implements OnInit {
  constructor(private produitservice:ProduitService,private dialogue:MatDialog){}
  listeCategore:any;
  ngOnInit(): void {
  this.produitservice.getAllCatgorie().subscribe({
    next:data=>{
      this.listeCategore=data;
    },
    error:err=>{
      console.log(err);
    }
  })
  }
supprimer(id:number){
  const reponse=(confirm("Voulez vous simprimer "));
if(reponse==true){
return this.produitservice.deleteCategorie(id).subscribe({
  next:data=>{
    alert("Supprimé avec succès");
    this.produitservice.getAllCatgorie().subscribe({
      next:data=>{
        this.listeCategore=data;
      }
    })
  },error:err=>{
    alert(err.error.message);
  }
})
}
return null;
}
addCategorie(){
  const refDialog=this.dialogue.open(CategorieComponent,{ width:'400px'});
}
}
