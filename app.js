'use strict';

/* TODO: owner to confirm any placeholder values before launch. */
const SITE_STATS = Object.freeze([
  { value: 70, label: 'Projekte të Përfunduara', description: 'Projekte të suksesshme në të gjithë Kosovën', icon: 'chart' },
  { value: 25, label: 'Vende të Eksportit', description: 'Eksport në 25 vende të ndryshme në botë', icon: 'globe' },
  { value: 1, label: 'Fabrikë e Re', description: 'Fabrikë e ndërtuar për prodhim të zgjeruar', icon: 'factory' },
  { value: 2, label: 'Vite në treg', description: 'Prani e re dhe në zhvillim', icon: 'calendar' },
  { value: 6, label: 'Koleksione dyersh', description: 'Gjashtë koleksione në përzgjedhjen e MS', icon: 'layers' },
  { value: 13, label: 'Sisteme profili në katalog', description: 'Sisteme të listuara në katalog', icon: 'ruler' },
  { value: '2 vjet', label: 'Garanci*', description: 'TODO: owner to confirm garancinë aktuale', icon: 'shield', placeholder: true }
]);

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
let catalogData = null;
let assistantHistory = [];
let activeLightboxIndex = 0;
let lightboxItems = [];
let lightboxStartX = null;
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwlnaqw';
const CHAT_ENDPOINTS = ['/api/chat', '/.netlify/functions/chat'];

const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
const icon = (name, className = 'icon') => `<svg class="${className}" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;

function initYear() {
  const year = $('#currentYear');
  if (year) year.textContent = String(new Date().getFullYear());
}

function initHeader() {
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  const nav = $('.primary-nav');
  const indicator = $('.nav-indicator');
  if (!header) return;

  const setSolid = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
  setSolid();
  window.addEventListener('scroll', setSolid, { passive: true });

  const activeLink = () => $('.primary-nav a.is-active') || $('.primary-nav a[aria-current="page"]') || $('.primary-nav a');
  const moveIndicator = (link) => {
    if (!indicator || !nav || !link) return;
    const navBox = nav.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    indicator.style.width = `${linkBox.width}px`;
    indicator.style.transform = `translateX(${linkBox.left - navBox.left}px)`;
    indicator.classList.add('is-visible');
  };
  const restoreIndicator = () => moveIndicator(activeLink());
  if (nav && indicator) {
    $$('.primary-nav a', nav).forEach((link) => {
      link.addEventListener('mouseenter', () => moveIndicator(link));
      link.addEventListener('focus', () => moveIndicator(link));
    });
    nav.addEventListener('mouseleave', restoreIndicator);
    window.addEventListener('resize', restoreIndicator);
    requestAnimationFrame(restoreIndicator);
  }

  const closeMenu = (restoreFocus = false) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Hap menunë');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.setAttribute('inert', '');
    document.body.classList.remove('menu-open');
    if (restoreFocus) menuToggle.focus();
  };
  const openMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Mbyll menunë');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenu.removeAttribute('inert');
    document.body.classList.add('menu-open');
    const firstLink = $('a', mobileMenu);
    if (firstLink) window.setTimeout(() => firstLink.focus(), 80);
  };
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => mobileMenu.classList.contains('is-open') ? closeMenu(true) : openMenu());
    $$('.mobile-menu a').forEach((link) => link.addEventListener('click', () => closeMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) closeMenu(true);
      if (event.key !== 'Tab' || !mobileMenu.classList.contains('is-open')) return;
      const focusable = $$('a, button', mobileMenu).filter((item) => !item.hasAttribute('disabled'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  }

  const spyLinks = $$('[data-spy]');
  const sections = spyLinks.map((link) => document.getElementById(link.dataset.spy)).filter(Boolean);
  const setActive = (id) => {
    spyLinks.forEach((link) => {
      const active = link.dataset.spy === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    restoreIndicator();
  };
  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }
}

function initVideo() {
  const video = $('#heroVideo');
  if (!video) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia?.('(max-width: 768px)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  if (reduced || mobile || saveData) {
    video.pause();
    video.removeAttribute('autoplay');
    video.style.display = 'none';
    return;
  }
  video.play().catch(() => { video.style.display = 'none'; });
}

function initReveal() {
  const elements = $$('.reveal:not(.is-visible)');
  if (!elements.length || !('IntersectionObserver' in window)) { elements.forEach((element) => element.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px' });
  elements.forEach((element) => observer.observe(element));
}

function renderStats() {
  const grid = $('#statsGrid');
  if (!grid) return;
  grid.innerHTML = SITE_STATS.slice(0, 6).map((stat) => `<article class="stat-card"><span class="icon-wrap">${icon(stat.icon)}</span><span class="stat-value" ${typeof stat.value === 'number' ? `data-counter="${stat.value}"` : ''}>${typeof stat.value === 'number' ? '0' : escapeHtml(stat.value)}</span><h3>${escapeHtml(stat.label)}</h3><p>${escapeHtml(stat.description)}</p></article>`).join('');
  const placeholder = SITE_STATS[6];
  if (placeholder) grid.insertAdjacentHTML('beforeend', `<article class="stat-card"><span class="icon-wrap">${icon(placeholder.icon)}</span><span class="stat-value">${escapeHtml(placeholder.value)}</span><h3>${escapeHtml(placeholder.label)}</h3><p>${escapeHtml(placeholder.description.replace('owner to confirm', 'konfirmo me pronarin'))}</p></article>`);
  const counters = $$('[data-counter]', grid);
  if (!counters.length) return;
  const run = (element) => {
    const target = Number(element.dataset.counter);
    const start = performance.now();
    const duration = 2500;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = String(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window)) counters.forEach(run);
  else {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { run(entry.target); observer.unobserve(entry.target); } }), { threshold: .55 });
    counters.forEach((counter) => observer.observe(counter));
  }
}

function initToggle(buttonId, selector, expandedText, collapsedText, className) {
  const button = $(`#${buttonId}`);
  const container = $(selector);
  if (!button || !container) return;
  const items = $$('.collection-card, .project-card', container);
  button.addEventListener('click', () => {
    const expanded = !container.classList.contains('is-expanded');
    container.classList.toggle('is-expanded', expanded);
    items.forEach((item, index) => item.classList.toggle('is-hidden', !expanded && index >= 6));
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? expandedText : collapsedText;
    if (className) container.classList.toggle(className, expanded);
  });
}

