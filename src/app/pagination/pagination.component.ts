import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { ProduitService } from '../service/produit.service';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule,MatPaginatorModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
 constructor(private prodService:ProduitService){}
 public array: any;
 pageEvent:any;
 public pageSize = 10;
 public currentPage = 0;
 public totalSize = 0;
 listeProduit:any
  ngOnInit(): void {
    this.prodService.getAllProduit()
      .subscribe((response) => {
        this.listeProduit = response;
        this.listeProduit.paginator = this.paginator;
        this.array = response;
        this.totalSize = this.array.length;
        this.iterator();
      });
  }
  public handlePage(e: any) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.iterator();
  }
  private iterator() {
    const end = (this.currentPage + 1) * this.pageSize;
    const start = this.currentPage * this.pageSize;
    const part = this.array.slice(start, end);
    this.listeProduit = part;
  }
}
