import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TankShareComponent } from './tank-share.component';

describe('TankShareComponent', () => {
  let component: TankShareComponent;
  let fixture: ComponentFixture<TankShareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TankShareComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TankShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
