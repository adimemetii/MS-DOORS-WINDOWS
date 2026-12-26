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
let chatHistory = [];
let chatKnowledge = null;
let activeLightboxIndex = 0;
let lightboxItems = [];
let lightboxStartX = null;
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwlnaqw';
const CHAT_ENDPOINTS = ['/api/chat', '/.netlify/functions/chat'];
const CHAT_STORAGE_KEY = 'ms-doors-chat-history-v2';
const CHAT_MAX_INPUT = 1200;
const HOLIDAY_EDITION = true;

const siteLanguage = () => window.siteI18n?.getLanguage?.() || document.documentElement.lang || 'sq';
const siteText = (value, fallback = value) => window.siteI18n?.translateText?.(value) || fallback;
const chatText = (key, fallback) => window.siteI18n?.translate?.(key, fallback) || fallback;
const chatTextFor = (language, key, fallback) => window.siteI18n?.translateFor?.(key, language, fallback) || fallback;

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
  grid.innerHTML = SITE_STATS.slice(0, 6).map((stat) => `<article class="stat-card"><span class="icon-wrap">${icon(stat.icon)}</span><span class="stat-value" ${typeof stat.value === 'number' ? `data-counter="${stat.value}"` : ''}>${typeof stat.value === 'number' ? '0' : escapeHtml(stat.value)}</span><h3>${escapeHtml(siteText(stat.label))}</h3><p>${escapeHtml(siteText(stat.description))}</p></article>`).join('');
  const placeholder = SITE_STATS[6];
  if (placeholder) grid.insertAdjacentHTML('beforeend', `<article class="stat-card"><span class="icon-wrap">${icon(placeholder.icon)}</span><span class="stat-value">${escapeHtml(placeholder.value)}</span><h3>${escapeHtml(siteText(placeholder.label))}</h3><p>${escapeHtml(siteText(placeholder.description.replace('owner to confirm', 'konfirmo me pronarin')))}</p></article>`);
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
    status.textContent = siteText('Kërkesa po dërgohet…');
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
      status.textContent = siteText('Faleminderit! Kërkesa u dërgua. Ekipi ynë do t’ju kontaktojë së shpejti.');
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = siteText('Nuk mundëm ta dërgojmë formularin. Ju lutemi na shkruani në WhatsApp ose telefononi +377 44 877 682.');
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
  const media = product.image ? `<img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(siteText('Pamje e ' + product.name, 'Pamje e ' + product.name))}" width="640" height="420" loading="lazy" decoding="async"><span class="catalog-photo-note">${escapeHtml(siteText('Foto ilustruese'))}</span>` : `<div class="catalog-placeholder">${icon('ruler')}<span>${escapeHtml(siteText('Imazhi i katalogut nuk është shtuar ende.'))}</span></div>`;
  return `<article class="product-card"><div class="product-card__media">${media}<span class="product-card__badge">${icon('arrow')}</span></div><div class="product-card__body"><h3>${escapeHtml(siteText(product.name))}</h3><p>${escapeHtml(siteText(product.description))}</p><a class="product-link" href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(siteText('Mëso më shumë'))} ${icon('arrow')}</a></div></article>`;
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
    header.innerHTML = `<span class="icon-wrap">${icon(categoryIcon(category.icon))}</span><div><h2>${escapeHtml(siteText(category.title))}</h2><p>${escapeHtml(siteText(category.intro))}</p></div>`;
    grid.innerHTML = (category.products || []).map(productCard).join('');
    grid.classList.add('is-visible');
    grid.classList.remove('is-switching');
    const features = $('#sharedFeatures');
    if (features) {
      if (category.sharedFeatures?.length) { features.hidden = false; features.innerHTML = `<h3>${escapeHtml(siteText('Veçoritë e përbashkëta'))}</h3><ul class="feature-list">${category.sharedFeatures.map((feature) => `<li>${icon('shield')}<span>${escapeHtml(siteText(feature))}</span></li>`).join('')}</ul>`; }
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
  if (product?.image) return `<img src="${escapeHtml(assetUrl(product.image))}" alt="${escapeHtml(siteText('Pamje e ' + product.name, 'Pamje e ' + product.name))}" width="900" height="700" loading="eager" decoding="async"><span class="catalog-photo-note">${escapeHtml(siteText('Foto ilustruese'))}</span>`;
  return `<div class="catalog-placeholder">${icon('ruler')}<span>${escapeHtml(siteText('Imazhi i katalogut nuk është shtuar ende.'))}</span></div>`;
}

