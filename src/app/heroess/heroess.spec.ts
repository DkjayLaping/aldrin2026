import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Heroess } from './heroess';

describe('Heroess', () => {
  let component: Heroess;
  let fixture: ComponentFixture<Heroess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Heroess],
    }).compileComponents();

    fixture = TestBed.createComponent(Heroess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
