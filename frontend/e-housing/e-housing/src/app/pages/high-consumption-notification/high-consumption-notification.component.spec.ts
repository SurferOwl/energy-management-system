import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HighConsumptionNotificationComponent } from './high-consumption-notification.component';

describe('HighConsumptionNotificationComponent', () => {
  let component: HighConsumptionNotificationComponent;
  let fixture: ComponentFixture<HighConsumptionNotificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HighConsumptionNotificationComponent]
    });
    fixture = TestBed.createComponent(HighConsumptionNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
