// Avant l'affichage, pour éviter un éclair blanc.
try { const t = localStorage.getItem('aletheia.theme'); if (t) document.documentElement.dataset.theme = t; } catch {}
