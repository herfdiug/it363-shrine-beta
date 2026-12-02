// Bilingual toggle (EN / TH). The choice is remembered between pages, the
// change is announced to screen readers, and a blocked storage read or write
// falls back safely instead of breaking the page.
(function () {
  var KEY = 'shrine-lang';
  var btn = document.getElementById('lang-toggle');
  if (!btn) return;

  var status = document.createElement('span');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  document.body.appendChild(status);

  function say(msg) { status.textContent = msg; }

  function apply(lang, announce) {
    var isThai = lang === 'th';
    document.querySelectorAll('[data-en]').forEach(function (el) { el.hidden = isThai; });
    document.querySelectorAll('[data-th]').forEach(function (el) { el.hidden = !isThai; });
    document.documentElement.lang = isThai ? 'th' : 'en';
    var label = btn.querySelector('[data-lang-label]');
    if (label) label.textContent = isThai ? 'EN' : 'ไทย';
    btn.setAttribute('aria-label', isThai ? 'Switch to English' : 'Switch to Thai');
    btn.setAttribute('aria-pressed', isThai ? 'true' : 'false');
    if (announce) {
      say(isThai ? 'Language switched to Thai' : 'Language switched to English');
    }
  }

  var saved = null;
  var storageOk = true;
  try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; storageOk = false; }

  try {
    apply(saved === 'th' ? 'th' : 'en', false);
  } catch (e) {
    // A page missing its data-en/data-th pairs must not stay blank.
    document.documentElement.lang = 'en';
    say('Could not apply the saved language. Showing English.');
  }

  btn.addEventListener('click', function () {
    var next = document.documentElement.lang === 'th' ? 'en' : 'th';
    // A genuine loading state: mark the switch in progress, let the status
    // paint, then apply on the next tick so a slow device shows it.
    btn.setAttribute('aria-busy', 'true');
    btn.disabled = true;
    say('Switching language…');
    setTimeout(function () {
      try {
        apply(next, true);
      } catch (e) {
        apply('en', false);
        say('Could not switch the language. Staying in English.');
      }
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {
        status.textContent += isThaiMsg(next);
      }
      btn.setAttribute('aria-busy', 'false');
      btn.disabled = false;
    }, 120);
  });

  function isThaiMsg(lang) {
    return lang === 'th'
      ? ' Language switched to Thai, but this browser will not remember it.'
      : ' Language switched to English, but this browser will not remember it.';
  }
})();