function initPartners() {
  const track = $('#partnerTrack');
  if (!track) return;
  $$('img', track).forEach((image) => image.addEventListener('error', () => image.closest('.partner-logo')?.classList.add('is-missing')));
}

function initProjectRails() {
  const gallery = [
    ['assets/optimized/imazhe1.webp', 'Instalim i dyerve dhe dritareve MS, projekt 01', 'Projekt 01', 'Rothrist, Zvicër'],
    ['assets/optimized/imazhe2.webp', 'Instalim i dyerve dhe dritareve MS, projekt 02', 'Projekt 02', 'Rezidencial'],
    ['assets/optimized/imazhe10.webp', 'Instalim i dyerve dhe dritareve MS, projekt 03', 'Projekt 03', 'Instalim në terren'],
    ['assets/optimized/imazhe7.webp', 'Instalim i dyerve dhe dritareve MS, projekt 04', 'Projekt 04', 'Rothrist, Zvicër'],
    ['assets/optimized/imazhe5.webp', 'Instalim i dyerve dhe dritareve MS, projekt 05', 'Projekt 05', 'Dritë natyrore'],
    ['assets/optimized/imazhe6.webp', 'Instalim i dyerve dhe dritareve MS, projekt 06', 'Projekt 06', 'Sistem panoramik'],
    ['assets/optimized/imazhe12.webp', 'Instalim i dyerve dhe dritareve MS, projekt 07', 'Projekt 07', 'Detaj ndërtimi'],
    ['assets/optimized/imazhe3.webp', 'Instalim i dyerve dhe dritareve MS, projekt 08', 'Projekt 08', 'Rezidencë private'],
    ['assets/optimized/imazhe4.webp', 'Instalim i dyerve dhe dritareve MS, projekt 09', 'Projekt 09', 'Hapësirë familjare'],
    ['assets/imazhe8.jpg', 'Instalim i dyerve dhe dritareve MS, projekt 10', 'Projekt 10', 'Loft urban'],
    ['assets/optimized/imazhe9.webp', 'Instalim i dyerve dhe dritareve MS, projekt 11', 'Projekt 11', 'Kompleks komercial'],
    ['assets/optimized/imazhe11.webp', 'Instalim i dyerve dhe dritareve MS, projekt 12', 'Projekt 12', 'Shtëpi malore']
  ];
  $$('.project-grid').forEach((track) => {
    if (!$$('.project-card', track).length) {
      track.innerHTML = gallery.map(([src, alt, title, location]) => `<figure class="project-card"><img src="${src}" alt="${alt}" width="1200" height="900" loading="lazy" decoding="async"><figcaption class="project-caption"><span>${title}</span><span>${location}</span></figcaption></figure>`).join('');
    }
    $$('.project-card', track).forEach((card) => card.classList.remove('is-hidden'));
    track.classList.add('project-grid--rail');
    const rail = document.createElement('div');
    rail.className = 'project-rail';
    track.parentNode.insertBefore(rail, track);
    rail.appendChild(track);
    const previous = document.createElement('button');
    previous.className = 'project-scroll project-scroll--prev';
    previous.type = 'button';
    previous.setAttribute('aria-label', 'Projektet e mëparshme');
    previous.innerHTML = '<span aria-hidden="true">←</span>';
    const next = document.createElement('button');
    next.className = 'project-scroll project-scroll--next';
    next.type = 'button';
    next.setAttribute('aria-label', 'Projektet e ardhshme');
    next.innerHTML = '<span aria-hidden="true">→</span>';
    rail.prepend(previous);
    rail.append(next);
    $('#showMoreProjects')?.setAttribute('hidden', '');
    $('#showMoreGallery')?.setAttribute('hidden', '');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const step = () => {
      const card = $('.project-card', track);
      if (!card) return track.clientWidth;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      return card.getBoundingClientRect().width + gap;
    };
    const update = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth - 1);
      previous.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= max;
      rail.classList.toggle('is-scrollable', max > 1);
    };
    previous.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reducedMotion ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reducedMotion ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    requestAnimationFrame(update);
  });
}