function renderProductPage() {
  const root = $('#productDetail');
  if (!root || !catalogData) return;
  const requestedId = new URLSearchParams(window.location.search).get('id');
  const product = findProduct(requestedId);
  if (!product) { root.innerHTML = `<p>${escapeHtml(siteText('Produkti nuk u gjet. Kthehuni te katalogu.'))}</p>`; return; }
  const facts = (product.facts || []).map((fact) => `<li>${icon('ruler')}<span>${escapeHtml(siteText(fact))}</span></li>`).join('');
  const shared = product.category.sharedFeatures || ['TODO: konfirmo veçoritë e përbashkëta me furnizuesin'];
  const message = encodeURIComponent(`Përshëndetje, jam i interesuar për sistemin ${product.name}. Do të doja një ofertë.`);
  root.innerHTML = `<div class="product-viewer"><div class="product-viewer__canvas${product.image ? '' : ' is-placeholder'}">${productImageMarkup(product)}<button class="hotspot" style="left:31%;top:34%" type="button" aria-label="Informacion për dhomat e profilit" data-tooltip="Dhoma profili — TODO: konfirmo funksionin dhe numrin me furnizuesin.">+</button><button class="hotspot" style="left:63%;top:29%" type="button" aria-label="Informacion për xhamin" data-tooltip="Xhamimi — TODO: konfirmo përbërjen me furnizuesin.">+</button><button class="hotspot" style="left:70%;top:58%" type="button" aria-label="Informacion për guarnicionet" data-tooltip="Guarnicionet — TODO: konfirmo materialin me furnizuesin.">+</button><button class="hotspot" style="left:37%;top:67%" type="button" aria-label="Informacion për përforcimin" data-tooltip="Përforcimi — TODO: konfirmo zgjidhjen me furnizuesin.">+</button><button class="hotspot" style="left:51%;top:47%" type="button" aria-label="Informacion për bashkimin" data-tooltip="Këndi / saldimi — TODO: konfirmo detajin me furnizuesin.">+</button></div></div><div class="product-detail__copy"><p class="eyebrow">${escapeHtml(siteText(product.category.label))}</p><h1>${escapeHtml(siteText(product.name))}</h1><p>${escapeHtml(siteText(product.description))}</p><ul class="key-facts">${facts}</ul><div class="product-actions"><a class="button" href="https://wa.me/37744877682?text=${message}" target="_blank" rel="noopener noreferrer">${escapeHtml(siteText('Kërko ofertë në WhatsApp'))} ${icon('arrow')}</a><a class="button button--outline" href="index.html?product=${encodeURIComponent(product.name)}#contact">${escapeHtml(siteText('Hap formularin'))}</a></div><div class="detail-block"><h2>${escapeHtml(siteText('Veçoritë e përbashkëta'))}</h2><ul class="feature-list">${shared.map((feature) => `<li>${icon('shield')}<span>${escapeHtml(siteText(feature))}</span></li>`).join('')}</ul></div><div class="detail-block"><h2>${escapeHtml(siteText('Shënim teknik'))}</h2><p>${escapeHtml(siteText('Ky përshkrim përfshin vetëm informacionin e disponueshëm në katalog.'))} TODO: konfirmo skemën e prerjes, specifikat dhe çdo të dhënë teknike me furnizuesin para publikimit.</p></div></div>`;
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
    const explanation = values.priority ? `${escapeHtml(siteText('Përputhet me prioritetin tuaj:'))} ${escapeHtml($('#advisorPriority option:checked')?.textContent || '')}.` : siteText('Një pikënisje e arsyeshme nga katalogu.');
    result.innerHTML = ranked.map((product) => `<div class="advisor-result-card"><strong>${escapeHtml(siteText(product.name))}</strong><span>${explanation} <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(siteText('Mëso më shumë'))} ↗</a></span></div>`).join('');
  });
}


