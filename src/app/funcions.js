export function yellowSubmarine(id) {
  const element = document.getElementById(id);
  if (element) {
    element.style.color = 'yellow';
  }
}
  export function changeSize(id, ample, alt) {
    const taula = document.getElementById(id);
    if (taula) {
      taula.style.width = ample;
      taula.style.height = alt;
    }
  }

export function countWords(idParagraf, idResultat) {
  const paragraf = document.getElementById(idParagraf);
  const resultat = document.getElementById(idResultat);

  if (paragraf) {
    const text = paragraf.textContent.trim();
    const paraules = text === '' ? [] : text.split(/\s+/);
    const total = paraules.length;

    if (resultat) {
      resultat.textContent = 'Nombre de paraules: ' + total;
    }
    console.log('Nombre de paraules:', total);
  }
}

export function addImage(id, src, alt = 'Imatge afegida des del DOM') {
  const contenidor = document.getElementById(id);
  if (contenidor) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.maxWidth = '300px';
    img.style.display = 'block';
    contenidor.appendChild(img);
  }
}
export function exercici8() {
  var llista = document.getElementById('videojocs');
  var opcions = llista.getElementsByTagName('option');
  var resultat = document.getElementById('resultatJocs');
  var text = '';
  for (var i = 0; i < opcions.length; i++) {
    text = text + opcions[i].innerHTML + ' ';
  }
  resultat.innerHTML = text;
}



