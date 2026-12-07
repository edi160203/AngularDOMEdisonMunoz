import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SegonEx11 } from './segon-ex11';

describe('SegonEx11', () => {
  let component: SegonEx11;
  let fixture: ComponentFixture<SegonEx11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SegonEx11],
    }).compileComponents();

    fixture = TestBed.createComponent(SegonEx11);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
