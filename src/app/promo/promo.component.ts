import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogActions, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-promo',
  standalone: true,
  imports: [MatDialogContent,MatDialogActions,MatIcon,ReactiveFormsModule,MatDialogClose],
  templateUrl: './promo.component.html',
  styleUrl: './promo.component.css'
})
export class PromoComponent implements OnInit {
   constructor(private produitService:ProduitService){}
   id=this.produitService.idService;
   prod:any;
  ngOnInit(): void {
 this.produitService.detailProduit(this.id).subscribe({next:data=>{this.prod=data}});
  }
  public formpromo=new FormGroup({
    id:new FormControl(this.id,Validators.required),
    promo:new FormControl("",Validators.required)
  })
  validePromo(){
    const dataForm:any=new FormData();
   dataForm.append('id',this.id);
   dataForm.append('prixpromo',this.formpromo.value.promo);
   return this.produitService.promotion(dataForm).subscribe({
    next:data=>{
      alert("Mise en promotion avec succès");
    },
    error:err=>{
      alert(err.error);
    }
   })
  }
}
