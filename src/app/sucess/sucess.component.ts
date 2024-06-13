import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-sucess',
  standalone: true,
  imports: [],
  templateUrl: './sucess.component.html',
  styleUrl: './sucess.component.css'
})
export class SucessComponent implements OnInit {
constructor(private produitService:ProduitService){
}
message="";
ngOnInit():void{
 this.videPanier();
}
videPanier(){
  return  this.produitService.miseAjourPanier().subscribe({
    next:data=>{
      this.message="Paiement effectuée avec succès"
    }
  });
}
}