function normalizeChatText(value) {
  return String(value || "").toLocaleLowerCase("sq-AL").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function renderChatText(value) {
  const source = String(value || "");
  return source.split(/(\[[^\]]+\]\([^)]+\))/g).map((part) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return escapeHtml(part);
    const label = match[1];
    const href = match[2];
    try {
      const url = new URL(href, window.location.href);
      const allowed = ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) || url.origin === window.location.origin;
      if (!allowed) return escapeHtml(part);
      const external = /^https?:\/\//i.test(href) ? " target=\"_blank\" rel=\"noopener noreferrer\"" : "";
      return "<a href=\"" + escapeHtml(href) + "\"" + external + ">" + escapeHtml(label) + " ↗</a>";
    } catch {
      return escapeHtml(part);
    }
  }).join("").replace(/\n/g, "<br>");
}

function loadChatKnowledge() {
  if (chatKnowledge) return Promise.resolve(chatKnowledge);
  return fetch(new URL("chat-knowledge.json", document.baseURI), { cache: "force-cache" })
    .then((response) => response.ok ? response.json() : null)
    .then((data) => { chatKnowledge = data || { partners: [] }; return chatKnowledge; })
    .catch(() => { chatKnowledge = { partners: [] }; return chatKnowledge; });
}

function chatHasPartnerIntent(text) {
  return /\b(partner(?:s|[eë]t?)?|partenaire\w*|furnizues\w*|supplier\w*|profine|w[üu]rth|wurth|kbe)\b/i.test(String(text || ""));
}

function chatLanguage(text) {
  const value = String(text || "");
  if (/\b(what|which|who|where|how|services|partners|contact|catalog|catalogue|projects|windows|doors|price|real person|homework|code|politics|recipe|shoe size)\b/i.test(value)) return "en";
  if (/\b(bonjour|quels?|quelles?|qui|où|comment|services|partenaires|contact|catalogue|projets|fenêtres|portes|prix|personne réelle|devoirs|politique)\b/i.test(value)) return "fr";
  if (/\b(hallo|was|welche|wer|wo|wie|leistungen|partner|kontakt|katalog|projekte|fenster|türen|preis|echte person|hausaufgaben|politik)\b/i.test(value)) return "de";
  return siteLanguage();
}

function chatKnowledgeHref(section, fallback) {
  return chatKnowledge?.navigation?.find((item) => String(item.href || "").includes(section))?.href || fallback;
}

