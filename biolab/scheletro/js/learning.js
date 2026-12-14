/* Learning (brief di Emi 12/12/2026): workshop online Upcoming / Past e griglia Selected Learning Experiences.
   Upcoming o Past lo decide la data in contenuti.js: passata la data, il workshop scivola da solo tra i Past
   (senza prezzo né iscrizione). Un workshop con daConfermare: true appare tra gli Upcoming marcato "To be confirmed". */
(function () {
  var E = window.EMI || {};
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var oggi = new Date().toISOString().slice(0, 10);
  var dataLunga = function (d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
  var dataBreve = function (d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };
  var pagina = function (w) { return w.pagina || ('workshop.html?w=' + w.slug); };
  var fotoSito = function (f) { return f && f.indexOf('../') === 0 ? f.slice(3) : f; }; /* le foto in ../img valgono dalla cartella biolab online */
  var ws = (E.workshops || []).slice();

  /* UPCOMING */
  var up = ws.filter(function (w) { return w.daConfermare || (w.data && w.data >= oggi); }).sort(function (a, b) { return (a.data || 'z') < (b.data || 'z') ? -1 : 1; });
  var boxUp = document.querySelector('.lr-upcoming-lista');
  if (boxUp) {
    if (!up.length) {
      boxUp.innerHTML = '<div class="lr-vuoto"><p class="lr-vuoto-titolo">No upcoming dates at the moment.</p>' +
        '<p>New online workshops are announced in the newsletter.</p><a class="lr-link" href="#newsletter">Join the newsletter <i>→</i></a></div>';
    } else {
      boxUp.innerHTML = up.map(function (w) {
        var righe = [
          ['Date', w.data ? dataLunga(w.data) : 'To be confirmed'],
          ['Time', w.ora || 'To be confirmed'],
          ['Duration', w.durata || 'To be confirmed'],
          ['Format', 'Online · live on Google Meet'],
          ['Price', w.prezzo || 'To be confirmed'],
          ['Materials', w.materiali || 'The full list arrives after booking'],
          ['Registration', 'Through the workshop page']
        ];
        return '<article class="lr-up">' +
          '<figure class="lr-up-foto">' + (w.foto ? '<img data-vera src="' + esc(fotoSito(w.foto)) + '" alt="' + esc(w.titolo) + '" loading="lazy">' : '<div class="lr-segnaposto"><span>Workshop visual</span></div>') + '</figure>' +
          '<div class="lr-up-testo">' + (w.daConfermare ? '<p class="lr-dc">To be confirmed</p>' : '') +
          '<h4>' + esc(w.titoloLearning || w.titolo) + '</h4>' +
          '<p class="lr-up-desc">' + esc(w.sottotitolo || '') + '</p>' +
          '<dl class="lr-dati">' + righe.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
          '<a class="lr-cta" href="' + esc(pagina(w)) + '">Book your place <i>→</i></a></div></article>';
      }).join('');
    }
  }

  /* PAST: documentazione, niente prezzo né iscrizione */
  var past = ws.filter(function (w) { return !w.daConfermare && w.data && w.data < oggi; }).sort(function (a, b) { return a.data < b.data ? 1 : -1; });
  var boxPast = document.querySelector('.lr-past-lista');
  if (boxPast) {
    boxPast.innerHTML = past.length ? past.map(function (w) {
      var foto = w.fotoPassato || fotoSito(w.foto);
      return '<article class="lr-pa">' +
        '<figure>' + (foto ? '<img data-vera src="' + esc(foto) + '" alt="' + esc(w.titolo) + ', documentation" loading="lazy">' : '<div class="lr-segnaposto"><span>Documentation photo</span></div>') + '</figure>' +
        '<div><p class="lr-anno">' + esc(dataBreve(w.data)) + ' · Online</p><h4>' + esc(w.titoloLearning || w.titolo) + '</h4>' +
        '<p>' + esc(w.descrizionePassato || w.sottotitolo || '') + '</p>' +
        (w.risorse ? '<p class="lr-risorse">' + esc(w.risorse) + '</p>' : '') +
        '<a class="lr-cta lr-cta-chiara" href="' + esc(pagina(w)) + '">View workshop <i>→</i></a></div></article>';
    }).join('') : '<p class="lr-vuoto-titolo">Past editions will appear here.</p>';
  }

  /* SELECTED LEARNING EXPERIENCES: griglia editoriale, ogni voce apre la sua pagina */
  var griglia = document.querySelector('.lr-griglia-esp');
  if (griglia && E.esperienze) {
    griglia.innerHTML = E.esperienze.map(function (x, i) {
      var c = x.copertina || {};
      var media = c.src ? '<img data-vera src="' + esc(c.src) + '" alt="' + esc(c.alt) + '" loading="lazy">'
        : '<div class="lr-segnaposto"><span>Photo to come<br><small>' + esc(c.segnaposto || '') + '</small></span></div>';
      return '<a class="lr-esp lr-esp-' + (i % 6) + '" href="experience.html?id=' + esc(x.id) + '">' +
        '<figure>' + media + '</figure>' +
        '<p class="lr-esp-meta">' + esc(x.ente) + '<br>' + esc(x.luogo) + ' · ' + esc(x.anno) + '</p>' +
        '<h3>' + esc(x.titolo) + '</h3>' +
        '<p class="lr-esp-sintesi">' + esc(x.sintesi) + '</p>' +
        '<span class="lr-vai">Read more <i>→</i></span></a>';
    }).join('');
  }

  /* link "Join the newsletter": porta al modulo nel piede */
  var f = document.querySelector('.piede .news');
  if (f) { var col = f.parentNode; col.id = 'newsletter'; }
})();
