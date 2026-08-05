import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { forkJoin } from 'rxjs/internal/observable/forkJoin';
import { CustomerService } from '../../../core/services/customer.service';
import { ProductService } from '../../../core/services/product.service';
import { OrderService } from '../../../core/services/order.service';
import { Customer } from '../../../core/models/customer.model';
import { Product } from '../../../core/models/product.model';
import { OrderStatus } from '../../../core/models/order.model';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

const STATUSES: OrderStatus[] = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

@Component({
  selector: 'app-order-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDividerModule,
    PageHeader
  ],
  templateUrl: './order-form.html',
  styleUrl: './order-form.scss',
})
export class OrderForm implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private customerService = inject(CustomerService);
  private productService = inject(ProductService);
  private orderService = inject(OrderService);


  customers: Customer[] = [];
  products: Product[] = [];
  statuses = STATUSES;
  loading = true;

  orderForm = this.fb.nonNullable.group({
    customerId: ['', [Validators.required]],
    status: this.fb.nonNullable.control<OrderStatus>('Pending', [Validators.required]),
    shippingAddress: ['', [Validators.required, Validators.maxLength(200)]],
    items: this.fb.array([this.createItemGroup()])
  });

  ngOnInit(): void {
    forkJoin({
      customers: this.customerService.getAllCustomers(),
      products: this.productService.getAllProducts()
    }).subscribe(({ customers, products }) => {
      this.customers = customers as Customer[];
      this.products = products as Product[];
      this.loading = false;
    });
  }

  private createItemGroup() {
    return this.fb.nonNullable.group({
      productId: ['', [Validators.required]],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  get items(): FormArray {
    return this.orderForm.get('items') as FormArray;
  }

  itemTotalPrice(index: number): number {
    const item = this.items.at(index);
    const productId = item.get('productId')?.value;
    const quantity = item.get('quantity')?.value ?? 0;
    const product = this.products.find(p => p.id === productId);
    return product ? product.price * quantity : 0;
  }
  get lineTotal():number {
    return this.items.controls.reduce((total, item) => {
      const productId = item.get('productId')?.value;
      const quantity = item.get('quantity')?.value ?? 0;
      const product = this.products.find(p => p.id === productId);
      return total + (product ? product.price * quantity : 0);
    }, 0);
  }
  addItem(): void {
    this.items.push(this.createItemGroup());
  }
  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }
  onSubmit() {
    if (this.orderForm.valid) {
      const formValue = this.orderForm.getRawValue();
      const orderItems = (formValue.items ?? []).map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        productName: this.products.find(p => p.id === item.productId)?.name ?? '',
        sku: this.products.find(p => p.id === item.productId)?.sku ?? '',
        unitPrice: this.products.find(p => p.id === item.productId)?.price ?? 0,
        lineTotal: (this.products.find(p => p.id === item.productId)?.price ?? 0) * item.quantity
      }));

      const orderData = {
        id: `ord-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`,
        orderNumber: `ORD-${Date.now().toString(36).toUpperCase()}`,
        orderDate: new Date().toISOString(),
        customerId: formValue.customerId,
        customerName: this.customers.find(c => c.id === formValue.customerId)?.fullName ?? '',
        customerEmail: this.customers.find(c => c.id === formValue.customerId)?.email ?? '',
        total: this.lineTotal,
        status: formValue.status,
        shippingAddress: formValue.shippingAddress,
        items: orderItems
      };

      console.log('Order submitted:', orderData);
      this.orderService.createOrder(orderData).subscribe({
        next: (response) => {
          console.log('Order created successfully:', response);
          this.router.navigate(['/orders']);
        },
        error: (error) => {
          console.error('Error creating order:', error);
        }
      });
    }
  }
}
