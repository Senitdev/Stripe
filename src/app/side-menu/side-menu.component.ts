import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css'
})
export class SideMenuComponent  implements OnInit{
  ListeMenu=[
    {libele:"Boutiques officielles",icon:""},
    {libele:"Téléphones & tablettes",icon:""},
    {libele:"Electroniques",icon:""},
    {libele:"Electroménager",icon:""},
    {libele:"Boutiques officielles",icon:""},
    {libele:"Santé & beauté",icon:""},
    {libele:"Informatiques",icon:""},
    {libele:"Mode",icon:""},
    {libele:"Maison & bureau",icon:""},
    {libele:"Produits pour bébé",icon:""},

  ]
ngOnInit(): void {

}
}
