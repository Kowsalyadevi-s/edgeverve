import { ComponentFixture, TestBed } from '@angular/core/testing';

import { H8GridComponent } from './h8-grid.component';

describe('H8GridComponent', () => {
  let component: H8GridComponent;
  let fixture: ComponentFixture<H8GridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ H8GridComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(H8GridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
