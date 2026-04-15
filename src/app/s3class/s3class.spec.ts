import { ComponentFixture, TestBed } from '@angular/core/testing';

import { S3class } from './s3class';

describe('S3class', () => {
  let component: S3class;
  let fixture: ComponentFixture<S3class>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S3class],
    }).compileComponents();

    fixture = TestBed.createComponent(S3class);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
