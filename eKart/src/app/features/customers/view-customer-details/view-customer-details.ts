import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import {DatePipe} from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { CustomerService } from '../../../core/services/customer.service';
import { ActivatedRoute } from '@angular/router';
import { Customer } from '../../../core/models/customer.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PageHeader } from '../../../shared/components/page-header/page-header';


@Component({
  selector: 'app-view-customer-details',
  standalone: true,
  imports: [MatCardModule, DatePipe,MatProgressSpinnerModule,PageHeader],
  templateUrl: './view-customer-details.html',
  styleUrl: './view-customer-details.scss',
})
export class ViewCustomerDetails implements OnInit {
  private customerService = inject(CustomerService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  
  customer: Customer | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    console.log('Fetching customer details for ID:', id);
    this.customerService.getCustomerById(id).subscribe((customer: any) => {
      console.log('Fetched customer details:', customer);
      this.customer = customer;
      this.cdr.markForCheck();
      console.log('Customer details set in component:', this.customer);
    });
  }
}
