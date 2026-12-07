import { Component, OnInit } from '@angular/core';
import { yellowSubmarine, changeSize, countWords, addImage} from './funcions';
import { PrimerEx10 } from './primer-ex10/primer-ex10';
import { SegonEx10 } from './segon-ex10/segon-ex10';

@Component({
  imports: [PrimerEx10, SegonEx10],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit{
  ngOnInit() {
    const etiqueta = document.getElementById('etiqueta-ex1');
    if (etiqueta && etiqueta.textContent){
      etiqueta.textContent = etiqueta.textContent.toUpperCase();
    }

    const urlElemento = document.getElementById('url-ex2');
    if (urlElemento){
      urlElemento.textContent = 'URL actual: ' + document.URL;
    }
    yellowSubmarine('titol-ex3');
    changeSize('taula-ex4', '600px', '200px');
    countWords('paragraf-ex6', 'resultat-ex6')
    addImage('imatge-ex7', '/ex7.png', 'Imatge de prova per a l’exercici 7');
  }
}


