import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bclass } from './bclass';

describe('Bclass', () => {
  let component: Bclass;
  let fixture: ComponentFixture<Bclass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bclass],
    }).compileComponents();

    fixture = TestBed.createComponent(Bclass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
