import { Service, signal } from '@angular/core';

@Service()
export class Exercici10 {
  text = signal('');

  setText(nouText: string) {
    this.text.set(nouText);
  }
}
