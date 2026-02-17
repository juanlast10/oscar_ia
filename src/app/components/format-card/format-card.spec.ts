import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormatCard } from './format-card';

describe('FormatCard', () => {
  let component: FormatCard;
  let fixture: ComponentFixture<FormatCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormatCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormatCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
