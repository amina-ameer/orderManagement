import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { throwError } from "rxjs/internal/observable/throwError";
import { catchError } from "rxjs/internal/operators/catchError";
import { Customer } from "../models/customer.model";

@Injectable({ providedIn: 'root' })
export class CustomerService {
    constructor(private http: HttpClient) { }
    getAllCustomers() {
        return this.http.get('api/customers').pipe(catchError(this.handleError));
    }

    createCustomer(customer: Customer) {
        return this.http.post('api/customers', customer).pipe(catchError(this.handleError));
    }

    updateCustomer(customer: Customer) {
        return this.http.put(`api/customers/${customer.id}`, customer).pipe(catchError(this.handleError));
    }

    getCustomerById(id: string) {
        return this.http.get(`api/customers/${id}`).pipe(catchError(this.handleError));
    }

    private handleError(error: any) {
        console.error('Error fetching customers:', error);
        return throwError(() => new Error('Failed to fetch customers'));
    }  
}