function chatLocalReply(text) {
  const lower = normalizeChatText(text);
  const link = (label, href) => "[" + label + "](" + href + ")";
  const language = chatLanguage(text);
  const english = language === "en";
  const pick = (items) => items[Math.abs([...String(text)].reduce((sum, character) => sum + character.charCodeAt(0), 0)) % items.length];
  const services = (chatKnowledge?.services || []).map((item) => item.name).filter(Boolean);
  const collections = (chatKnowledge?.collections || []).map((item) => item.name).filter(Boolean);
  const categories = Object.values(chatKnowledge?.catalog || {}).map((item) => item.label || item.title).filter(Boolean);
  const contact = chatKnowledge?.contact || {};
  const location = chatKnowledge?.company?.location || contact.address || "";
  const serviceText = services.join(", ") || "shërbimet e listuara në faqe";
  const collectionText = collections.join(", ") || "koleksionet e listuara në faqe";
  const categoryText = categories.join(", ") || "kategoritë e katalogut";
  if (/^(pershendetje|tung|miredita|mirmengjes|mirembrema|hello|hi|hey)\b/.test(lower)) {
    if (language !== 'sq' && language !== 'en') return chatTextFor(language, 'chat.greeting', 'Përshëndetje!');
    return english ? "Hi! I’m MS Guide — a virtual assistant with short answers and a little sparkle. See the " + link("catalog", chatKnowledgeHref("catalog", "catalog.html")) + " or ask me about a project." : "Përshëndetje! Unë jam MS Guide — asistent virtual, me përgjigje të shkurtra dhe pak shkëlqim. Shiko " + link("katalogun", chatKnowledgeHref("catalog", "catalog.html")) + " ose më pyet për një projekt.";
  }
  if (/real person|person i vertete|njeri i vertete|je njeri|a je real|personne réelle|echte person/.test(lower)) return chatTextFor(language, 'chat.realPerson', 'Jam asistent virtual.');
  if (/homework|detyr|code|kod|python|javascript|politic|politike|lajm|recipe|recet|devoirs|hausaufgaben|politique|politik/.test(lower)) return chatTextFor(language, 'chat.offTopic', 'Kjo pyetje doli jashtë kornizës së derës.');
  if (/shoe size|numri i kepuces|kepuce|salary|page|mosha ime|secret|sekret/.test(lower)) return chatTextFor(language, 'chat.unknown', 'Këtë detaj nuk e kam në faqe.');
  if (language !== 'sq' && !english) return null;
  if (english && (lower.includes("service") || lower.includes("offer"))) return "The website lists: " + serviceText + ". " + link("See the services", chatKnowledgeHref("services", "index.html#services")) + ".";
  if (english && (lower.includes("contact") || lower.includes("phone") || lower.includes("email") || lower.includes("whatsapp"))) return "You can reach MS at " + [contact.phone, contact.email].filter(Boolean).join(", ") + " or through the " + link("contact page", chatKnowledgeHref("contact", "index.html#contact")) + ".";
  if (english && lower.includes("collection")) return "The collections listed on the site are " + collectionText + ". " + link("See the collections", chatKnowledgeHref("collections", "index.html#collections")) + ".";
  if (english && lower.includes("project")) return "You can browse the work in the " + link("project gallery", chatKnowledgeHref("projects", "index.html#projects")) + ".";
  if (english && (lower.includes("catalog") || lower.includes("window") || lower.includes("door") || lower.includes("sliding") || lower.includes("shutter"))) return "The catalog lists: " + categoryText + ". " + link("Open the catalog", chatKnowledgeHref("catalog", "catalog.html")) + ".";
  if (english && (lower.includes("price") || lower.includes("quote"))) return "The site does not publish fixed prices; for a project-specific quote, " + link("contact MS", chatKnowledgeHref("contact", "index.html#contact")) + ".";
  if (english && (lower.includes("address") || lower.includes("location") || lower.includes("where"))) return "MS is in " + location + ". The map is on the " + link("contact page", chatKnowledgeHref("contact", "index.html#contact")) + ".";
  if (lower.includes("kontakt") || lower.includes("telefon") || lower.includes("email") || lower.includes("whatsapp")) return "Na gjeni në " + [contact.phone, contact.email].filter(Boolean).join(", ") + " ose te " + link("kontakti", chatKnowledgeHref("contact", "index.html#contact")) + ".";
  if (lower.includes("koleksion")) return "Koleksionet e listuara në faqe janë: " + collectionText + ". " + link("Shiko koleksionet", chatKnowledgeHref("collections", "index.html#collections")) + ".";
  if (lower.includes("projekt")) return "Projektet janë në " + link("galerinë e projekteve", chatKnowledgeHref("projects", "index.html#projects")) + " — një shëtitje e vogël nëpër punën e MS.";
  if (lower.includes("sherbim") || lower.includes("ofroni")) return "Shërbimet e listuara në faqe janë: " + serviceText + ". " + link("Shiko shërbimet", chatKnowledgeHref("services", "index.html#services")) + ".";
  if (lower.includes("cmim") || lower.includes("price") || lower.includes("ofert")) return "Faqja nuk publikon çmime fikse; për një ofertë, " + link("na kontaktoni", chatKnowledgeHref("contact", "index.html#contact")) + ".";
  if (lower.includes("adrese") || lower.includes("lokacion") || lower.includes("ku jeni")) return "Jemi në " + location + ". Harta dhe formulari janë te " + link("kontakti", chatKnowledgeHref("contact", "index.html#contact")) + ".";
  if (lower.includes("katalog") || lower.includes("dritare") || lower.includes("dere") || lower.includes("rreshq") || lower.includes("grila")) return "Kategoritë e katalogut janë: " + categoryText + ". " + link("Hap katalogun", chatKnowledgeHref("catalog", "catalog.html")) + ".";
  return null;
}

