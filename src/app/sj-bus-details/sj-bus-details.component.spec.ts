import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SjBusDetailsComponent } from './sj-bus-details.component';

describe('SjBusDetailsComponent', () => {
  let component: SjBusDetailsComponent;
  let fixture: ComponentFixture<SjBusDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SjBusDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SjBusDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
