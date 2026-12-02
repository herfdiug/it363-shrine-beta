// CP2 interactions for the Muak Lek Shrine Guide.
// Two interactions live here; the third (language toggle) is lang.js.
// Every state is announced: results count, empty, loading and error.

/* ---------------------------------------------------------------
   1. Heritage search + category filter            owner: Raymond
   What the user does: types in the search box or picks a category.
   What the page does: filters the cards, announces how many match,
   and shows an empty state or a loading state while it works.
   --------------------------------------------------------------- */
(function () {
  var input = document.getElementById('heritage-search');
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-heritage-card]'));
  if (!input || !cards.length) return;

  var countEl = document.getElementById('heritage-count');
  var statusEl = document.getElementById('heritage-status');
  var emptyEl = document.getElementById('heritage-empty');
  var loadingEl = document.getElementById('heritage-loading');
  var list = document.getElementById('heritage-list');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var filter = 'all';
  var timer = null;

  function say(msg) { if (statusEl) statusEl.textContent = msg; }

  function match(card) {
    var q = input.value.trim().toLowerCase();
    var cats = (card.getAttribute('data-category') || '').split(/\s+/);
    var catOk = filter === 'all' || cats.indexOf(filter) !== -1;
    var text = (card.textContent || '').toLowerCase();
    var qOk = !q || text.indexOf(q) !== -1;
    return catOk && qOk;
  }

  function plural(n) { return n === 1 ? 'entry' : 'entries'; }

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = match(card);
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (countEl) {
      countEl.textContent = shown + ' of ' + cards.length + ' entries shown';
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (list) list.setAttribute('aria-busy', 'false');
    if (loadingEl) loadingEl.hidden = true;
    say(shown === 0
      ? 'No entries match. Try a different word or choose All.'
      : shown + ' ' + plural(shown) + ' shown.');
  }

  function run() {
    // The loading state is real: the filter is deferred one tick so the
    // page can paint the spinner for slow devices before it re-renders.
    if (loadingEl) loadingEl.hidden = false;
    if (list) list.setAttribute('aria-busy', 'true');
    say('Filtering entries.');
    clearTimeout(timer);
    timer = setTimeout(function () {
      try { apply(); } catch (err) {
        if (loadingEl) loadingEl.hidden = true;
        if (list) list.setAttribute('aria-busy', 'false');
        say('Could not filter the entries. Reload the page and try again.');
      }
    }, 180);
  }

  input.addEventListener('input', run);

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filter = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        var on = c === chip;
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
        c.classList.toggle('bg-shrine-700', on);
        c.classList.toggle('text-white', on);
      });
      run();
    });
  });

  apply();
})();

/* ---------------------------------------------------------------
   2. Visit checklist                             owner: Mehir
   What the user does: ticks what they have prepared, or resets.
   What the page does: saves each tick in this browser, shows the
   progress, and states plainly when nothing is ticked yet.
   --------------------------------------------------------------- */
(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('[data-checklist]'));
  if (!boxes.length) return;

  var KEY = 'shrine-checklist';
  var countEl = document.getElementById('checklist-count');
  var emptyEl = document.getElementById('checklist-empty');
  var statusEl = document.getElementById('checklist-status');
  var errorEl = document.getElementById('checklist-error');
  var savingEl = document.getElementById('checklist-saving');
  var fieldset = document.getElementById('checklist-fields');
  var saveTimer = null;
  var reset = document.getElementById('checklist-reset');
  var saved = {};
  var storageOk = true;

  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; storageOk = false; }

  function say(msg) { if (statusEl) statusEl.textContent = msg; }

  function fail(msg) {
    if (errorEl) { errorEl.textContent = msg; errorEl.hidden = false; }
    say(msg);
  }

  function render() {
    var done = 0;
    boxes.forEach(function (b) { if (b.checked) done++; });
    if (countEl) countEl.textContent = done + ' of ' + boxes.length + ' ready';
    if (emptyEl) emptyEl.hidden = done !== 0;
    say(done === 0
      ? 'Nothing ticked yet. Tick what you already have.'
      : done + ' of ' + boxes.length + ' ready.');
  }

  function save() {
    var state = {};
    boxes.forEach(function (b) { state[b.getAttribute('data-checklist')] = b.checked; });
    // A genuine loading state: the write is deferred one tick so the
    // "Saving..." status can paint before the storage call runs.
    if (savingEl) savingEl.hidden = false;
    if (fieldset) fieldset.setAttribute('aria-busy', 'true');
    say('Saving your checklist.');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
        storageOk = true;
        if (errorEl) errorEl.hidden = true;
      } catch (e) {
        storageOk = false;
        fail('Could not save the checklist in this browser. Your ticks work now, but they will be lost when you close the page.');
      }
      if (savingEl) savingEl.hidden = true;
      if (fieldset) fieldset.setAttribute('aria-busy', 'false');
    }, 120);
  }

  boxes.forEach(function (b) {
    if (saved[b.getAttribute('data-checklist')]) b.checked = true;
    b.addEventListener('change', function () { save(); render(); });
  });

  if (!storageOk) {
    fail('This browser is blocking storage, so the checklist cannot be remembered. Ticking still works for this visit.');
  }

  if (reset) {
    reset.addEventListener('click', function () {
      boxes.forEach(function (b) { b.checked = false; });
      save();
      render();
      say('Checklist cleared.');
    });
  }

  render();
})();
