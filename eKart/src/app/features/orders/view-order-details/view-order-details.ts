import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-view-order-details',
  imports: [CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatTableModule, PageHeader,DatePipe],
  templateUrl: './view-order-details.html',
  styleUrl: './view-order-details.scss',
})
export class ViewOrderDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private orderService = inject(OrderService);

  itemColumns = ['productName', 'sku', 'unitPrice', 'quantity', 'lineTotal'];

  order: any | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    console.log('Fetching order details for ID:', id);
    this.orderService.getOrderById(id).subscribe((order: any) => {
      console.log('Fetched order details:', order);
      this.order = order;
      this.cdr.markForCheck();
      console.log('Order details set in component:', this.order);
    });
  }
}
