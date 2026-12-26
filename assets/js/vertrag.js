/* Kündigung und Widerruf: schickt das Formular an das Google-Script (Quelle: Projekte/Kuendigung-Widerruf-Formular) */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwyFfE-FR61FnjPkduy698pwWieYFBlJvnS_sOBROCnNlONcd0i5rJDqUS_uxJw6TAKKA/exec';
  var f = document.getElementById('vform'); if (!f) return;
  var en = f.getAttribute('data-lang-form') === 'en', typ = f.getAttribute('data-typ'), k = typ === 'kuendigung';
  var $ = function (i) { return document.getElementById(i); };
  var T = function (d, e) { return en ? e : d; };
  var err = $('verr'), btn = $('vsend'), label = btn.textContent;
  var id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'v' + Date.now() + '-' + Math.random().toString(36).slice(2, 12);
  var val = function (n) { var e = f.elements[n]; return e ? String(e.value || '').trim() : ''; };
  function toggle() {
    $('v-grund-f').hidden = val('art') !== 'ausserordentlich';
    $('v-datum-f').hidden = val('wann') !== 'datum';
  }
  if (k) { f.addEventListener('change', toggle); toggle(); }

  function text(d) {
    var z = [k ? T('Hiermit kündige ich den folgenden Vertrag.', 'I hereby cancel the following contract.') : T('Hiermit widerrufe ich den folgenden Vertrag.', 'I hereby withdraw from the following contract.'),
      'Name: ' + d.name, T('E-Mail: ', 'Email: ') + d.email, T('Vertrag: ', 'Contract: ') + d.vertrag];
    if (d.zusatz) z.push(T('Weitere Angaben: ', 'Further details: ') + d.zusatz);
    if (k) {
      z.push(T('Art: ', 'Type: ') + (d.art === 'ausserordentlich' ? T('außerordentliche Kündigung aus wichtigem Grund', 'extraordinary cancellation for good cause') : T('ordentliche Kündigung', 'ordinary cancellation')));
      if (d.grund) z.push(T('Grund: ', 'Reason: ') + d.grund);
      z.push(T('Vertragsende: ', 'Contract to end: ') + (d.datum ? T('zum ', 'on ') + d.datum.split('-').reverse().join('.') : T('zum nächstmöglichen Zeitpunkt', 'at the earliest possible date')));
    }
    return z.join('\n');
  }
  function fehler(msg, feld) {
    err.textContent = msg; err.hidden = false;
    if (feld) { feld.setAttribute('aria-invalid', 'true'); feld.focus(); }
  }
  function mailFallback(d) {
    err.textContent = T('Das Absenden hat nicht geklappt. Versuch es noch einmal oder schick mir deine Erklärung direkt: ', 'Sending did not work. Please try again or send me your declaration directly: ');
    var a = document.createElement('a');
    a.href = 'mailto:tayfun@tayfunctional.de?subject=' + encodeURIComponent(k ? T('Kündigung', 'Cancellation') : T('Widerruf', 'Withdrawal')) + '&body=' + encodeURIComponent(text(d));
    a.textContent = T('Mail öffnen', 'open email'); err.appendChild(a); err.hidden = false;
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (btn.disabled) return;
    err.hidden = true; f.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    var d = { id: id, typ: typ, lang: en ? 'en' : 'de', name: val('name'), email: val('email'), vertrag: val('vertrag'), zusatz: val('zusatz'), website: val('website') };
    if (k) { d.art = val('art'); d.grund = d.art === 'ausserordentlich' ? val('grund') : ''; d.datum = val('wann') === 'datum' ? val('datum') : ''; }
    if (!d.name) return fehler(T('Bitte trag deinen Namen ein.', 'Please enter your name.'), $('v-name'));
    if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(d.email)) return fehler(T('Bitte prüf deine E-Mail-Adresse.', 'Please check your email address.'), $('v-email'));
    if (!d.vertrag) return fehler(T('Bitte wähl den Vertrag aus.', 'Please choose the contract.'), $('v-vertrag'));
    if (k && d.art === 'ausserordentlich' && !d.grund) return fehler(T('Bitte nenn kurz den Grund.', 'Please give a short reason.'), $('v-grund'));
    if (k && val('wann') === 'datum' && !d.datum) return fehler(T('Bitte wähl ein Datum aus.', 'Please choose a date.'), $('v-datum'));
    if (!ENDPOINT) return mailFallback(d);
    btn.disabled = true; btn.textContent = T('Wird gesendet …', 'Sending …');
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    /* text/plain, damit der Browser ohne Vorabfrage senden darf */
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.error || 'server');
        var t = text(d) + '\n' + T('Eingegangen am: ', 'Received on: ') + r.zeit;
        $('vtext').textContent = t;
        $('vinfo').textContent = r.bestaetigt
          ? T('Eingegangen am ' + r.zeit + '. Die Bestätigung ist unterwegs an ' + d.email + '. Schau auch im Spam-Ordner nach.', 'Received on ' + r.zeit + '. The confirmation is on its way to ' + d.email + '. Please check your spam folder too.')
          : T('Eingegangen am ' + r.zeit + '. Die Bestätigungsmail konnte nicht verschickt werden, ich melde mich selbst bei dir. Speicher dir bitte diese Seite.', 'Received on ' + r.zeit + '. The confirmation email could not be sent, I will contact you myself. Please save this page.');
        $('vsave').onclick = function () {
          var a = document.createElement('a'), u = URL.createObjectURL(new Blob(['\ufeff' + t + '\n\n' + T('An: ', 'To: ') + 'Tayfun Ertural, APEX Performance, Grabenfeld 12a, 85077 Manching\n'], { type: 'text/plain;charset=utf-8' }));
          a.href = u; a.download = (k ? T('kuendigung', 'cancellation') : T('widerruf', 'withdrawal')) + '-tayfunctional.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
        };
        f.hidden = true; $('vdone').hidden = false; $('vdone').focus(); $('vdone').scrollIntoView({ block: 'start' });
      })
      .catch(function () { btn.disabled = false; btn.textContent = label; mailFallback(d); })
      .then(function () { clearTimeout(to); });
  });
})();
