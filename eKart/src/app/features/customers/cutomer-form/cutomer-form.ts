import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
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
export class CutomerForm {
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[+()\-\s\d]{6,20}$/)]],
    address: ['', [Validators.maxLength(200)]]
  });

  generateUniqueId(): string {
    return `cust-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  }

  onSubmit() {
    if (this.form.valid) {
      const newCustomer:Customer = {...this.form.value, id: this.generateUniqueId(), createdDate: new Date().toISOString() } as Customer;
      // Call the service to create the customer
      this.customerService.createCustomer(newCustomer).subscribe({
        next: (response) => {
          console.log('Customer created successfully:', response);
          // Optionally, navigate to another page or reset the form
          this.form.reset();
        },
        error: (error) => {
          console.error('Error creating customer:', error);
        }
      });
    }
  }
}
