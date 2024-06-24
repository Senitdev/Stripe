import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environnement } from '../environnement';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  urlProd="http://localhost:4200"
  idService:string="";
  loginActive="test1";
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
  getPanier(login:string,status:string){
    return this.http.get(this.url+"/panier/"+login+"/"+status);
  }
  supprimerPanier(idProduit:number){
 return this.http.delete(this.url+"/panier/"+idProduit);
  }
  miseAjourPanier(){
    const formData=new FormData();
     formData.append('login',this.loginActive);
    return this.http.post(this.url+"/panier/update",formData);
  }
  supprimerProduit(id:string){
  return this.http.delete(this.url+"/produit/"+id);
  }
  ajoutProduit(prod:FormData){
    return this.http.post(this.url+"/produit",prod);
  }
  ajoutCategore(categorie:any){
    return this.http.post(this.url+"/categorie",categorie);
  }
  getAllCatgorie(){
    return this.http.get(this.url+"/categorie");
  }
  deleteCategorie(id:number){
    return this.http.delete(this.url+"/categorie/"+id);
  }
  produitByCategore(categorie:string){
    return this.http.get(this.url+"/produit/categorie/"+categorie);
  }
  searchProduit(libelle:string){
    return this.http.get(this.url+"/produit/search/"+libelle);
  }
  promotion(produit:FormData){
    return this.http.post(this.url+"/produit/promo",produit);
  }
  inscription(user:any){
  return this.http.post(this.url+"/utilisateur",user);
  }
  getAllUser(){
return this.http.get(this.url+"/utilisateur");
  }
}