function initLightbox() {
  const lightbox = $('#lightbox');
  const grid = $('#projectGrid');
  if (!lightbox || !grid) return;
  lightboxItems = $$('.project-card', grid);
  const image = $('#lightboxImage');
  const title = $('#lightboxTitle');
  const location = $('#lightboxLocation');
  const close = () => { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lightbox-open'); };
  const render = (index) => {
    activeLightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const card = lightboxItems[activeLightboxIndex];
    const source = $('img', card);
    const caption = $$('span', card);
    image.src = source.src;
    image.alt = source.alt;
    title.textContent = caption[0]?.textContent || '';
    location.textContent = caption[1]?.textContent || '';
  };
  const open = (index) => { render(index); lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.classList.add('lightbox-open'); $('#lightboxClose')?.focus(); };
  lightboxItems.forEach((card, index) => card.addEventListener('click', () => open(index)));
  $('#lightboxClose')?.addEventListener('click', close);
  $('#lightboxPrev')?.addEventListener('click', () => render(activeLightboxIndex - 1));
  $('#lightboxNext')?.addEventListener('click', () => render(activeLightboxIndex + 1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  lightbox.addEventListener('pointerdown', (event) => { lightboxStartX = event.clientX; });
  lightbox.addEventListener('pointerup', (event) => { if (lightboxStartX === null) return; const delta = event.clientX - lightboxStartX; lightboxStartX = null; if (Math.abs(delta) > 50) render(activeLightboxIndex + (delta < 0 ? 1 : -1)); });
  document.addEventListener('keydown', (event) => { if (!lightbox.classList.contains('is-open')) return; if (event.key === 'Escape') close(); if (event.key === 'ArrowLeft') render(activeLightboxIndex - 1); if (event.key === 'ArrowRight') render(activeLightboxIndex + 1); });
}

function initContactForm() {
  const form = $('#contactForm');
  const status = $('#formStatus');
  if (!form || !status) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    status.classList.remove('is-error');
    status.textContent = 'Kërkesa po dërgohet…';
    const button = $('button[type="submit"]', form);
    if (button) button.disabled = true;
    try {
      const formData = new FormData(form);
      const body = Object.fromEntries(formData.entries());
      const endpoint = form.getAttribute('action') || FORMSPREE_ENDPOINT;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.errors?.[0]?.message || 'submission failed');
      form.reset();
      status.textContent = 'Faleminderit! Kërkesa u dërgua. Ekipi ynë do t’ju kontaktojë së shpejti.';
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = 'Nuk mundëm ta dërgojmë formularin. Ju lutemi na shkruani në WhatsApp ose telefononi +377 44 877 682.';
    } finally { if (button) button.disabled = false; }
  });
}

