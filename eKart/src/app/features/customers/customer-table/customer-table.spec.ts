import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { CustomerTable } from './customer-table';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/customer.model';

describe('CustomerTable', () => {
  let component: CustomerTable;
  let fixture: ComponentFixture<CustomerTable>;
  let customerServiceMock: { getAllCustomers: ReturnType<typeof vi.fn> };

  const mockCustomers: Customer[] = [
    {
      id: '1',
      fullName: 'Alice Smith',
      email: 'alice@example.com',
      phone: '555-0100',
      createdDate: '2025-01-01T00:00:00.000Z',
    } as Customer,
    {
      id: '2',
      fullName: 'Bob Jones',
      email: 'bob@example.com',
      phone: '555-0200',
      createdDate: '2025-02-01T00:00:00.000Z',
    } as Customer,
  ];

  // Pass a custom source (e.g. a Subject) to control exactly when the
  // "customers arrive" for tests that need to inspect the loading state
  // mid-flight.
  function setup(source$: any = of(mockCustomers)) {
    TestBed.resetTestingModule();

    customerServiceMock = {
      getAllCustomers: vi.fn().mockReturnValue(source$),
    };

    TestBed.configureTestingModule({
      imports: [CustomerTable],
      providers: [{ provide: CustomerService, useValue: customerServiceMock }],
    });

    fixture = TestBed.createComponent(CustomerTable);
    component = fixture.componentInstance;
  }

  it('should create the component', () => {
    setup();
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should define the expected displayed columns', () => {
    setup();
    expect(component.displayedColumns).toEqual(['fullName', 'email', 'phone', 'createdDate', 'actions']);
  });

  describe('ngOnInit', () => {
    it('should call getAllCustomers and set loading true immediately', () => {
      const subject = new Subject<Customer[]>();
      setup(subject.asObservable());

      component.ngOnInit();

      expect(customerServiceMock.getAllCustomers).toHaveBeenCalledTimes(1);
      expect(component.loading).toBe(true);
    });

    it('should populate dataSource and set loading false once customers arrive', () => {
      const subject = new Subject<Customer[]>();
      setup(subject.asObservable());

      component.ngOnInit();
      subject.next(mockCustomers);

      expect(component.dataSource.data).toEqual(mockCustomers);
      expect(component.loading).toBe(false);
    });

    it('should populate dataSource synchronously when the service responds immediately', () => {
      setup(of(mockCustomers));

      component.ngOnInit();

      expect(component.dataSource.data).toEqual(mockCustomers);
      expect(component.loading).toBe(false);
    });

    it('should handle an empty customer list without error', () => {
      setup(of([]));

      component.ngOnInit();

      expect(component.dataSource.data).toEqual([]);
      expect(component.loading).toBe(false);
    });
  });

  describe('ngAfterViewInit', () => {
    it('should wire the paginator and sort up to the dataSource', () => {
      setup();
      fixture.detectChanges(); // runs ngOnInit + ngAfterViewInit, resolves @ViewChild refs

      expect(component.dataSource.paginator).toBe(component.paginator);
      expect(component.dataSource.sort).toBe(component.sort);
    });
  });
});
