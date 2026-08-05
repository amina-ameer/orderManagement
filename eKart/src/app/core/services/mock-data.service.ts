import { Injectable } from "@angular/core";
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { CUSTOMERS, PRODUCTS } from '../mock/mock-data';
@Injectable({
  providedIn: 'root'
})
export class MockDataService implements InMemoryDbService {
    createDb() {
        return {customers: CUSTOMERS,products:PRODUCTS};
    }
}