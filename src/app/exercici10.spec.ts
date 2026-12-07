import { TestBed } from '@angular/core/testing';
import { Exercici10 } from './exercici10';

describe('Exercici10', () => {
  let service: Exercici10;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Exercici10);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
