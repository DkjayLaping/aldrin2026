import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A3class } from './a3class';

describe('A3class', () => {
  let component: A3class;
  let fixture: ComponentFixture<A3class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [A3class],
    }).compileComponents();

    fixture = TestBed.createComponent(A3class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