async function loadProducts() {
  try {
    const response = await fetch(new URL('products.json', document.baseURI), { cache: 'no-store' });
    if (!response.ok) throw new Error('products.json unavailable');
    catalogData = await response.json();
  } catch (error) {
    console.warn('Katalogu nuk u ngarkua:', error);
    catalogData = { categories: {} };
  }
  return catalogData;
}

function allProducts() {
  if (!catalogData?.categories) return [];
  return Object.entries(catalogData.categories).flatMap(([categoryId, category]) => (category.products || []).map((product) => ({ ...product, categoryId, category })));
}

function categoryIcon(name) { return ['door', 'window', 'layers', 'shield'].includes(name) ? name : 'layers'; }

function updateCategoryIndicator() {
  const tabs = $('#categoryTabs');
  const indicator = $('.category-active-indicator', tabs);
  const active = $('.category-tab.is-active', tabs);
  if (!tabs || !indicator || !active) return;
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.height = `${active.offsetHeight}px`;
  indicator.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
}

function assetUrl(path) {
  try { return new URL(String(path || ''), document.baseURI).href; }
  catch (error) { return String(path || ''); }
}

function productCard(product) {
  const media = product.image ? `<img src="${escapeHtml(assetUrl(product.image))}" alt="Pamje e ${escapeHtml(product.name)}" width="640" height="420" loading="lazy" decoding="async"><span class="catalog-photo-note">Foto ilustruese</span>` : `<div class="catalog-placeholder">${icon('ruler')}<span>Imazhi i katalogut nuk është shtuar ende.</span></div>`;
  return `<article class="product-card"><div class="product-card__media">${media}<span class="product-card__badge">${icon('arrow')}</span></div><div class="product-card__body"><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.description)}</p><a class="product-link" href="product.html?id=${encodeURIComponent(product.id)}">Mëso më shumë ${icon('arrow')}</a></div></article>`;
}

