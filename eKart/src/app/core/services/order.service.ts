import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { throwError } from "rxjs/internal/observable/throwError";
import { catchError } from "rxjs/internal/operators/catchError";

@Injectable({ providedIn: 'root' })

export class OrderService {
    constructor(private http: HttpClient) { }

    getAllOrders() {
        return this.http.get('api/orders').pipe(catchError(this.handleError));
    }

    createOrder(order: any) {
        return this.http.post('api/orders', order).pipe(catchError(this.handleError));
    }
    
    getOrderById(id: string) {
        return this.http.get(`api/orders/${id}`).pipe(catchError(this.handleError));
    }

    private handleError(error: any) {
        console.error('Error fetching orders:', error);
        return throwError(() => new Error('Failed to fetch orders'));
    }
}