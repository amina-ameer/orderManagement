import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, Subject } from 'rxjs';

import { CustomerService } from '../../../core/services/customer.service';
import { ViewCustomerDetails } from './view-customer-details';

describe('ViewCustomerDetails', () => {
  let component: ViewCustomerDetails;
  let fixture: ComponentFixture<ViewCustomerDetails>;
  let routeParamMap$: Subject<any>;
  //let customerServiceMock: jasmine.SpyObj<CustomerService>;

  beforeEach(async () => {
    routeParamMap$ = new Subject();
    // customerServiceMock = jasmine.createSpyObj<CustomerService>('CustomerService', ['getCustomerById']);
    // customerServiceMock.getCustomerById.and.callFake((id: string) =>
    //   of({
    //     id,
    //     fullName: id === 'cus-1001' ? 'First Customer' : 'Second Customer',
    //     email: 'test@example.com',
    //     phone: '+971-50-123-4567',
    //     address: 'Dubai',
    //     createdDate: '2026-01-12T09:30:00.000Z',
    //   })
    // );

    await TestBed.configureTestingModule({
      imports: [ViewCustomerDetails],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: routeParamMap$.asObservable(),
          },
        },
        {
          provide: CustomerService,
         // useValue: customerServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewCustomerDetails);
    component = fixture.componentInstance;
    routeParamMap$.next(convertToParamMap({ id: 'cus-1001' }));
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update the customer when the route param changes', async () => {
    routeParamMap$.next(convertToParamMap({ id: 'cus-1002' }));
    await fixture.whenStable();

    expect(component.customer?.fullName).toBe('Second Customer');
  });
});
