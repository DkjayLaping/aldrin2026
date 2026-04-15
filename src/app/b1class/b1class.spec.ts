import { ComponentFixture, TestBed } from '@angular/core/testing';

import { B1class } from './b1class';

describe('B1class', () => {
  let component: B1class;
  let fixture: ComponentFixture<B1class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [B1class],
    }).compileComponents();

    fixture = TestBed.createComponent(B1class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
