import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { MatCard, MatCardActions, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { loadStripe } from '@stripe/stripe-js';
import { environnement } from '../environnement';
@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [MatCard,MatCardActions,MatCardHeader,MatCardTitle],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent {
  constructor(private http:HttpClient){}
  stripePromise=loadStripe(environnement.stripe);

async pay():Promise<void> {
  //On crée l'objet de paiement
  const payment={
    name:'Iphone',
    currency:'USD',
    amount:3500,
    quantity:2,
    cancelUrl:'http://localhost:4200/cancel',
    successUrl:'http://localhost:4200/success'
  };
  const stripe=await this.stripePromise;
  //api call
  this.http.post(`${environnement.serverUl}/payment`,payment).subscribe(
    (data:any)=>{
      stripe?.redirectToCheckout({
        sessionId:data.id,
      });
    }
  );
}
//mise a jour du panier au niveau back office
}
