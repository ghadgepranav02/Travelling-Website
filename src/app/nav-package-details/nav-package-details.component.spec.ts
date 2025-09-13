import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavPackageDetailsComponent } from './nav-package-details.component';

describe('NavPackageDetailsComponent', () => {
  let component: NavPackageDetailsComponent;
  let fixture: ComponentFixture<NavPackageDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NavPackageDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavPackageDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
