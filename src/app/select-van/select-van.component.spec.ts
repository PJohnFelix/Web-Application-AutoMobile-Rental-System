import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectVanComponent } from './select-van.component';

describe('SelectVanComponent', () => {
  let component: SelectVanComponent;
  let fixture: ComponentFixture<SelectVanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SelectVanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectVanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
