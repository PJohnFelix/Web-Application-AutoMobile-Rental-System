import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcBusDetailsComponent } from './ac-bus-details.component';

describe('AcBusDetailsComponent', () => {
  let component: AcBusDetailsComponent;
  let fixture: ComponentFixture<AcBusDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AcBusDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcBusDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