function renderCatalog(categoryId = 'windows', animate = false) {
  const grid = $('#productGrid');
  const header = $('#categoryHeader');
  if (!grid || !header || !catalogData?.categories) return;
  const category = catalogData.categories[categoryId] || catalogData.categories.windows;
  const resolvedId = catalogData.categories[categoryId] ? categoryId : 'windows';
  const update = () => {
    $$('.category-tab').forEach((tab) => { const active = tab.dataset.category === resolvedId; tab.classList.toggle('is-active', active); tab.setAttribute('aria-selected', String(active)); });
    updateCategoryIndicator();
    header.innerHTML = `<span class="icon-wrap">${icon(categoryIcon(category.icon))}</span><div><h2>${escapeHtml(category.title)}</h2><p>${escapeHtml(category.intro)}</p></div>`;
    grid.innerHTML = (category.products || []).map(productCard).join('');
    grid.classList.add('is-visible');
    grid.classList.remove('is-switching');
    const features = $('#sharedFeatures');
    if (features) {
      if (category.sharedFeatures?.length) { features.hidden = false; features.innerHTML = `<h3>Veçoritë e përbashkëta</h3><ul class="feature-list">${category.sharedFeatures.map((feature) => `<li>${icon('shield')}<span>${escapeHtml(feature)}</span></li>`).join('')}</ul>`; }
      else { features.hidden = true; features.innerHTML = ''; }
    }
  };
  if (animate) {
    $$('.category-tab').forEach((tab) => { const active = tab.dataset.category === resolvedId; tab.classList.toggle('is-active', active); tab.setAttribute('aria-selected', String(active)); });
    updateCategoryIndicator();
    grid.classList.add('is-switching');
    window.setTimeout(update, 240);
  } else update();
  const params = new URLSearchParams(window.location.search);
  if (params.get('category') !== resolvedId) { params.set('category', resolvedId); history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`); }
}

function initCatalog() {
  if (!$('#categoryTabs') || !catalogData?.categories || !Object.keys(catalogData.categories).length) return;
  if (!$('.category-active-indicator', $('#categoryTabs'))) $('#categoryTabs').insertAdjacentHTML('afterbegin', '<span class="category-active-indicator" aria-hidden="true"></span>');
  const requested = new URLSearchParams(window.location.search).get('category') || 'windows';
  renderCatalog(requested);
  $$('.category-tab').forEach((tab) => tab.addEventListener('click', () => renderCatalog(tab.dataset.category, true)));
  window.addEventListener('resize', updateCategoryIndicator);
  requestAnimationFrame(updateCategoryIndicator);
}

function findProduct(id) { return allProducts().find((product) => product.id === id) || allProducts()[0]; }

function productImageMarkup(product) {
  if (product?.image) return `<img src="${escapeHtml(assetUrl(product.image))}" alt="Pamje e ${escapeHtml(product.name)}" width="900" height="700" loading="eager" decoding="async"><span class="catalog-photo-note">Foto ilustruese</span>`;
  return `<div class="catalog-placeholder">${icon('ruler')}<span>Imazhi i katalogut nuk është shtuar ende.</span></div>`;
}

function renderProductPage() {
  const root = $('#productDetail');
  if (!root || !catalogData) return;
  const requestedId = new URLSearchParams(window.location.search).get('id');
  const product = findProduct(requestedId);
  if (!product) { root.innerHTML = '<p>Produkti nuk u gjet. Kthehuni te katalogu.</p>'; return; }
  const facts = (product.facts || []).map((fact) => `<li>${icon('ruler')}<span>${escapeHtml(fact)}</span></li>`).join('');
  const shared = product.category.sharedFeatures || ['TODO: konfirmo veçoritë e përbashkëta me furnizuesin'];
  const message = encodeURIComponent(`Përshëndetje, jam i interesuar për sistemin ${product.name}. Do të doja një ofertë.`);
  root.innerHTML = `<div class="product-viewer"><div class="product-viewer__canvas${product.image ? '' : ' is-placeholder'}">${productImageMarkup(product)}<button class="hotspot" style="left:31%;top:34%" type="button" aria-label="Informacion për dhomat e profilit" data-tooltip="Dhoma profili — TODO: konfirmo funksionin dhe numrin me furnizuesin.">+</button><button class="hotspot" style="left:63%;top:29%" type="button" aria-label="Informacion për xhamin" data-tooltip="Xhamimi — TODO: konfirmo përbërjen me furnizuesin.">+</button><button class="hotspot" style="left:70%;top:58%" type="button" aria-label="Informacion për guarnicionet" data-tooltip="Guarnicionet — TODO: konfirmo materialin me furnizuesin.">+</button><button class="hotspot" style="left:37%;top:67%" type="button" aria-label="Informacion për përforcimin" data-tooltip="Përforcimi — TODO: konfirmo zgjidhjen me furnizuesin.">+</button><button class="hotspot" style="left:51%;top:47%" type="button" aria-label="Informacion për bashkimin" data-tooltip="Këndi / saldimi — TODO: konfirmo detajin me furnizuesin.">+</button></div></div><div class="product-detail__copy"><p class="eyebrow">${escapeHtml(product.category.label)}</p><h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(product.description)}</p><ul class="key-facts">${facts}</ul><div class="product-actions"><a class="button" href="https://wa.me/37744877682?text=${message}" target="_blank" rel="noopener noreferrer">Kërko ofertë në WhatsApp ${icon('arrow')}</a><a class="button button--outline" href="index.html?product=${encodeURIComponent(product.name)}#contact">Hap formularin</a></div><div class="detail-block"><h2>Veçoritë e përbashkëta</h2><ul class="feature-list">${shared.map((feature) => `<li>${icon('shield')}<span>${escapeHtml(feature)}</span></li>`).join('')}</ul></div><div class="detail-block"><h2>Shënim teknik</h2><p>Ky përshkrim përfshin vetëm informacionin e disponueshëm në katalog. TODO: konfirmo skemën e prerjes, specifikat dhe çdo të dhënë teknike me furnizuesin para publikimit.</p></div></div>`;
  document.title = `${product.name} | MS Doors & Windows`;
  const canvas = $('.product-viewer__canvas', root);
  const image = $('img', canvas);
  if (image) image.addEventListener('click', () => canvas.classList.toggle('is-zoomed'));
}

function prefillContact() {
  const product = new URLSearchParams(window.location.search).get('product');
  const message = $('#message');
  if (product && message && !message.value) message.value = `Jam i interesuar për sistemin: ${product}. Ju lutemi më kontaktoni për një ofertë.`;
}

function initAdvisor() {
  const form = $('#advisorForm');
  const result = $('#advisorResult');
  if (!form || !result || !allProducts().length) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = { project: $('#advisorProject')?.value || '', priority: $('#advisorPriority')?.value || '', opening: $('#advisorOpening')?.value || '', budget: $('#advisorBudget')?.value || '', need: ($('#advisorNeed')?.value || '').toLowerCase() };
    const scores = new Map(allProducts().map((product) => [product.id, 0]));
    const add = (ids, points) => ids.forEach((id) => scores.has(id) && scores.set(id, scores.get(id) + points));
    if (values.project === 'new-build') add(['window-88', 'premidoor-88', 'premiline'], 2);
    if (values.project === 'renovation') add(['window-76', 'window-70', 'entrance-door-76'], 2);
    if (values.priority === 'thermal') add(['window-88', 'window-76', 'entrance-door-88', 'entrance-door-76'], 4);
    if (values.priority === 'security') add(['entrance-door-88', 'entrance-door-76', 'roller-shutters'], 4);
    if (values.priority === 'light') add(['premidoor-88', 'premidoor-76', 'premiline'], 4);
    if (values.priority === 'space') add(['premislide-76', 'premiline', 'premidoor-76'], 4);
    if (values.opening === 'hinged') add(['window-76', 'window-70', 'entrance-door-76'], 3);
    if (values.opening === 'sliding') add(['premislide-76', 'premiline'], 5);
    if (values.opening === 'lift-slide') add(['premidoor-88', 'premidoor-76'], 5);
    if (values.budget === 'controlled') add(['window-70', 'entrance-door-76'], 4);
    if (values.budget === 'balanced') add(['window-76', 'premidoor-76', 'premislide-76'], 3);
    if (values.budget === 'premium') add(['window-88', 'entrance-door-88', 'premidoor-88'], 4);
    if (/rinov|renov/.test(values.need)) add(['window-76', 'window-70', 'entrance-door-76'], 3);
    if (/term|pasiv|izolim/.test(values.need)) add(['window-88', 'window-76', 'entrance-door-88'], 3);
    if (/sigur|hyr/.test(values.need)) add(['entrance-door-88', 'entrance-door-76'], 3);
    if (/drit|ndriç/.test(values.need)) add(['premidoor-88', 'premidoor-76', 'premiline'], 3);
    if (/rrëshq|slid|hapës/.test(values.need)) add(['premislide-76', 'premiline', 'premidoor-76'], 3);
    const ranked = allProducts().sort((a, b) => scores.get(b.id) - scores.get(a.id)).slice(0, 3);
    const explanation = values.priority ? `Përputhet me prioritetin tuaj: ${escapeHtml($('#advisorPriority option:checked')?.textContent || '')}.` : 'Një pikënisje e arsyeshme nga katalogu.';
    result.innerHTML = ranked.map((product) => `<div class="advisor-result-card"><strong>${escapeHtml(product.name)}</strong><span>${explanation} <a href="product.html?id=${encodeURIComponent(product.id)}">Mëso më shumë ↗</a></span></div>`).join('');
  });
}

function assistantLink(label, href) {
  return `<a href="${escapeHtml(href)}">${escapeHtml(label)} ↗</a>`;
}

function stripAssistantMarkup(value) {
  return String(value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function renderAssistantText(value) {
  const source = String(value || '');
  return source.split(/(\[[^\]]+\]\([^)]+\))/g).map((part) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return escapeHtml(part);
    const [, label, href] = match;
    let allowed = false;
    try {
      const url = new URL(href, window.location.href);
      allowed = ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) || url.origin === window.location.origin;
    } catch (error) {
      allowed = false;
    }
    if (!allowed) return escapeHtml(part);
    const external = /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeHtml(href)}"${external}>${escapeHtml(label)} ↗</a>`;
  }).join('').replace(/\n/g, '<br>');
}

