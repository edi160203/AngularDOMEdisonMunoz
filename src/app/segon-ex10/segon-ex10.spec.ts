import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SegonEx10 } from './segon-ex10';

describe('SegonEx10', () => {
  let component: SegonEx10;
  let fixture: ComponentFixture<SegonEx10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SegonEx10],
    }).compileComponents();

    fixture = TestBed.createComponent(SegonEx10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
