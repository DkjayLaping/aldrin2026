import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A2class } from './a2class';

describe('A2class', () => {
  let component: A2class;
  let fixture: ComponentFixture<A2class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [A2class],
    }).compileComponents();

    fixture = TestBed.createComponent(A2class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
