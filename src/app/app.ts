import { yellowSubmarine } from './funcions';
import { Component, OnInit } from '@angular/core';

@Component({
  imports: [],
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
  }
}


