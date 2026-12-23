// The year slider on the home page. Each earlier year is a <template> in index.html
// that replaces the top of the page while it is selected.
(function () {
  var stage = document.getElementById('stage');
  var panel = document.getElementById('years');
  var slider = document.getElementById('year');
  var note = document.getElementById('year-note');
  var buttons = panel.querySelectorAll('.stops button');
  var today = stage.firstElementChild;

  var years = [
    { name: '1996', id: 'y1996', note: 'How this page might have looked the year I started my career.' },
    { name: '2006', id: 'y2006', note: 'How it might have looked the year I joined Accenture. Everything was glossy.' },
    { name: 'March 2026', id: 'y2026', note: 'This one is real. A team of AI agents built it for me in OpenClaw, and it still works.' },
    { name: 'Today', note: 'Rebuilt in December 2026 with Claude Opus 5.6. Same guy, better tools.' }
  ];
  var current = 3;

  function show(i) {
    slider.value = i;
    slider.setAttribute('aria-valuetext', years[i].name);
    note.textContent = years[i].note;
    buttons.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); });
    if (i === current) return;
    current = i;

    // The years differ in height, so keep the slider under the visitor's finger.
    var before = panel.getBoundingClientRect().top;
    var template = years[i].id && document.getElementById(years[i].id);
    stage.replaceChildren(template ? template.content.cloneNode(true) : today);
    window.scrollBy({ top: panel.getBoundingClientRect().top - before, behavior: 'instant' });
  }

  slider.addEventListener('input', function () { show(Number(slider.value)); });
  buttons.forEach(function (b, n) { b.addEventListener('click', function () { show(n); }); });
  panel.hidden = false;
  show(3);
})();
