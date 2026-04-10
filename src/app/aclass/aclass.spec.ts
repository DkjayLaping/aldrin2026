import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aclass } from './aclass';

describe('Aclass', () => {
  let component: Aclass;
  let fixture: ComponentFixture<Aclass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aclass],
    }).compileComponents();

    fixture = TestBed.createComponent(Aclass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
