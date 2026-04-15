import { ComponentFixture, TestBed } from '@angular/core/testing';

import { C1class } from './c1class';

describe('C1class', () => {
  let component: C1class;
  let fixture: ComponentFixture<C1class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [C1class],
    }).compileComponents();

    fixture = TestBed.createComponent(C1class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
