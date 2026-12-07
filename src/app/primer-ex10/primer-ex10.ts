import { Component, ElementRef, viewChild, inject, AfterViewInit } from '@angular/core';
import { Exercici10 } from '../exercici10';

@Component({
  imports: [],
  selector: 'app-primer-ex10',
  styleUrl: './primer-ex10.css',
  templateUrl: './primer-ex10.html',
})
export class PrimerEx10 implements AfterViewInit {
  private exercici10Service = inject(Exercici10);
  divOrigen = viewChild<ElementRef<HTMLDivElement>>('divOrigen');

  ngAfterViewInit(): void {
    const text = this.divOrigen()?.nativeElement.textContent?.trim() ?? '';
    this.exercici10Service.setText(text);
  }
}
