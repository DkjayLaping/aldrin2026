import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A1class } from './a1class';

describe('A1class', () => {
  let component: A1class;
  let fixture: ComponentFixture<A1class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [A1class],
    }).compileComponents();

    fixture = TestBed.createComponent(A1class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
