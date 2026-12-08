import { AfterViewInit, Component } from '@angular/core';
import {
  yellowSubmarine,
  changeSize,
  countWords,
  addImage,
  mostrarValorsDesplegable,
} from './funcions';
import { PrimerEx10 } from './primer-ex10/primer-ex10';
import { SegonEx10 } from './segon-ex10/segon-ex10';
import { PrimerEx11 } from './primer-ex11/primer-ex11';
import { SegonEx11 } from './segon-ex11/segon-ex11';

@Component({
  imports: [PrimerEx10, SegonEx10, PrimerEx11, SegonEx11],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  ngAfterViewInit() {
    const etiqueta = document.getElementById('etiqueta-ex1');
    if (etiqueta && etiqueta.textContent) {
      etiqueta.textContent = etiqueta.textContent.toUpperCase();
    }

    const urlElemento = document.getElementById('url-ex2');
    if (urlElemento) {
      urlElemento.textContent = 'URL actual: ' + document.URL;
    }

    yellowSubmarine('titol-ex3');
    changeSize('taula-ex4', '600px', '200px');
    countWords('paragraf-ex6', 'resultat-ex6');
    addImage('imatge-ex7', '/ex7.png', 'Imatge de prova per a l’exercici 7');
    mostrarValorsDesplegable('desplegable-ex8', 'resultat-ex8');
  }
}
