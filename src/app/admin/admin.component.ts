import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { AjoutProduitComponent } from '../ajout-produit/ajout-produit.component';
import { PromoComponent } from '../promo/promo.component';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,MatPaginatorModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {

  listProduit:any;
  public array: any;
  pageEvent:any;
  public pageSize = 10;
  public currentPage = 0;
  public totalSize = 0;
constructor(private produitService:ProduitService,private dialogue:MatDialog,private route:Router){}
@ViewChild(MatPaginator) paginator!: MatPaginator;
  ngOnInit(): void {
  this.produitService.getAllProduit().subscribe((response) => {
    this.listProduit = response;
    this.listProduit.paginator = this.paginator;
    this.array = response;
    this.totalSize = this.array.length;
    this.iterator();
  });
 }
 deleProduit(id:string){
if(confirm('Etes vous sür de supprimer ce produit ?')){
this.produitService.supprimerProduit(id).subscribe({
  next:data=>{
    alert("Produit supprimer avec succès");
    this.produitService.getAllProduit().subscribe((response) => {
      this.listProduit = response;
      this.listProduit.paginator = this.paginator;
      this.array = response;
      this.totalSize = this.array.length;
      this.iterator();
    });
  }
})
}
 }
 updateProduit(id:string){

 }
 addProduit(){
const refDialogue=this.dialogue.open(AjoutProduitComponent,{ width:'700px',height:'70%'});
refDialogue.afterClosed().subscribe(result => {
  if(result==true){
    this.produitService.getAllProduit().subscribe((response) => {
      this.listProduit = response;
      this.listProduit.paginator = this.paginator;
      this.array = response;
      this.totalSize = this.array.length;
      this.iterator();
    });
  }
});
 }
 boutique() {
this.route.navigateByUrl("/produit");
  }
  public handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }
  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.array.slice(start, end);
    this.listProduit = part;
  }
  promo(id:string){
    this.produitService.idService=id;
    const ref=this.dialogue.open(PromoComponent,{ height: '40%',
      width: '520px'});
      ref.afterClosed().subscribe(result => {
        if(result==true){
          this.produitService.getAllProduit().subscribe((response) => {
            this.listProduit = response;
            this.listProduit.paginator = this.paginator;
            this.array = response;
            this.totalSize = this.array.length;
            this.iterator();
          });
        }
      });
  }
}
