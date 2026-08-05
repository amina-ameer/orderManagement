import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-view-product-details',
 imports: [CommonModule,MatCardModule, CurrencyPipe,DatePipe, MatProgressSpinnerModule,MatChipsModule, PageHeader],
  templateUrl: './view-product-details.html',
  styleUrl: './view-product-details.scss',
})
export class ViewProductDetails {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  
  product: Product | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.productService.getProductById(id).subscribe((product: any) => {
      this.product = product;
      this.cdr.markForCheck();
    });
  }
  
  stockClass(qty: number): string {
    if (qty === 0) return 'out-of-stock';
    if (qty <= 10) return 'low-stock';
    return 'in-stock';
  }
}
