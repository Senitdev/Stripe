import { Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { CancelComponent } from './cancel/cancel.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { DetailProduitsComponent } from './detail-produits/detail-produits.component';
import { ListeProduitComponent } from './liste-produit/liste-produit.component';
import { PaginationComponent } from './pagination/pagination.component';
import { SucessComponent } from './sucess/sucess.component';
import { TestComponent } from './test/test.component';

export const routes: Routes = [
  {path:"checkout",component:CheckoutComponent},
  {path:"success",component:SucessComponent},
  {path:"cancel",component:CancelComponent},
  {path:"produit",component:ListeProduitComponent},
  {path:"detailsProduit",component:DetailProduitsComponent},
  {path:"test",component:TestComponent},
  {path:"admin",component:AdminComponent},
  {path:"pagination",component:PaginationComponent}

];
