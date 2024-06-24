import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-liste-utilisateur',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste-utilisateur.component.html',
  styleUrl: './liste-utilisateur.component.css'
})
export class ListeUtilisateurComponent implements OnInit {
listeUser:any;
constructor(private produitservice:ProduitService){}
  ngOnInit(): void {
  this.produitservice.getAllUser().subscribe({
    next:data=>{
      this.listeUser=data;
  },
  error:err=>{
    console.log(err);
  }})
}
}
