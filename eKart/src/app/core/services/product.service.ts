import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { throwError } from "rxjs/internal/observable/throwError";
import { catchError } from "rxjs/internal/operators/catchError";

@Injectable({ providedIn: 'root' })

export class ProductService {
    constructor(private http: HttpClient) { }

    getAllProducts() {
        return this.http.get('api/products').pipe(catchError(this.handleError));
    }

    private handleError(error: any) {
        console.error('Error fetching products:', error);
        return throwError(() => new Error('Failed to fetch products'));
    }
}