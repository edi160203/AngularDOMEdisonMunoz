import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrimerEx10 } from './primer-ex10';

describe('PrimerEx10', () => {
  let component: PrimerEx10;
  let fixture: ComponentFixture<PrimerEx10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimerEx10],
    }).compileComponents();

    fixture = TestBed.createComponent(PrimerEx10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
