import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogClose } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-ajout-produit',
  standalone: true,
  imports: [ReactiveFormsModule,MatDialogClose,CommonModule],
  templateUrl: './ajout-produit.component.html',
  styleUrl: './ajout-produit.component.css'
})
export class AjoutProduitComponent implements OnInit {
  listeCategorie:any;
  constructor(private produitService:ProduitService,private http:HttpClient,private route:Router){}
  ngOnInit(): void {
    this.produitService.getAllCatgorie().subscribe({
      next:response=>{
        this.listeCategorie=response;
      }
    })
  }
  public formProduit=new FormGroup({
    libelle:new FormControl("",Validators.required),
    description:new FormControl("",Validators.required),
    qte:new FormControl("",Validators.required),
    prix:new FormControl("",Validators.required),
    categorie:new FormControl("",Validators.required)
  })
  message:string="";
  currentFile?:File;
  onSelectFile(event:any):void{
    const file:File=event.target.files[0];
    if(file.size>(1024*1024)){
      this.message="Le fichier est trop lourd";
    }
      else{
        this.currentFile=event.target.files.item(0);
      }
    }
    sendFile(){
        if (this.currentFile) {
          if(this.currentFile.size>(1024*1024)){
            this.message="Le fichier est trop lourd";
          }
          else{
         const dataForm:any=new FormData();
            dataForm.append('file',this.currentFile);
            dataForm.append('libelle',this.formProduit.value.libelle);
            dataForm.append('description',this.formProduit.value.description);
            dataForm.append('qte',this.formProduit.value.qte);
            dataForm.append('prix',this.formProduit.value.prix);
            dataForm.append('categorie',this.formProduit.value.categorie);
            this.http.post(this.produitService.url+"/produit",dataForm).subscribe({
              next:data=>{
                alert("Produit ajouté avec succès");

              },
              error:err=>{
                console.log(err);
              }
            })
          }
}
    }

  }
