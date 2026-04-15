import { ComponentFixture, TestBed } from '@angular/core/testing';

import { S1Class } from './s1class';

describe('S1class', () => {
  let component: S1Class;
  let fixture: ComponentFixture<S1Class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S1Class],
    }).compileComponents();

    fixture = TestBed.createComponent(S1Class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
