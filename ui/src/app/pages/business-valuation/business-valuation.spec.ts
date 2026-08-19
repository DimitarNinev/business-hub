import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessValuation } from './business-valuation';

describe('BusinessValuation', () => {
  let component: BusinessValuation;
  let fixture: ComponentFixture<BusinessValuation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessValuation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessValuation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
