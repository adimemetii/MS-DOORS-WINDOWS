'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const clean = (value) => String(value || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const first = (value, pattern) => {
  const match = value.match(pattern);
  return match ? clean(match[1]) : '';
};
const all = (value, pattern) => [...value.matchAll(pattern)].map((match) => clean(match[1])).filter(Boolean);
const publicOnly = (value) => {
  if (typeof value === 'string') return /\bTODO\b/i.test(value) ? null : value;
  if (Array.isArray(value)) return value.map(publicOnly).filter((item) => item !== null);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .map(([key, item]) => [key, publicOnly(item)])
      .filter(([, item]) => item !== null));
  }
  return value;
};

const index = read('index.html');
const systems = read('systems.html');
const collections = read('collections.html');
const projectsPage = read('projects.html');
const contact = read('contact.html');
const catalogPage = read('catalog.html');
const products = JSON.parse(read('products.json'));

const jsonLd = first(index, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
const business = jsonLd ? JSON.parse(jsonLd) : {};
const serviceBlocks = [...index.matchAll(/<article class="service-card">([\s\S]*?)<\/article>/gi)].map((match) => ({
  name: first(match[1], /<h3>([\s\S]*?)<\/h3>/i),
  description: first(match[1], /<p>([\s\S]*?)<\/p>/i)
}));
const collectionBlocks = [...index.matchAll(/<article class="collection-card">([\s\S]*?)<\/article>/gi)].map((match) => ({
  name: first(match[1], /<h3>([\s\S]*?)<\/h3>/i),
  description: first(match[1], /<div class="collection-card__body">[\s\S]*?<p>([\s\S]*?)<\/p>/i)
}));
const projectBlocks = [...(index + projectsPage).matchAll(/<figure class="project-card">([\s\S]*?)<\/figure>/gi)].map((match) => {
  const spans = all(match[1], /<span>([\s\S]*?)<\/span>/gi);
  return {
    name: spans[0] || '',
    location: spans[1] || '',
    alt: first(match[1], /<img[^>]+alt="([^"]*)"/i)
  };
}).filter((project) => project.name);
const partnerBlocks = [...index.matchAll(/<div class="partner-logo[^>]*">([\s\S]*?)<\/div>/gi)].map((match) => ({
  name: first(match[1], /<img[^>]+alt="([^"]*)"/i) || first(match[1], /<span class="partner-fallback">([\s\S]*?)<\/span>/i),
  logo: first(match[1], /<img[^>]+src="([^"]*)"/i)
})).filter((partner) => partner.name && partner.logo);
const nav = [
  { label: 'Kryefaqja', href: 'index.html#home' },
  { label: 'Shërbimet', href: 'index.html#services' },
  { label: 'Koleksionet', href: 'index.html#collections' },
  { label: 'Katalogu', href: 'catalog.html' },
  { label: 'Projektet', href: 'index.html#projects' },
  { label: 'Zhvillimet', href: 'index.html#developments' },
  { label: 'Partnerët', href: 'index.html#partners' },
  { label: 'Kontakti', href: 'index.html#contact' }
];

const knowledge = {
  generatedFrom: ['index.html', 'about.html', 'systems.html', 'collections.html', 'projects.html', 'contact.html', 'catalog.html', 'products.json'],
  company: {
    name: business.name || 'MS Doors & Windows',
    description: business.description || first(index, /<meta name="description" content="([^"]*)"/i),
    location: 'Skifteraj, 61000, Kosovë',
    website: business.url || 'https://msdoorsandwindows.netlify.app/',
    instagram: 'https://www.instagram.com/msdoorsandwindows/'
  },
  services: serviceBlocks,
  collections: collectionBlocks,
  catalog: publicOnly(products.categories),
  projects: projectBlocks.filter((project, index) => index < 12),
  partners: partnerBlocks,
  developments: [
    { value: 70, label: 'Projekte të përfunduara', description: 'Instalime të realizuara në Kosovë dhe jashtë saj.' },
    { value: 25, label: 'Vende të eksportit', description: 'Një rrjet që e çon standardin MS përtej kufijve.' },
    { value: 1, label: 'Fabrikë e re', description: 'Kapacitet i ndërtuar për prodhim dhe zhvillim të mëtejshëm.' }
  ],
  contact: {
    phone: '+377 44 877 682',
    whatsapp: '+377 44 877 682',
    email: 'halitisebastian1@gmail.com',
    address: 'Skifteraj, 61000, Kosovë',
    responseTime: 'Zakonisht brenda 1 dite pune.'
  },
  navigation: nav,
  pageText: {
    systems: first(systems, /<section class="page-hero">[\s\S]*?<p>([\s\S]*?)<\/p>/i),
    collections: first(collections, /<section class="page-hero">[\s\S]*?<p>([\s\S]*?)<\/p>/i),
    projects: first(projectsPage, /<section class="page-hero">[\s\S]*?<p>([\s\S]*?)<\/p>/i),
    contact: first(contact, /<section class="page-hero">[\s\S]*?<p>([\s\S]*?)<\/p>/i),
    catalog: first(catalogPage, /<section class="page-hero">[\s\S]*?<p>([\s\S]*?)<\/p>/i)
  }
};

fs.writeFileSync(path.join(root, 'chat-knowledge.json'), `${JSON.stringify(knowledge, null, 2)}\n`, 'utf8');
console.log(`Generated chat-knowledge.json with ${knowledge.services.length} services, ${knowledge.collections.length} collections, ${knowledge.partners.length} partners and ${knowledge.projects.length} projects.`);
