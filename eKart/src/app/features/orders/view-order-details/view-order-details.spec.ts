import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewOrderDetails } from './view-order-details';

describe('ViewOrderDetails', () => {
  let component: ViewOrderDetails;
  let fixture: ComponentFixture<ViewOrderDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewOrderDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewOrderDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
