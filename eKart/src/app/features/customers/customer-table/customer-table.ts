import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { CustomerService } from '../../../core/services/customer.service';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { Customer } from '../../../core/models/customer.model';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-customer-table',
  standalone: true,
  imports: [CommonModule,MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    RouterModule,
    PageHeader
],
  templateUrl: './customer-table.html',
  styleUrl: './customer-table.scss',
})
export class CustomerTable implements OnInit, AfterViewInit {
  constructor(private customerService: CustomerService,private cdr: ChangeDetectorRef) {}
  displayedColumns = ['fullName', 'email', 'phone', 'createdDate', 'actions'];
  dataSource = new MatTableDataSource<Customer>([]);
  loading :boolean = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loading = true;
    this.customerService.getAllCustomers().subscribe((customers: any) => {
      this.dataSource.data = customers as Customer[];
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
}
