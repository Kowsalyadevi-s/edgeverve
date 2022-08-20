import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hash8GridComponent } from './hash8-grid.component';

describe('Hash8GridComponent', () => {
  let component: Hash8GridComponent;
  let fixture: ComponentFixture<Hash8GridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Hash8GridComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Hash8GridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
