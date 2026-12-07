import { Service, signal } from '@angular/core';
import { Llibre } from './llibre';

@Service()
export class Exercici10 {
  text = signal('');

  llibre = signal(
    new Llibre('El Quixot', ['Aventura', 'Clàssic', 'Sàtira'])
  );

  setText(nouText: string) {
    this.text.set(nouText);
  }
}
