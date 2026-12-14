/* Versione di prova: il modulo non invia nulla, mostra solo la pagina di grazie. */
document.getElementById('modulo').addEventListener('submit', function (e) {
  e.preventDefault();
  this.hidden = true;
  document.getElementById('modulo-titolo').hidden = true;
  var g = document.getElementById('grazie'); g.hidden = false; g.scrollIntoView({ block: 'center' });
});
var fisso = document.querySelector('.bottone-fisso'), visti = new Set();
var oss = new IntersectionObserver(function (v) {
  v.forEach(function (x) { if (x.isIntersecting) visti.add(x.target); else visti.delete(x.target); });
  fisso.classList.toggle('via', visti.size > 0);
});
[document.querySelector('.hero .bottone'), document.getElementById('join')].forEach(function (el) { oss.observe(el); });
