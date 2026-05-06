// Sticky nav scroll state
(() => {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 8) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Helpers
const el = (tag, opts = {}, ...children) => {
  const node = document.createElement(tag);
  if (opts.class) node.className = opts.class;
  if (opts.text != null) node.textContent = opts.text;
  if (opts.href) node.setAttribute('href', opts.href);
  for (const child of children) {
    if (child == null) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
};

// Procedures tabs
(() => {
  const groups = [
    {
      title: 'Face',
      blurb: 'Refinements that read as restoration, never reinvention.',
      items: [
        { name: 'Deep‑Plane Facelift', meta: 'Signature' },
        { name: 'Rhinoplasty', meta: 'Open · Closed' },
        { name: 'Upper & Lower Blepharoplasty' },
        { name: 'Brow Lift' },
        { name: 'Chin Augmentation' },
        { name: 'Facial Fat Grafting' },
        { name: 'Upper Lip Lift' },
        { name: 'Otoplasty' },
      ],
    },
    {
      title: 'Breast',
      blurb: 'Proportion and silhouette, considered together.',
      items: [
        { name: 'Breast Augmentation', meta: 'Implant or Fat' },
        { name: 'Breast Lift (Mastopexy)' },
        { name: 'Breast Reduction' },
        { name: 'Implant Exchange' },
        { name: 'Explant & Capsulectomy' },
        { name: 'Revision Breast Surgery' },
        { name: 'Gender‑Affirming Top Surgery' },
        { name: 'Male Breast Reduction' },
      ],
    },
    {
      title: 'Body',
      blurb: 'Contouring after weight loss, pregnancy, and time.',
      items: [
        { name: 'Mommy Makeover', meta: 'Signature' },
        { name: 'Tummy Tuck (Abdominoplasty)' },
        { name: 'Body Lift & Extended Abdominoplasty' },
        { name: 'Liposuction & BodyTite' },
        { name: 'Brazilian Butt Lift' },
        { name: 'Thigh Lift' },
        { name: 'Upper Arm Lift' },
        { name: 'Vaginal Rejuvenation' },
      ],
    },
    {
      title: 'Med Spa',
      blurb: 'Non‑surgical maintenance, performed by clinicians.',
      items: [
        { name: 'Morpheus8 RF Microneedling' },
        { name: 'Neurotoxin (Botox · Dysport)' },
        { name: 'Dermal Fillers' },
        { name: 'Sculptra Bio‑Stimulator' },
        { name: 'SkinPen Microneedling' },
        { name: 'Laser Resurfacing' },
        { name: 'HydraFacial' },
        { name: 'ZO Skin Health' },
      ],
    },
  ];

  const tabs = document.querySelectorAll('.proc-tab');
  const list = document.getElementById('proc-list');
  const blurb = document.getElementById('proc-blurb');
  const figureLabel = document.getElementById('proc-figure-label');

  const render = (idx) => {
    const g = groups[idx];
    blurb.textContent = `"${g.blurb}"`;
    figureLabel.textContent = `${g.title} editorial`;

    list.replaceChildren(...g.items.map((item) => {
      const row = el('div', { class: 'proc-item-row' },
        el('span', { class: 'proc-item-name', text: item.name }),
        el('span', { class: 'proc-item-arrow', text: '→' })
      );
      const link = el('a', { class: 'proc-item', href: '#' }, row);
      if (item.meta) {
        link.appendChild(el('span', { class: 'eyebrow eyebrow--gold', text: item.meta }));
      }
      return link;
    }));

    tabs.forEach((tab, i) => {
      const num = tab.querySelector('.proc-tab-num');
      const n = String(i + 1).padStart(2, '0');
      if (i === idx) {
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        num.textContent = `${n} / Selected`;
      } else {
        tab.classList.remove('is-active');
        tab.setAttribute('aria-selected', 'false');
        num.textContent = n;
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => render(parseInt(tab.dataset.tab, 10)));
  });
  render(0);
})();

// Results gallery tabs
(() => {
  const cases = {
    Face: ['Deep‑plane facelift', 'Rhinoplasty', 'Blepharoplasty', 'Lip lift', 'Brow lift', 'Chin augmentation'],
    Breast: ['Augmentation', 'Lift with implant', 'Reduction', 'Revision', 'Explant', 'Augmentation'],
    Body: ['Mommy makeover', 'Tummy tuck', 'Liposuction', 'BBL', 'Body lift', 'Arm lift'],
  };

  const grid = document.getElementById('gallery-grid');
  const pills = document.querySelectorAll('.tab-pill');

  const buildImgWrap = (label, tagClass) => {
    const ph = el('div', { class: 'ph' }, el('span', { class: 'ph-label', text: label }));
    const tag = el('span', { class: `gallery-tag ${tagClass}`, text: label });
    return el('div', { class: 'gallery-img-wrap' }, ph, tag);
  };

  const render = (tab) => {
    const items = cases[tab];
    grid.replaceChildren(...items.map((name, i) => {
      const pair = el('div', { class: 'gallery-pair' },
        buildImgWrap('Before', 'gallery-tag--before'),
        buildImgWrap('After', 'gallery-tag--after')
      );
      const meta = el('div', { class: 'gallery-meta' },
        el('div', { class: 'gallery-meta-name', text: name }),
        el('div', { class: 'eyebrow', text: `Case 0${i + 1}` })
      );
      return el('div', { class: 'gallery-card' }, pair, meta);
    }));

    pills.forEach((p) => {
      if (p.dataset.resultsTab === tab) p.classList.add('is-active');
      else p.classList.remove('is-active');
    });
  };

  pills.forEach((p) => {
    p.addEventListener('click', () => render(p.dataset.resultsTab));
  });
  render('Face');
})();

// Contact form
(() => {
  const form = document.getElementById('consult-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you. Our patient coordinator will be in touch.');
    form.reset();
  });
})();
