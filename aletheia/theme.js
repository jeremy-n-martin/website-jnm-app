// Avant l'affichage, pour éviter un éclair blanc. L'appli Android dit elle-même si le téléphone est en sombre.
function habiller() {
  let t = null; try { t = localStorage.getItem('aletheia.theme'); } catch {}
  if (!t && window.Natif) t = window.Natif.sombre() ? 'sombre' : 'clair';
  if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  if (window.Natif) window.Natif.barres(t === 'sombre');
}
habiller();
