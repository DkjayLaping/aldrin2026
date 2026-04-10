import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cclass } from './cclass';

describe('Cclass', () => {
  let component: Cclass;
  let fixture: ComponentFixture<Cclass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cclass],
    }).compileComponents();

    fixture = TestBed.createComponent(Cclass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
