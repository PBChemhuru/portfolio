import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Allprojects } from './allprojects';

describe('Allprojects', () => {
  let component: Allprojects;
  let fixture: ComponentFixture<Allprojects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Allprojects]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Allprojects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
