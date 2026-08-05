import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { throwError } from "rxjs/internal/observable/throwError";
import { catchError } from "rxjs/internal/operators/catchError";
import { Product } from "../models/product.model";

@Injectable({ providedIn: 'root' })

export class ProductService {
    constructor(private http: HttpClient) { }

    getAllProducts() {
        return this.http.get('api/products').pipe(catchError(this.handleError));
    }

    createProduct(product: Product) {
        return this.http.post('api/products', product).pipe(catchError(this.handleError));
    }

    updateProduct(product: Product) {
        return this.http.put(`api/products/${product.id}`, product).pipe(catchError(this.handleError));
    }

    getProductById(id: string) {
        return this.http.get(`api/products/${id}`).pipe(catchError(this.handleError));
    }

    search(term: string|null) {
        const url = term ? `api/products?name=${term}` : 'api/products';
        return this.http.get<Product[]>(url).pipe(catchError(this.handleError));
    }

    private handleError(error: any) {
        console.error('Error fetching products:', error);
        return throwError(() => new Error('Failed to fetch products'));
    }
}