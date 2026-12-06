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
