import { ComponentFixture, TestBed } from '@angular/core/testing';

import { B2class } from './b2class';

describe('B2class', () => {
  let component: B2class;
  let fixture: ComponentFixture<B2class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [B2class],
    }).compileComponents();

    fixture = TestBed.createComponent(B2class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