function localAssistantReply(text) {
  const lower = text.toLocaleLowerCase('sq-AL');
  const plainLower = lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (/^(pershendetje|tung|miredita|mirmengjes|mirembrema|hello|hi|hey)\b/.test(plainLower)) {
    return `Përshëndetje! Jam këtu për t’ju ndihmuar me produktet, projektet dhe navigimin në faqe. ${assistantLink('Hap katalogun', 'catalog.html')} ose ${assistantLink('shko te kontakti', 'index.html#contact')}.`;
  }
  if (plainLower.includes('kontakt') || plainLower.includes('telefon') || plainLower.includes('email') || plainLower.includes('whatsapp')) {
    return `Mund të na kontaktoni në <a href="tel:+37744877682">+377 44 877 682</a>, në <a href="mailto:halitisebastian1@gmail.com">halitisebastian1@gmail.com</a> ose përmes ${assistantLink('formularit të kontaktit', 'index.html#contact')}.`;
  }
  if (plainLower.includes('koleksion')) {
    return `Kemi 6 koleksione dyersh: Aurora, Elegance, Privata, Polaris, Verticalis dhe Architectura. ${assistantLink('Shiko koleksionet', 'index.html#collections')}`;
  }
  if (plainLower.includes('projekt')) return `Projektet reale mund t’i shihni te ${assistantLink('galeria e projekteve', 'index.html#projects')}.`;
  if (plainLower.includes('sherbim')) return `Ofrojmë dyer të personalizuara, sisteme dritaresh me efikasitet të lartë energjetik dhe instalim profesional. ${assistantLink('Shiko shërbimet', 'index.html#services')}`;
  if (plainLower.includes('pron') || plainLower.includes('owner')) return 'Pronari i MS Doors & Windows është Sebastian Haliti.';
  if (plainLower.includes('cmim') || plainLower.includes('price') || plainLower.includes('ofert')) return 'Çmimi varet nga modeli, materialet dhe përmasat. Për një ofertë të personalizuar, na dërgoni detajet përmes formularit të kontaktit.';
  if (plainLower.includes('adrese') || plainLower.includes('lokacion') || plainLower.includes('ku jeni')) return `Jemi në Skifteraj, 61000, Kosovë. ${assistantLink('Shiko kontaktin dhe hartën', 'index.html#contact')}`;
  if (plainLower.includes('katalog') || plainLower.includes('dritare') || plainLower.includes('dere') || plainLower.includes('rreshq') || plainLower.includes('grila')) {
    const match = allProducts().find((product) => {
      const productName = product.name.toLocaleLowerCase('sq-AL').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return plainLower.includes(productName) || plainLower.includes(product.id.replaceAll('-', ' '));
    });
    if (match) return `${escapeHtml(match.name)}: ${escapeHtml(match.description)} ${assistantLink('Mëso më shumë', `product.html?id=${encodeURIComponent(match.id)}`)}`;
    return `Katalogu përfshin Dritare, Dyer Hyrëse, Sisteme Rrëshqitëse dhe Grila Rulo të Jashtme. ${assistantLink('Hap katalogun', 'catalog.html')}`;
  }
  return null;
}

