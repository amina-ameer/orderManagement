import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/customer.model';

@Component({
  selector: 'app-add-cutomer-form',
  imports: [CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './cutomer-form.html',
  styleUrl: './cutomer-form.scss',
})
export class CutomerForm implements OnInit {
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEditMode: boolean = false;
  customerId: string | null = null;
  createDate: string = '';

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[+()\-\s\d]{6,20}$/)]],
    address: ['', [Validators.maxLength(200)]]
  });

  ngOnInit() {
     this.customerId = this.route.snapshot.paramMap.get('id')!;
    this.isEditMode = !!this.customerId;
    if (this.isEditMode) {
      this.customerService.getCustomerById(this.customerId).subscribe((customer: any) => {
        this.createDate = customer.createdDate; // Store the original createdDate
        this.form.patchValue(customer);
      });
    }
  }

  generateUniqueId(): string {
    return `cust-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Form submitted with values:', this.form.value);
      const newCustomer:Customer = {...this.form.value, id: this.generateUniqueId(), createdDate: new Date().toISOString() } as Customer;
      this.isEditMode ? this.updateCustomer(this.customerId,this.form.value) : this.createCustomer(newCustomer);
    }
  }

  createCustomer(customer: Customer) {
    this.customerService.createCustomer(customer).subscribe({
      next: (response) => {
        console.log('Customer created successfully:', response);
       this.router.navigate(['/customers']);
      },
      error: (error) => {
        console.error('Error creating customer:', error);
      }
    });
  }

  updateCustomer(id: string|null, customer: any) {
    this.customerService.updateCustomer({ ...customer, id, createdDate: this.createDate }).subscribe({
      next: (response) => {
        console.log('Customer updated successfully:', response);
        this.router.navigate(['/customers']);
      },
      error: (error) => {
        console.error('Error updating customer:', error);
      }
    });
  }
}