import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environnement } from '../environnement';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  idService:string="";
  loginActive="pape";
  qteCommande:number=0;
  listeProduitPanier:any;
  url=environnement.serverUl;
  constructor(private http:HttpClient) { }
  getAllProduit(){
    return this.http.get(this.url+"/produit");
  }
  getImage(id:number){
    return this.http.get(this.url+"/produit/load/"+id);
  }
  detailProduit(id:string){
return this.http.get(this.url+"/produit/"+id);
  }
  addPanier(prod:any){
    return this.http.post(this.url+"/panier",prod);
  }
  getPanier(login:string){
    return this.http.get(this.url+"/panier/"+login);
  }
  supprimerPanier(idProduit:number){
 return this.http.delete(this.url+"/panier/"+idProduit);
  }
  supprimerProduit(id:string){
  return this.http.delete(this.url+"/produit/"+id);
  }
  ajoutProduit(prod:FormData){
    return this.http.post(this.url+"/produit",prod);
  }
}