async function askAssistant(text) {
  const response = $('#assistantResponse');
  const trimmed = text.trim();
  if (!response || !trimmed) return;

  assistantHistory.push({ role: 'user', content: trimmed });
  const local = localAssistantReply(trimmed);
  if (local) {
    response.innerHTML = local;
    assistantHistory.push({ role: 'assistant', content: stripAssistantMarkup(local) });
    return;
  }

  response.textContent = 'Po përgatis përgjigjen…';
  const payload = {
    messages: assistantHistory,
    language: document.documentElement.lang || 'sq',
    context: { path: window.location.pathname, page: document.title }
  };
  let configuredEndpointReached = false;
  for (const endpoint of CHAT_ENDPOINTS) {
    try {
      const result = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await result.json().catch(() => ({}));
      if (result.ok && data.reply) {
        response.innerHTML = renderAssistantText(data.reply);
        assistantHistory.push({ role: 'assistant', content: String(data.reply) });
        return;
      }
      if (result.status !== 404) configuredEndpointReached = true;
      if (data.error === 'not_configured') break;
    } catch (error) {
      // Try the other hosting provider's endpoint before showing the offline fallback.
    }
  }
  response.innerHTML = configuredEndpointReached
    ? 'Asistenti online nuk është i disponueshëm për momentin. Mund t’ju ndihmoj me <a href="catalog.html">katalogun</a> ose <a href="index.html#contact">kontaktin</a>.'
    : 'Për momentin mund t’ju ndihmoj me <a href="catalog.html">katalogun</a>, <a href="index.html#projects">projektet</a> ose <a href="index.html#contact">kontaktin</a>.';
}

