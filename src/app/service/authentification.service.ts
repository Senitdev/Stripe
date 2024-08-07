import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environnement } from '../environnement';

@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {

  constructor(private http:HttpClient) { }
  seConnecter(data:any,option:any){
    return this.http.post(environnement.serverUl+"/auth/login",data,option);
  }
}
