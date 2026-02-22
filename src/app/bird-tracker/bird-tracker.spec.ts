import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BirdTracker } from './bird-tracker';

describe('BirdTracker', () => {
  let component: BirdTracker;
  let fixture: ComponentFixture<BirdTracker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BirdTracker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BirdTracker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
