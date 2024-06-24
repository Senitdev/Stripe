import { Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { CancelComponent } from './cancel/cancel.component';
import { CategorieComponent } from './categorie/categorie.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { DetailProduitsComponent } from './detail-produits/detail-produits.component';
import { HistoriqueCommandeComponent } from './historique-commande/historique-commande.component';
import { InscriptionComponent } from './inscription/inscription.component';
import { ListeCategorieComponent } from './liste-categorie/liste-categorie.component';
import { ListeProduitComponent } from './liste-produit/liste-produit.component';
import { ListeUtilisateurComponent } from './liste-utilisateur/liste-utilisateur.component';
import { LoginComponent } from './login/login.component';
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
  {path:"pagination",component:PaginationComponent},
  {path:"categorie",component:CategorieComponent},
  {path:"listeCategorie",component:ListeCategorieComponent},
  {path:"historique",component:HistoriqueCommandeComponent},
  {path:"login",component:LoginComponent},
  {path:"inscription",component:InscriptionComponent},
  {path:"listeUser",component:ListeUtilisateurComponent}

];
