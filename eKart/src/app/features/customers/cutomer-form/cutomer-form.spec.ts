import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

import { CutomerForm } from './cutomer-form';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/customer.model';

describe('CutomerForm', () => {
  let component: CutomerForm;
  let fixture: ComponentFixture<CutomerForm>;

  let customerServiceMock: {
    getCustomerById: ReturnType<typeof vi.fn>;
    createCustomer: ReturnType<typeof vi.fn>;
    updateCustomer: ReturnType<typeof vi.fn>;
  };
  let routerMock: { navigate: ReturnType<typeof vi.fn> };
  let activatedRouteStub: any;

  const mockCustomer: Customer = {
    id: 'cust-123',
    fullName: 'Alice Smith',
    email: 'alice@example.com',
    phone: '+1 555-0100',
    address: '123 Main St',
    createdDate: '2025-01-01T00:00:00.000Z',
  } as Customer;

  // Rebuild the TestBed for each mode (create vs edit) since ActivatedRoute
  // params are read once, in ngOnInit.
  function setup(paramMapId: string | null = null) {
    TestBed.resetTestingModule();

    customerServiceMock = {
      getCustomerById: vi.fn().mockReturnValue(of(mockCustomer)),
      createCustomer: vi.fn().mockReturnValue(of(mockCustomer)),
      updateCustomer: vi.fn().mockReturnValue(of(mockCustomer)),
    };

    routerMock = { navigate: vi.fn() };

    activatedRouteStub = {
      snapshot: {
        paramMap: convertToParamMap(paramMapId ? { id: paramMapId } : {}),
      },
    };

    TestBed.configureTestingModule({
      imports: [CutomerForm],
      providers: [
        { provide: CustomerService, useValue: customerServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
      ],
    });

    fixture = TestBed.createComponent(CutomerForm);
    component = fixture.componentInstance;
  }

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Create mode (no id param)', () => {
    beforeEach(() => {
      setup(null);
      fixture.detectChanges(); // triggers ngOnInit
    });

    it('should create the component', () => {
      expect(component).toBeTruthy();
    });

    it('should not be in edit mode', () => {
      expect(component.isEditMode).toBe(false);
      expect(component.customerId).toBeNull();
    });

    it('should not call getCustomerById', () => {
      expect(customerServiceMock.getCustomerById).not.toHaveBeenCalled();
    });

    it('should initialize the form with empty/default values', () => {
      expect(component.form.value).toEqual({
        fullName: '',
        email: '',
        phone: '',
        address: '',
      });
    });

    describe('form validation', () => {
      it('should be invalid when empty (required fields)', () => {
        expect(component.form.invalid).toBe(true);
      });

      it('should validate fullName length (2-100 chars)', () => {
        const fullName = component.form.controls.fullName;
        fullName.setValue('a');
        expect(fullName.hasError('minlength')).toBe(true);

        fullName.setValue('a'.repeat(101));
        expect(fullName.hasError('maxlength')).toBe(true);

        fullName.setValue('Alice Smith');
        expect(fullName.valid).toBe(true);
      });

      it('should limit address to 200 characters', () => {
        const address = component.form.controls.address;
        address.setValue('a'.repeat(201));
        expect(address.hasError('maxlength')).toBe(true);

        address.setValue('123 Main St');
        expect(address.valid).toBe(true);
      });
    });

    describe('onSubmit', () => {
      function fillValidForm() {
        component.form.setValue({
          fullName: 'Alice Smith',
          email: 'alice@example.com',
          phone: '+1 555-0100',
          address: '123 Main St',
        });
      }

      it('should mark all fields as touched and not submit when invalid', () => {
        const markAllSpy = vi.spyOn(component.form, 'markAllAsTouched');

        component.onSubmit();

        expect(markAllSpy).toHaveBeenCalled();
        expect(customerServiceMock.createCustomer).not.toHaveBeenCalled();
      });

      it('should call createCustomer with a generated id and createdDate when valid', () => {
        fillValidForm();

        component.onSubmit();

        expect(customerServiceMock.createCustomer).toHaveBeenCalledTimes(1);
        const submitted = customerServiceMock.createCustomer.mock.calls[0][0];
        expect(submitted.id).toMatch(/^cust-/);
        expect(submitted.createdDate).toBeTruthy();
        expect(submitted.fullName).toBe('Alice Smith');
      });

      it('should navigate to /customers after a successful create', () => {
        fillValidForm();

        component.onSubmit();

        expect(routerMock.navigate).toHaveBeenCalledWith(['/customers']);
      });
    });
  });

  describe('Edit mode (id param present)', () => {
    beforeEach(() => {
      setup('cust-123');
      fixture.detectChanges(); // triggers ngOnInit
    });

    it('should be in edit mode and store the customer id', () => {
      expect(component.isEditMode).toBe(true);
      expect(component.customerId).toBe('cust-123');
    });

    it('should fetch the customer and patch the form', () => {
      expect(customerServiceMock.getCustomerById).toHaveBeenCalledWith('cust-123');
      expect(component.form.value.fullName).toBe('Alice Smith');
      expect(component.form.value.email).toBe('alice@example.com');
    });

    it('should call updateCustomer preserving id and original createdDate', () => {
      component.form.patchValue({ phone: '+1 555-9999' });

      component.onSubmit();

      expect(customerServiceMock.updateCustomer).toHaveBeenCalledTimes(1);
      const submitted = customerServiceMock.updateCustomer.mock.calls[0][0];
      expect(submitted.id).toBe('cust-123');
      expect(submitted.createdDate).toBe('2025-01-01T00:00:00.000Z');
      expect(submitted.phone).toBe('+1 555-9999');
    });

    it('should navigate to /customers after a successful update', () => {
      component.onSubmit();
      expect(routerMock.navigate).toHaveBeenCalledWith(['/customers']);
    });
  });
});