function chatUnknownReply(text) {
  const language = chatLanguage(text);
  const english = language === "en";
  const pick = (items) => items[Math.abs([...String(text)].reduce((sum, character) => sum + character.charCodeAt(0), 0)) % items.length];
  if (language !== 'sq' && !english) return chatTextFor(language, 'chat.unknown', 'Këtë detaj nuk e kam në faqe.');
  return english
    ? pick(["Ahaha, that detail isn’t on the website, so I won’t invent it. I can tell you about what MS does, though!", "That one is outside my little website map. Ask me about doors, windows, systems, projects or contact details."])
    : pick(["Ahaha, atë detaj nuk e ka faqja, ndaj nuk do ta shpik. Por mund të të tregoj për atë që bën MS!", "Kjo pyetje doli pak jashtë hartës sime të faqes. Më pyet për dyer, dritare, sisteme, projekte ose kontaktin."]);
}

function loadChatHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((item) => item && (item.role === "user" || item.role === "assistant") && typeof item.content === "string").slice(-8) : [];
  } catch {
    return [];
  }
}

function saveChatHistory() {
  try { localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatHistory.slice(-8))); } catch { /* Storage may be unavailable in private mode. */ }
}

function createChatMessage(container, role, content = "") {
  const article = document.createElement("article");
  article.className = "site-chat__message site-chat__message--" + role;
  article.dataset.role = role;
  const bubble = document.createElement("div");
  bubble.className = "site-chat__bubble";
  bubble.innerHTML = renderChatText(content);
  article.appendChild(bubble);
  container.appendChild(article);
  return bubble;
}

function showChatTyping(container) {
  const item = document.createElement("div");
  item.className = "site-chat__typing";
  item.setAttribute("role", "status");
  item.setAttribute("aria-label", "Po shkruan");
  item.innerHTML = "<span></span><span></span><span></span>";
  container.appendChild(item);
  return item;
}

function scrollChat(container) {
  requestAnimationFrame(() => { container.scrollTop = container.scrollHeight; });
}

function renderPartnerReveal(container, language = "sq") {
  const partners = chatKnowledge?.partners || [];
  const bubble = createChatMessage(container, "assistant", chatTextFor(language, 'chat.partnersIntro', language === "en" ? "Here are the partners shown on our website — names, logos and no magic tricks." : "Këta janë partnerët që shfaqen në faqen tonë — logo, emër dhe pa truke magjie."));
  const reveal = document.createElement("div");
  reveal.className = "site-chat__partners";
  partners.forEach((partner, index) => {
    const card = document.createElement("figure");
    card.className = "site-chat__partner";
    card.style.setProperty("--partner-delay", (index * 100) + "ms");
    card.innerHTML = "<img src=\"" + escapeHtml(partner.logo) + "\" alt=\"" + escapeHtml(partner.name) + "\" loading=\"lazy\"><figcaption>" + escapeHtml(partner.name) + "</figcaption>";
    reveal.appendChild(card);
  });
  bubble.appendChild(reveal);
  return chatTextFor(language, 'chat.partnersReply', language === "en" ? "The public website shows Profine, Würth and KBE as partners." : "Partnerët e shfaqur në faqen publike janë Profine, Würth dhe KBE.");
}

