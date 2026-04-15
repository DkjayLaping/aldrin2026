import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C2class } from './c2class';

describe('C2class', () => {
  let component: C2class;
  let fixture: ComponentFixture<C2class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C2class],
    }).compileComponents();

    fixture = TestBed.createComponent(C2class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
