import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';

const CATEGORIES = ['Accessories', 'Displays', 'Audio', 'Storage', 'Furniture', 'Networking', 'Other']; 

@Component({
  selector: 'app-product-form',
  imports: [CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
   private route = inject(ActivatedRoute);
  private router = inject(Router);


  isEditMode: boolean = false;
  productId: string | null = null;
  createDate: string = '';
  categories = CATEGORIES;

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    sku: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9-]{2,20}$/)]],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    category: ['', [Validators.required]],
    description: ['', [Validators.maxLength(500)]]
  });

  ngOnInit() {
   this.productId = this.route.snapshot.paramMap.get('id')!;
    this.isEditMode = !!this.productId;
    if (this.isEditMode) {
      this.productService.getProductById(this.productId).subscribe((product: any) => {
        this.createDate = product.createdDate; // Store the original createdDate
        this.productForm.patchValue(product);
      });
    }
  }

  generateUniqueId(): string {
    return `prd-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  }

   onSubmit() {
      if (this.productForm.valid) {
        console.log('Form submitted with values:', this.productForm.value);
        const newProduct:Product = {...this.productForm.value, id: this.generateUniqueId(), createdDate: new Date().toISOString() } as Product;
        this.isEditMode ? this.updateProduct(this.productId,this.productForm.value) : this.createProduct(newProduct);
      }
    }

    createProduct(product: Product) {
        this.productService.createProduct(product).subscribe({
          next: (response) => {
            console.log('Product created successfully:', response);
            this.router.navigate(['/products']);
          },
          error: (error) => {
            console.error('Error creating product:', error);
          }
        });
      }

      updateProduct(id: string|null, product: any) {
        this.productService.updateProduct({ ...product, id, createdDate: this.createDate }).subscribe({
          next: (response) => {
            console.log('Product updated successfully:', response);
            this.router.navigate(['/products']);
          },
          error: (error) => {
            console.error('Error updating product:', error);
          }
        });
      }
}
