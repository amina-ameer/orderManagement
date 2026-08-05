import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products-table',
  imports: [CommonModule,MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    RouterModule,
    PageHeader],
  templateUrl: './products-table.html',
  styleUrl: './products-table.scss',
})
export class ProductsTable {
  constructor(private productService: ProductService,private cdr: ChangeDetectorRef) {}

  displayedColumns = ['name', 'sku', 'price', 'stockQuantity','actions'];
  dataSource = new MatTableDataSource<Product>([]);
  loading :boolean = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loading = true;
    this.productService.getAllProducts().subscribe((products: any) => {
      this.dataSource.data = products as Product[];
      this.cdr.markForCheck();
      //this.dataSource.data = []
      //console.log('Fetched customers:', this.dataSource);
      this.loading = false;
    });
  }

   ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  stockLabel(qty: number): string {
    if (qty === 0) return 'Out of stock';
    if (qty <= 10) return 'Low stock';
    return 'In stock';
  }

  stockClass(qty: number): string {
    if (qty === 0) return 'out-of-stock';
    if (qty <= 10) return 'low-stock';
    return 'in-stock';
  }
}
