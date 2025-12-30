import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Productsmain } from './productsmain';

describe('Productsmain', () => {
  let component: Productsmain;
  let fixture: ComponentFixture<Productsmain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Productsmain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Productsmain);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
