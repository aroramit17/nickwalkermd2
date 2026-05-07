// Helpers
const el = (tag, opts = {}, ...children) => {
  const node = document.createElement(tag);
  if (opts.class) node.className = opts.class;
  if (opts.text != null) node.textContent = opts.text;
  if (opts.href) node.setAttribute('href', opts.href);
  if (opts.attrs) for (const k in opts.attrs) node.setAttribute(k, opts.attrs[k]);
  for (const child of children) {
    if (child == null) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
};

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

// Mobile nav toggle
(() => {
  const nav = document.getElementById('site-nav');
  const toggle = document.getElementById('nav-mobile-toggle');
  if (!nav || !toggle) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-mobile-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
})();

// Nav dropdowns (click toggle, supports keyboard + outside-click close)
(() => {
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  dropdowns.forEach((dd) => {
    const btn = dd.querySelector('.nav-dropdown-toggle');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dd.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      dropdowns.forEach((other) => {
        if (other !== dd) {
          other.classList.remove('is-open');
          other.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });
  document.addEventListener('click', (e) => {
    dropdowns.forEach((dd) => {
      if (!dd.contains(e.target)) {
        dd.classList.remove('is-open');
        dd.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach((dd) => {
        dd.classList.remove('is-open');
        dd.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
})();

// Marquee population (text-only credentials)
(() => {
  const track = document.getElementById('marquee-track');
  if (!track) return;
  const items = [
    'American Board of Plastic Surgery',
    'American Society of Plastic Surgeons',
    'Texas Society of Plastic Surgeons',
    'Dallas Society of Plastic Surgeons',
    'Texas Super Doctors · Rising Stars 2025',
    'Top Doctor · D Magazine 2023',
    'Living Magazine · Best of Readers’ Choice 2021',
    'Wake Forest University · Trained',
    'LSU School of Medicine · MD',
    'Operation Smile · Volunteer Surgeon',
    'Hablamos Español',
  ];
  const all = [...items, ...items];
  const dot = () => el('span', { class: 'marquee-dot', attrs: { 'aria-hidden': 'true' } });
  track.replaceChildren(...all.map((text) =>
    el('span', { class: 'marquee-item' }, text, dot())
  ));
})();

// Procedures tabs (homepage only)
(() => {
  const list = document.getElementById('proc-list');
  if (!list) return;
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
        { name: 'Areola Reduction & Peri‑Areolar Lift' },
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
        { name: 'Submental Liposuction' },
      ],
    },
    {
      title: 'Med Spa',
      blurb: 'Non‑surgical maintenance, performed by clinicians.',
      items: [
        { name: 'Laser Treatments', meta: 'Harmony XL Pro · Sciton Joule', href: 'medspa-laser.html' },
        { name: 'Dermabrasion', href: 'medspa-dermabrasion.html' },
        { name: 'Morpheus8 RF Microneedling' },
        { name: 'Neurotoxin (Botox · Dysport)' },
        { name: 'Dermal Fillers' },
        { name: 'Sculptra Bio‑Stimulator' },
        { name: 'HydraFacial' },
        { name: 'ZO Skin Health' },
      ],
    },
  ];

  const tabs = document.querySelectorAll('.proc-tab');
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
      const link = el('a', { class: 'proc-item', href: item.href || '#' }, row);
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

// i18n — Español toggle
(() => {
  const dict = {
    en: {},
    es: {
      'topbar.welcome': 'Aceptando nuevos pacientes · Frisco, Texas',
      'topbar.portal': 'Portal del Paciente',
      'nav.procedures': 'Procedimientos',
      'nav.about': 'Sobre el Dr.',
      'nav.results': 'Resultados',
      'nav.medspa': 'Med Spa',
      'nav.laser': 'Tratamientos Láser',
      'nav.dermabrasion': 'Dermabrasión',
      'nav.journal': 'Diario',
      'nav.schedule': 'Agendar',
      'hero.eyebrow': 'Est. 2018 · Certificado por la Junta',
      'hero.h1': 'El arte del<br><span class="ital">resultado</span> natural.',
      'hero.lede': 'Cirugía estética y reconstructiva personalizada del Dr. Nicholas Walker — un cirujano plástico certificado por la junta que ejerce en Frisco, Texas, donde cada procedimiento se adapta al individuo.',
      'cta.consult': 'Solicitar una Consulta',
      'cta.results': 'Ver Resultados →',
      'stat.procedures': 'Procedimientos',
      'stat.experience': 'Experiencia',
      'stat.rating': 'Calificación',
      'hero.feature.kicker': 'Destacado',
      'hero.feature.title': 'Estiramiento facial de plano profundo, refinado para el rostro moderno.',
      'hero.feature.link': 'Leer más →',
      'proc.kicker': 'I · Procedimientos',
      'proc.h2': 'Diseñado en torno a<br><span class="ital">tu anatomía.</span>',
      'proc.blurb': "La práctica del Dr. Walker abarca cirugía cosmética y reconstructiva del rostro, los senos y el cuerpo, junto con un Med Spa interno para cuidados continuos. Cada plan se personaliza en consulta, en privado.",
      'dr.kicker': 'II · El Cirujano',
      'dr.h2': 'Una década de<br>práctica. Una<br><span class="ital">vida</span> de detalle.',
      'dr.body1': 'El Dr. Walker obtuvo su título de medicina en LSU School of Medicine antes de completar su rigurosa formación en cirugía plástica en Wake Forest University. Es autor de trabajos revisados por pares sobre contorno corporal, reconstrucción mamaria y estética facial, y ha dictado conferencias en encuentros nacionales.',
      'dr.body2': 'Su filosofía es sencilla: un resultado bello es aquel que no se anuncia.',
      'dr.cta': 'Conoce al Dr. Walker →',
      'res.kicker': 'III · Resultados',
      'res.h2': 'Antes, después,<br><span class="ital">siempre honesto.</span>',
      'res.cta': 'Ver Galería Completa — 240+ Casos',
      'exp.kicker': 'IV · La Experiencia',
      'exp.h2': 'Atención concierge desde<br>la primera llamada<br><span class="ital">hasta el resultado final.</span>',
      'exp.s1.t': 'Consulta',
      'exp.s1.d': 'Una reunión privada de 60 minutos con el Dr. Walker — revisión de objetivos, anatomía y una conversación sincera sobre las opciones. Sin presión, sin venta agresiva.',
      'exp.s2.t': 'Plan a la Medida',
      'exp.s2.d': 'Un plan quirúrgico por escrito con imágenes, cronograma de recuperación, precios todo incluido y un coordinador dedicado.',
      'exp.s3.t': 'Cirugía',
      'exp.s3.d': 'Realizada en nuestra suite quirúrgica acreditada por AAAHC o en hospital asociado, por el Dr. Walker, con anestesia certificada.',
      'exp.s4.t': 'Recuperación',
      'exp.s4.d': 'Masaje linfático interno, manejo de cicatrices, protocolos ZO Skin Health y seguimiento concierge durante el tiempo que necesites.',
      'tst.kicker': 'V · En Sus Palabras',
      'tst.h2': 'Cartas<br>de <span class="ital">pacientes.</span>',
      'tst.meta': '312 reseñas verificadas · Google · RealSelf',
      'jrnl.kicker': 'VI · Diario',
      'jrnl.h2': 'Notas desde la<br><span class="ital">práctica.</span>',
      'jrnl.cta': 'Todos los Artículos →',
      'ctc.kicker': 'VII · Comenzar',
      'ctc.h2': 'Agenda una<br><span class="ital">consulta</span><br>privada.',
      'ctc.lede': 'Responderemos en un día hábil. Todas las consultas son confidenciales.',
      'ctc.book': 'Reservar en Línea →',
      'ctc.office': 'Oficina',
      'ctc.direct': 'Directo',
      'form.first': 'Nombre',
      'form.last': 'Apellido',
      'form.email': 'Correo',
      'form.phone': 'Teléfono',
      'form.proc': 'Procedimiento de interés',
      'form.msg': 'Mensaje',
      'form.submit': 'Solicitar Consulta →',
      'form.disc': 'Al enviar, aceptas nuestra política de privacidad. No para emergencias.',
      'ftr.blurb': 'Cirugía estética y reconstructiva personalizada en el norte de Texas, solo con cita.',
      'ftr.book': 'Reservar en Línea',
      'ftr.col.proc': 'Procedimientos',
      'ftr.col.prac': 'Práctica',
      'ftr.col.pat': 'Pacientes',
      'ftr.col.fol': 'Síguenos',
      'about.h1': 'Sobre el Dr. Nicholas Walker',
      'gal.h1': 'Galería Antes &amp; Después',
      'laser.h1': 'Tratamientos Láser',
      'derm.h1': 'Dermabrasión',
    },
  };

  const STORAGE_KEY = 'wps-lang';
  const apply = (lang) => {
    document.documentElement.lang = lang;
    const map = dict[lang] || {};
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (!node.dataset.i18nOriginal) node.dataset.i18nOriginal = node.textContent;
      node.textContent = lang === 'es' && map[key] ? map[key] : node.dataset.i18nOriginal;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.getAttribute('data-i18n-html');
      if (!node.dataset.i18nOriginal) node.dataset.i18nOriginal = node.innerHTML;
      // i18n source strings come from the trusted dict literal above
      // eslint-disable-next-line no-unsanitized/property
      node.innerHTML = lang === 'es' && map[key] ? map[key] : node.dataset.i18nOriginal;
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
  };

  const stored = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; } })();
  if (stored === 'es') apply('es');

  const toggle = document.getElementById('lang-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = document.documentElement.lang === 'es' ? 'en' : 'es';
      apply(next);
    });
  }
})();
