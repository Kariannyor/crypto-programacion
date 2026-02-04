import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CryptoDashboard } from './crypto-dashboard';

describe('CryptoDashboard', () => {
  let component: CryptoDashboard;
  let fixture: ComponentFixture<CryptoDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CryptoDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CryptoDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
