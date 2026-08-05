import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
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
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { switchMap } from 'rxjs/internal/operators/switchMap';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-products-table',
  imports: [CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    PageHeader],
  templateUrl: './products-table.html',
  styleUrl: './products-table.scss',
})
export class ProductsTable implements OnInit, AfterViewInit {
  constructor(private productService: ProductService,private cdr: ChangeDetectorRef) {}

  displayedColumns = ['name', 'sku', 'price', 'stockQuantity','actions'];
  dataSource = new MatTableDataSource<Product>([]);
  loading :boolean = false;
  searchControl = new FormControl('');

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loadProducts('');
    this.searchControl.valueChanges
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        switchMap((term) => {
          this.loading = true;
          return this.productService.search(term);
        })
      )
      .subscribe((products) => {
        this.dataSource.data = products;
        this.loading = false;
        this.cdr.markForCheck();
        if (this.paginator) {
          this.paginator.firstPage();
        }
      });
    }

  loadProducts(term: string): void {
    this.productService.search(term).subscribe((products) => {
      this.dataSource.data = products;
      this.loading = false;
      this.cdr.markForCheck();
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
