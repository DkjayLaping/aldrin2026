import { ComponentFixture, TestBed } from '@angular/core/testing';

import { S2class } from './s2class';

describe('S2class', () => {
  let component: S2class;
  let fixture: ComponentFixture<S2class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S2class],
    }).compileComponents();

    fixture = TestBed.createComponent(S2class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
