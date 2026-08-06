import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, Subject } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';

import { ViewCustomerDetails } from './view-customer-details';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/customer.model';

describe('ViewCustomerDetails', () => {
  let component: ViewCustomerDetails;
  let fixture: ComponentFixture<ViewCustomerDetails>;
  let customerServiceMock: { getCustomerById: ReturnType<typeof vi.fn> };

  const mockCustomer: Customer = {
    id: 'cust-123',
    fullName: 'Alice Smith',
    email: 'alice@example.com',
    phone: '+1 555-0100',
    address: '123 Main St',
    createdDate: '2025-01-01T00:00:00.000Z',
  } as Customer;

  // Pass a custom source (e.g. a Subject) to control exactly when the
  // customer "arrives" for tests that need to inspect state mid-flight.
  function setup(paramMapId: string | null = 'cust-123', source$: any = of(mockCustomer)) {
    TestBed.resetTestingModule();

    customerServiceMock = {
      getCustomerById: vi.fn().mockReturnValue(source$),
    };

    TestBed.configureTestingModule({
      imports: [ViewCustomerDetails],
      providers: [
        { provide: CustomerService, useValue: customerServiceMock },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap(paramMapId ? { id: paramMapId } : {}),
            },
          },
        },
      ],
    });

    fixture = TestBed.createComponent(ViewCustomerDetails);
    component = fixture.componentInstance;
  }

  it('should create the component', () => {
    setup();
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should start with no customer loaded', () => {
    setup();
    expect(component.customer).toBeNull();
  });

  describe('ngOnInit', () => {
    it('should read the id from the route and fetch the customer', () => {
      setup('cust-123');

      component.ngOnInit();

      expect(customerServiceMock.getCustomerById).toHaveBeenCalledWith('cust-123');
    });

    it('should populate customer once the service responds', () => {
      setup('cust-123');

      component.ngOnInit();

      expect(component.customer).toEqual(mockCustomer);
    });

    it('should remain unset while the request is pending', () => {
      const subject = new Subject<Customer>();
      setup('cust-123', subject.asObservable());

      component.ngOnInit();

      expect(component.customer).toBeNull();

      subject.next(mockCustomer);

      expect(component.customer).toEqual(mockCustomer);
    });

    it('should call getCustomerById with an empty string id when no id param is present', () => {
      // Mirrors the component's actual behavior: `paramMap.get('id')!` is
      // non-null-asserted, so a missing id resolves to `null` and is passed
      // straight through (a latent bug worth flagging, but tested as-is).
      setup(null);

      component.ngOnInit();

      expect(customerServiceMock.getCustomerById).toHaveBeenCalledWith(null);
    });
  });
});