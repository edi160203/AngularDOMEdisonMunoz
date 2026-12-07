import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrimerEx11 } from './primer-ex11';

describe('PrimerEx11', () => {
  let component: PrimerEx11;
  let fixture: ComponentFixture<PrimerEx11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrimerEx11],
    }).compileComponents();

    fixture = TestBed.createComponent(PrimerEx11);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
