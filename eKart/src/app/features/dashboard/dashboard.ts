import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { CardItem } from '../../shared/components/card-item/card-item';
import { OrderService } from '../../core/services/order.service';
import { ProductService } from '../../core/services/product.service';
import { CustomerService } from '../../core/services/customer.service';
import { forkJoin } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PageHeader, CardItem,MatProgressSpinnerModule,MatCardModule,MatIconModule,MatButtonModule,RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private customerService = inject(CustomerService);
  private productService = inject(ProductService);
  private orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);

  totalCustomers = 0;
  totalProducts = 0;
  totalOrders = 0;
  isLoading = false;

  ngOnInit(): void {
    this.isLoading = true;
    forkJoin({
      customers: this.customerService.getAllCustomers(),
      products: this.productService.getAllProducts(),
      orders: this.orderService.getAllOrders(),
    }).subscribe(({ customers, products, orders }) => {
      const customerList = Array.isArray(customers) ? customers : [];
      const productList = Array.isArray(products) ? products : [];
      const orderList = Array.isArray(orders) ? orders : [];

      this.totalCustomers = customerList.length;
      this.totalProducts = productList.length;
      this.totalOrders = orderList.length;
      this.cdr.markForCheck();
      this.isLoading = false;
      console.log(
        'Dashboard initialized with totals - Customers:',
        this.totalCustomers,
        'Products:',
        this.totalProducts,
        'Orders:',
        this.totalOrders
      );
    });
  }
}
