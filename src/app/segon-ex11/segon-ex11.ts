import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-segon-ex11',
  styleUrl: './segon-ex11.css',
  templateUrl: './segon-ex11.html',
})
export class SegonEx11 {
  @Input() text: string = '';
}