function createChatShell() {
  if ($("#siteChat")) return $("#siteChat");
  const shell = document.createElement("div");
  shell.className = "site-chat";
  shell.id = "siteChat";
  const prompts = {
    services: chatText('chat.suggestServices', 'Çfarë shërbimesh ofroni?'),
    partners: chatText('chat.suggestPartners', 'Cilët janë partnerët?'),
    contact: chatText('chat.suggestContact', 'Si mund t’ju kontaktoj?')
  };
  shell.innerHTML = [
    "<button class=\"site-chat__toggle\" id=\"siteChatToggle\" type=\"button\" aria-label=\"" + escapeHtml(chatText('chat.open', 'Hap MS Guide')) + "\" aria-expanded=\"false\" aria-controls=\"siteChatPanel\">",
    "<span class=\"site-chat__flake\" aria-hidden=\"true\">✦</span><span class=\"site-chat__toggle-icon\" aria-hidden=\"true\">✧</span><span class=\"site-chat__toggle-text\">MS Guide</span>",
    "</button>",
    "<section class=\"site-chat__panel\" id=\"siteChatPanel\" aria-label=\"MS Guide\" aria-hidden=\"true\" hidden>",
    "<header class=\"site-chat__header\"><div><span class=\"site-chat__kicker\">MS / GUIDE</span><strong>" + escapeHtml(chatText('chat.title', 'Pyet ekipin virtual')) + "</strong></div><div class=\"site-chat__header-actions\"><button class=\"site-chat__expand\" id=\"siteChatExpand\" type=\"button\" aria-label=\"" + escapeHtml(chatText('chat.expand', 'Zgjero bisedën')) + "\" aria-pressed=\"false\">⤢</button><button class=\"site-chat__close\" id=\"siteChatClose\" type=\"button\" aria-label=\"" + escapeHtml(chatText('chat.close', 'Mbyll bisedën')) + "\">×</button></div></header>",
    "<div class=\"site-chat__messages\" id=\"siteChatMessages\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions text\"></div>",
    "<div class=\"site-chat__suggestions\" aria-label=\"" + escapeHtml(chatText('chat.quickQuestions', 'Pyetje të shpejta')) + "\"><button type=\"button\" data-chat-prompt=\"" + escapeHtml(prompts.services) + "\">" + escapeHtml(chatText('chat.services', 'Shërbimet')) + "</button><button type=\"button\" data-chat-prompt=\"" + escapeHtml(prompts.partners) + "\">" + escapeHtml(chatText('chat.partners', 'Partnerët')) + "</button><button type=\"button\" data-chat-prompt=\"" + escapeHtml(prompts.contact) + "\">" + escapeHtml(chatText('chat.contact', 'Kontakti')) + "</button></div>",
    "<form class=\"site-chat__form\" id=\"siteChatForm\"><label class=\"sr-only\" for=\"siteChatInput\">Shkruani pyetjen</label><input id=\"siteChatInput\" maxlength=\"" + CHAT_MAX_INPUT + "\" type=\"text\" placeholder=\"" + escapeHtml(chatText('chat.placeholder', 'Shkruani një pyetje...')) + "\" autocomplete=\"off\"><button type=\"submit\" aria-label=\"" + escapeHtml(chatText('chat.send', 'Dërgo pyetjen')) + "\">↗</button></form>",
    "<p class=\"site-chat__note\">" + escapeHtml(chatText('chat.note', 'Përgjigje për faqen dhe kompaninë, me pak shkëlqim.')) + "</p>",
    "</section>"
  ].join("");
  document.body.appendChild(shell);
  return shell;
}

function updateChatLanguage(shell = $("#siteChat")) {
  if (!shell) return;
  const toggle = $("#siteChatToggle", shell);
  const header = $(".site-chat__header strong", shell);
  const close = $("#siteChatClose", shell);
  const expand = $("#siteChatExpand", shell);
  const suggestions = $(".site-chat__suggestions", shell);
  const input = $("#siteChatInput", shell);
  const send = $("button[type=\"submit\"]", shell);
  const note = $(".site-chat__note", shell);
  const expanded = shell.classList.contains("is-expanded");
  if (toggle) toggle.setAttribute("aria-label", chatText('chat.open', 'Hap MS Guide'));
  if (header) header.textContent = chatText('chat.title', 'Pyet ekipin virtual');
  if (close) close.setAttribute("aria-label", chatText('chat.close', 'Mbyll bisedën'));
  if (expand) {
    expand.setAttribute("aria-label", chatText(expanded ? 'chat.collapse' : 'chat.expand', expanded ? 'Zvogëlo bisedën' : 'Zgjero bisedën'));
    expand.setAttribute("aria-pressed", String(expanded));
  }
  if (suggestions) {
    suggestions.setAttribute("aria-label", chatText('chat.quickQuestions', 'Pyetje të shpejta'));
    const labels = [
      [chatText('chat.suggestServices', 'Çfarë shërbimesh ofroni?'), chatText('chat.services', 'Shërbimet')],
      [chatText('chat.suggestPartners', 'Cilët janë partnerët?'), chatText('chat.partners', 'Partnerët')],
      [chatText('chat.suggestContact', 'Si mund t’ju kontaktoj?'), chatText('chat.contact', 'Kontakti')]
    ];
    $$('[data-chat-prompt]', suggestions).forEach((button, index) => { button.dataset.chatPrompt = labels[index][0]; button.textContent = labels[index][1]; });
  }
  if (input) input.placeholder = chatText('chat.placeholder', 'Shkruani një pyetje...');
  if (send) send.setAttribute('aria-label', chatText('chat.send', 'Dërgo pyetjen'));
  if (note) note.textContent = chatText('chat.note', 'Përgjigje për faqen dhe kompaninë, me pak shkëlqim.');
}

