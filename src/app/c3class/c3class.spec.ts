import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C3class } from './c3class';

describe('C3class', () => {
  let component: C3class;
  let fixture: ComponentFixture<C3class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C3class],
    }).compileComponents();

    fixture = TestBed.createComponent(C3class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
