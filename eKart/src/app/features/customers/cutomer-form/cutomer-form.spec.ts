import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CutomerForm } from './cutomer-form';

describe('CutomerForm', () => {
  let component: CutomerForm;
  let fixture: ComponentFixture<CutomerForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CutomerForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CutomerForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
