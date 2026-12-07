import { Component, inject } from '@angular/core';
import { Exercici10 } from '../exercici10';

@Component({
  imports: [],
  selector: 'app-segon-ex10',
  styleUrl: './segon-ex10.css',
  templateUrl: './segon-ex10.html',
})
export class SegonEx10 {
  exercici10Service = inject(Exercici10);
}