function initAssistant() {
  const assistant = $('#assistant');
  if (!assistant) return;
  const toggle = $('#assistantToggle');
  const close = $('#assistantClose');
  const setOpen = (open) => { assistant.classList.toggle('is-open', open); toggle?.setAttribute('aria-expanded', String(open)); if (open) $('#assistantInput')?.focus(); };
  toggle?.addEventListener('click', () => setOpen(!assistant.classList.contains('is-open')));
  close?.addEventListener('click', () => setOpen(false));
  $$('[data-prompt]', assistant).forEach((button) => button.addEventListener('click', () => askAssistant(button.dataset.prompt || '')));
  $('#assistantForm')?.addEventListener('submit', (event) => { event.preventDefault(); const input = $('#assistantInput'); if (!input) return; askAssistant(input.value); input.value = ''; });
}

document.addEventListener('DOMContentLoaded', async () => {
  initYear();
  initHeader();
  initVideo();
  renderStats();
  initReveal();
  initToggle('showMoreProjects', '#projectGrid', 'Mbyll projektet', 'Shfaq Më Shumë', 'is-expanded');
  initPartners();
  initProjectRails();
  initLightbox();
  initContactForm();
  initAssistant();
  await loadProducts();
  initCatalog();
  renderProductPage();
  initAdvisor();
  prefillContact();
});
