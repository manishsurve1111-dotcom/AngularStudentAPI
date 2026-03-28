import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataanalyticsComponent } from './dataanalytics.component';

describe('DataanalyticsComponent', () => {
  let component: DataanalyticsComponent;
  let fixture: ComponentFixture<DataanalyticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataanalyticsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DataanalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