async function streamChatReply(messages, onText) {
  let lastError = null;
  for (const endpoint of CHAT_ENDPOINTS) {
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: messages.slice(-8) }) });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        lastError = data.error || ("http_" + response.status);
        if (response.status !== 404) break;
        continue;
      }
      if (!response.body || !response.headers.get("content-type")?.includes("text/event-stream")) {
        const data = await response.json();
        if (data.reply) { onText(String(data.reply)); return String(data.reply); }
        throw new Error("empty_reply");
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let full = "";
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() || "";
        for (const event of events) {
          const line = event.split(/\r?\n/).find((part) => part.startsWith("data:"));
          if (!line) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") continue;
          const parsed = JSON.parse(data);
          if (parsed.error) throw new Error(parsed.error);
          if (parsed.delta) { full += parsed.delta; onText(full); }
        }
        if (done) break;
      }
      if (!full) throw new Error("empty_reply");
      return full;
    } catch (error) {
      lastError = error?.message || "network";
      if (endpoint === CHAT_ENDPOINTS[CHAT_ENDPOINTS.length - 1]) break;
    }
  }
  throw new Error(lastError || "offline");
}

async function askChat(text, ui) {
  const trimmed = String(text || "").trim();
  const visitorLanguage = chatLanguage(trimmed);
  if (!trimmed || ui.busy) return;
  if (trimmed.length > CHAT_MAX_INPUT) {
    createChatMessage(ui.messages, "assistant", chatTextFor(visitorLanguage, 'chat.tooLong', 'Kjo pyetje është pak e gjatë. Mbaje nën ' + CHAT_MAX_INPUT + ' karaktere dhe provojmë sërish.').replace('1200', String(CHAT_MAX_INPUT)));
    scrollChat(ui.messages);
    return;
  }
  createChatMessage(ui.messages, "user", trimmed);
  chatHistory.push({ role: "user", content: trimmed });
  saveChatHistory();
  scrollChat(ui.messages);
  ui.busy = true;
  ui.form.classList.add("is-busy");
  ui.input.disabled = true;
  ui.send.disabled = true;
  const typing = showChatTyping(ui.messages);
  scrollChat(ui.messages);
  try {
    await loadChatKnowledge();
    if (chatHasPartnerIntent(trimmed)) {
      await new Promise((resolve) => window.setTimeout(resolve, 220));
      typing.remove();
      const reply = renderPartnerReveal(ui.messages, chatLanguage(trimmed));
      chatHistory.push({ role: "assistant", content: reply });
      saveChatHistory();
      scrollChat(ui.messages);
      return;
    }
    const local = chatLocalReply(trimmed);
    if (local) {
      await new Promise((resolve) => window.setTimeout(resolve, 260));
      typing.remove();
      createChatMessage(ui.messages, "assistant", local);
      chatHistory.push({ role: "assistant", content: local.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") });
      saveChatHistory();
      scrollChat(ui.messages);
      return;
    }
    let messageBubble = null;
    const reply = await streamChatReply(chatHistory, (value) => {
      if (!messageBubble) { typing.remove(); messageBubble = createChatMessage(ui.messages, "assistant", value); }
      else messageBubble.innerHTML = renderChatText(value);
      scrollChat(ui.messages);
    });
    if (!messageBubble) { typing.remove(); createChatMessage(ui.messages, "assistant", reply); }
    chatHistory.push({ role: "assistant", content: reply });
    saveChatHistory();
  } catch (error) {
    typing.remove();
    const link = (label, href) => "[" + label + "](" + href + ")";
    const fallback = error.message === "rate_limited"
      ? chatTextFor(visitorLanguage, 'chat.rateLimited', 'Më ngadalë pak — dera e serverit ka marrë shumë trokitje. Provo sërish pas pak.')
      : error.message === "not_configured"
        ? chatTextFor(visitorLanguage, 'chat.notConfigured', 'Asistenti online po rregullon kravatën e serverit.') + " " + link(siteText('Katalogu'), "catalog.html") + " / " + link(siteText('Kontakti'), "index.html#contact") + "."
        : !/(door|dritare|window|system|sistem|project|projekt|catalog|katalog|contact|kontakt|partner|koleksion|collection|price|cmim|quote|ofert|address|adrese|location|lokacion)/i.test(trimmed)
          ? chatUnknownReply(trimmed)
        : chatTextFor(visitorLanguage, 'chat.error', 'Ups, kjo përgjigje u ngec te pragu. Provo sërish ose na shkruaj direkt te kontakti.') + " " + link(siteText('Kontakti'), "index.html#contact") + ".";
    createChatMessage(ui.messages, "assistant", fallback);
    chatHistory.push({ role: "assistant", content: fallback.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") });
    saveChatHistory();
    scrollChat(ui.messages);
  } finally {
    ui.busy = false;
    ui.form.classList.remove("is-busy");
    ui.input.disabled = false;
    ui.send.disabled = false;
    ui.input.focus();
  }
}

function initHolidayEdition() {
  if (!HOLIDAY_EDITION) return;
  document.body.classList.add('holiday-edition');
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const snow = document.createElement('div');
  snow.className = 'holiday-snow';
  snow.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 22; index += 1) {
    const flake = document.createElement('i');
    flake.style.setProperty('--snow-x', `${(index * 47) % 100}%`);
    flake.style.setProperty('--snow-size', `${2 + (index % 4)}px`);
    flake.style.setProperty('--snow-delay', `${(index % 9) * -1.7}s`);
    flake.style.setProperty('--snow-duration', `${12 + (index % 7)}s`);
    snow.appendChild(flake);
  }
  document.body.appendChild(snow);
}

function initChat() {
  const shell = createChatShell();
  if (!shell) return;
  const toggle = $("#siteChatToggle", shell);
  const panel = $("#siteChatPanel", shell);
  const close = $("#siteChatClose", shell);
  const expand = $("#siteChatExpand", shell);
  const messages = $("#siteChatMessages", shell);
  const form = $("#siteChatForm", shell);
  const input = $("#siteChatInput", shell);
  const send = $("button[type=\"submit\"]", form);
  chatHistory = loadChatHistory();
  if (chatHistory.length) chatHistory.forEach((item) => createChatMessage(messages, item.role, item.content));
  else createChatMessage(messages, "assistant", chatText('chat.greeting', "Përshëndetje! Unë jam MS Guide — asistent virtual për dyer, dritare, projekte dhe pak magji festive."));
  const ui = { messages, form, input, send, busy: false };
  const setOpen = (open) => {
    shell.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    panel.setAttribute("aria-hidden", String(!open));
    if (open) { input.focus(); scrollChat(messages); }
  };
  toggle.addEventListener("click", () => setOpen(!shell.classList.contains("is-open")));
  close.addEventListener("click", () => setOpen(false));
  expand?.addEventListener("click", () => { shell.classList.toggle("is-expanded"); updateChatLanguage(shell); });
  updateChatLanguage(shell);
  window.addEventListener('site-language-change', () => updateChatLanguage(shell));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && shell.classList.contains("is-open")) { setOpen(false); toggle.focus(); } });
  $$("[data-chat-prompt]", shell).forEach((button) => button.addEventListener("click", () => askChat(button.dataset.chatPrompt, ui)));
  form.addEventListener("submit", (event) => { event.preventDefault(); const value = input.value; input.value = ""; askChat(value, ui); });
}

window.addEventListener('site-language-change', () => {
  renderStats();
  if (catalogData?.categories) {
    const category = new URLSearchParams(window.location.search).get('category') || 'windows';
    renderCatalog(category);
    renderProductPage();
  }
});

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
  initHolidayEdition();
  initChat();
  await loadProducts();
  initCatalog();
  renderProductPage();
  initAdvisor();
  prefillContact();
});
