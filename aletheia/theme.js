// Un des quatre thèmes, ou rien : suivre l'appareil. Avant l'affichage, pour éviter un éclair. L'appli Android dit elle-même si le téléphone est en sombre.
const FONDS = { sombre: '#0b0c0f', 'sombre-doux': '#20232a', 'clair-doux': '#f5efe3', clair: '#ffffff' };
function habiller() {
  let t = null; try { t = localStorage.getItem('aletheia.theme'); } catch {}
  if (!FONDS[t]) t = window.Natif ? (window.Natif.sombre() ? 'sombre' : 'clair') : null;
  if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  document.querySelectorAll('meta[name=theme-color]').forEach((m) => { m.content = FONDS[t] || (m.media.includes('dark') ? FONDS.sombre : FONDS.clair); });
  if (window.Natif) window.Natif.barres(FONDS[t], t.startsWith('sombre'));
}
// Chaque bouton porte son propre thème : il montre ce qu'il donne.
const choixTheme = (h) => {
  let ici = ''; try { ici = localStorage.getItem('aletheia.theme') || ''; } catch {}
  const z = h('div', { class: 'themes', role: 'group', 'aria-label': 'Thème' }, [['sombre', 'Sombre'], ['sombre-doux', 'Sombre doux'], ['clair-doux', 'Clair doux'], ['clair', 'Clair'], ['', "Comme l'appareil"]].map(([v, n]) => h('button', { type: 'button', 'data-theme': v || null, class: v ? null : 'suivre', 'aria-pressed': String(ici === v), onclick: (e) => {
    try { v ? localStorage.setItem('aletheia.theme', v) : localStorage.removeItem('aletheia.theme'); } catch {}
    habiller(); for (const b of z.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, n)));
  return z;
};
habiller();
