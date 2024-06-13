import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { DetailProduitsComponent } from '../detail-produits/detail-produits.component';
import { HistoriqueCommandeComponent } from '../historique-commande/historique-commande.component';
import { ProduitService } from '../service/produit.service';
import { ValidePanierComponent } from '../valide-panier/valide-panier.component';

@Component({
  selector: 'app-liste-produit',
  standalone: true,
  imports: [CommonModule,MatIconModule,FormsModule],
  templateUrl: './liste-produit.component.html',
  styleUrl: './liste-produit.component.css'
})
export class ListeProduitComponent implements OnInit{
  searchKey:string="";
  ListeSideMenu:any;
ListeProd:any;
 qtePanier=10;
Image=this.produitService.url+"/produit/load/";
constructor(private produitService:ProduitService,public dialog:MatDialog,private router:Router){}
login=this.produitService.loginActive;
  ngOnInit(): void {
 this.produitService.getAllProduit().subscribe({
  next:data=>{
    this.ListeProd=data;
  },
  error:err=>{
    console.log(err.error.message);

  }
 });
 this.produitService.getAllCatgorie().subscribe({
  next:response=>{
    this.ListeSideMenu=response;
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
      width: '500px', height:'50%'
  });
  }
 GetProduitParCategorie(categore:string){
 this.produitService.produitByCategore(categore).subscribe({
  next:data=>{
  this.ListeProd=data;
 },
 error:err=>{
  console.log(err);
 }
})}
chercheProduit(libelle:string){
  if(libelle!=""){
    this.produitService.searchProduit(libelle).subscribe({
      next:data=>{
        this.ListeProd=data;
      },error:err=>{
        console.log(err);
      }
    })
  }
}
afficheHistorique() {
  if(this.produitService.loginActive.length<1){
  return this.router.navigateByUrl("/login");
  }else{
    //return this.router.navigateByUrl("/historique/"+this.produitService.loginActive)
  const openDialogue=this.dialog.open(HistoriqueCommandeComponent,{width:'700px',height:'25%'});
   return null;
  }

  }

}
