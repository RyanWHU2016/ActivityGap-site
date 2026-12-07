// Shared navigation, talk order and chart tooltips for the ActivityGap results site.
// Shared file: change it in a small PR.
// NAV is the order of the talk: the top menu, the "Part N of M" label, the
// previous/next buttons at the bottom of every page and the overview's list of parts all follow it. Reorder or add
// a line here, and every page follows.
const NAV = [
  ['index.html', 'Overview', 'The question, how we test it, and the headline results.'],
  ['replication.html', 'Starting point', 'Before building on Althoff et al. (2017), we reproduce the correlations we rely on.'],
  ['data.html', 'Data', 'How the city and county tables were built, and what the data can and cannot support.'],
  ['layer1.html', 'Layer 1 · Cities', 'Which built-environment features predict step inequality across 69 US cities, and does inequality track health?'],
  ['layer2.html', 'Layer 2 · Counties', 'Does the built environment improve county health predictions beyond demographics?'],
  ['explain.html', 'What drives predictions', 'Which inputs the county models lean on, and how much the 12 inputs overlap.'],
  ['bias.html', 'Where models miss', 'Held-out errors by county income, racial composition and state.'],
  ['ablation.html', 'Feature deletion', 'Does dropping strongly correlated inputs improve prediction?'],
  ['atlas.html', 'County atlas', 'Explore observed values, predictions and errors county by county.'],
];

(function () {
  const here = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  const at = NAV.findIndex(([href]) => href === here);

  const nav = document.getElementById('site-nav');
  if (nav) {
    for (const [href, label] of NAV) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      if (href === here) a.setAttribute('aria-current', 'page');
      nav.append(a);
    }
  }

  const kicker = document.getElementById('part');
  if (kicker && at >= 0) kicker.textContent = `Part ${at + 1} of ${NAV.length} · ${NAV[at][1]}`;

  const pager = document.getElementById('pager');
  if (pager && at >= 0) {
    const link = (index, direction) => {
      const [href, label, teaser] = NAV[index];
      const a = document.createElement('a');
      a.href = href;
      a.className = direction;
      const small = document.createElement('span');
      small.className = 'dir';
      small.textContent = direction === 'next' ? `Next · Part ${index + 1}` : `Previous · Part ${index + 1}`;
      const title = document.createElement('strong');
      title.textContent = direction === 'next' ? `${label} →` : `← ${label}`;
      a.append(small, title);
      if (direction === 'next') {
        const p = document.createElement('span');
        p.className = 'teaser';
        p.textContent = teaser;
        a.append(p);
      }
      return a;
    };
    if (at > 0) pager.append(link(at - 1, 'prev'));
    if (at < NAV.length - 1) pager.append(link(at + 1, 'next'));
  }

  const roadmap = document.getElementById('roadmap');
  if (roadmap) {
    NAV.forEach(([href, label, teaser], index) => {
      if (href === here) return;
      const item = document.createElement('li');
      const a = document.createElement('a');
      a.href = href;
      const n = document.createElement('span');
      n.className = 'n';
      n.textContent = String(index + 1).padStart(2, '0');
      const title = document.createElement('span');
      title.className = 't';
      title.textContent = label;
      const text = document.createElement('span');
      text.className = 'q';
      text.textContent = teaser;
      a.append(n, title, text);
      item.append(a);
      roadmap.append(item);
    });
  }

  // Chart marks carry data-value / data-label / data-color; the tooltip shows the value first.
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  document.body.append(tip);
  function show(mark, x, y) {
    const value = document.createElement('strong');
    value.textContent = mark.dataset.value;
    const label = document.createElement('span');
    const key = document.createElement('i');
    key.style.background = mark.dataset.color || 'var(--ink-2)';
    label.append(key, document.createTextNode(mark.dataset.label));
    tip.replaceChildren(value, label);
    tip.hidden = false;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.min(x + 14, innerWidth - w - 8) + 'px';
    tip.style.top = (y + h + 22 > innerHeight ? y - h - 12 : y + 16) + 'px';
  }
  document.addEventListener('pointermove', (event) => {
    const mark = event.target.closest && event.target.closest('[data-value]');
    if (mark) show(mark, event.clientX, event.clientY);
    else tip.hidden = true;
  });
  document.addEventListener('focusin', (event) => {
    const mark = event.target.closest && event.target.closest('[data-value]');
    if (!mark) return;
    const box = mark.getBoundingClientRect();
    show(mark, box.left + box.width / 2, box.top + box.height / 2);
  });
  document.addEventListener('focusout', () => { tip.hidden = true; });
  document.addEventListener('scroll', () => { tip.hidden = true; }, {passive: true});
})();
