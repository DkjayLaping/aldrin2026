import { ComponentFixture, TestBed } from '@angular/core/testing';

import { B3class } from './b3class';

describe('B3class', () => {
  let component: B3class;
  let fixture: ComponentFixture<B3class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [B3class],
    }).compileComponents();

    fixture = TestBed.createComponent(B3class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
