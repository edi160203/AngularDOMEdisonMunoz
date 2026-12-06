export function yellowSubmarine(id) {
  const element = document.getElementById(id);
  if (element) {
    element.style.color = 'yellow';
  }

  export function changeSize(id, ample, alt) {
    const taula = document.getElementById(id);
    if (taula) {
      taula.style.width = ample;
      taula.style.height = alt;
    }
  }
}
