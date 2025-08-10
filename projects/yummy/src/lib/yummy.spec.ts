import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Yummy } from './yummy';

describe('Yummy', () => {
  let component: Yummy;
  let fixture: ComponentFixture<Yummy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yummy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Yummy);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
