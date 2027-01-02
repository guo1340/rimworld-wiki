'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const TEMPLATE_DIR = path.join(ROOT, 'templates');
const PARTIAL_DIR = path.join(ROOT, 'partials');

function mkEl() {
  return {
    _html: '',
    _text: '',
    attributes: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text; },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    addEventListener() {},
    querySelector() { return mkEl(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    closest() { return null; },
    focus() {},
    blur() {}
  };
}

const els = {};
['main', 'leftNav', 'rightNav', 'searchInput', 'searchResults', 'menuToggle'].forEach((id) => { els[id] = mkEl(); });
const headEl = mkEl();
global.document = {
  getElementById: (id) => els[id] || null,
  querySelector: () => mkEl(),
  querySelectorAll: () => [],
  createElement: () => mkEl(),
  addEventListener() {},
  get activeElement() { return mkEl(); },
  head: headEl
};
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.history = { pushState() {} };
let CURRENT = '/';
global.location = { get pathname() { return CURRENT; }, get origin() { return window.WikiData.site.baseUrl; } };
global.window = { addEventListener() {}, scrollTo() {}, adsbygoogle: [] };
global.URL = URL;
global.setTimeout = () => {};

require('./js/data.js');
global.window.WikiData = window.WikiData;
require('./js/meta.js');
global.window.WikiMeta = window.WikiMeta;
const D = window.WikiData;
const M = window.WikiMeta;
const APP = require.resolve('./js/app.js');

function escAttr(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escText(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function renderMain(route) {
  CURRENT = route;
  delete require.cache[APP];
  els.main._html = '';
  els.leftNav._html = '';
  els.rightNav._html = '';
  require('./js/app.js');
  return { main: els.main._html, leftNav: els.leftNav._html, rightNav: els.rightNav._html };
}
function headBlock(route) {
  const seo = M.seoFor(route);
  return '    ' + [
    `<title>${escText(seo.title)}</title>`,
    `<meta name="description" content="${escAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escAttr((seo.keywords || []).join(', '))}" />`,
    `<link rel="canonical" href="${escAttr(seo.canonical)}" />`,
    ...(route === '/' ? ['<link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />'] : []),
    `<meta property="og:site_name" content="${escAttr(D.site.name)}" />`,
    `<meta property="og:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta property="og:type" content="${escAttr(seo.ogType)}" />`,
    `<meta property="og:url" content="${escAttr(seo.canonical)}" />`,
    `<meta property="og:image" content="${escAttr(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escAttr(seo.ogImage)}" />`
  ].join('\n    ');
}
function buildPage(template, route) {
  let html = template.replace(/\s*<script defer src="\/js\/hub-news\.js"><\/script>/g, '');
  if (route === '/') {
    // The landing page already contains the article and navigation. Only the
    // interactive controls need to wait for app.js to finish initializing.
    html = html.replace('</head>', `  <style>
      body.is-loading #main > :not(.main-loading-buffer) { visibility: visible; }
      body.is-loading .main-loading-buffer { display: none; }
      body.is-loading header.site :is(.search, .menu-toggle) { visibility: hidden; }
    </style>
  </head>`);
    html = html.replace('</head>', '  <script defer src="/js/hub-news.js"></script>\n    <script defer src="/js/winter-food.js?v=20261231"></script>\n  </head>');
  }
  const decisionPage = route === '/' || route === '/base-building';
  if (decisionPage) html = html.replace('</head>', '  <link rel="stylesheet" href="/css/colony-plans.css" />\n  </head>');
  const planner = route === '/farming/winter-food-calculator';
  if (planner) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/winter-food.css" />\n    <script defer src="/js/winter-food.js?v=20261231"></script>\n  </head>');
  }
  const fields = route === '/farming/crop-guide';
  if (fields) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/field-plan.css" />\n    <script defer src="/js/field-plan.js"></script>\n  </head>');
  }
  if (route === '/factions/pirates' || decisionPage || planner || fields || M.routeInfo(route).kind === 'info') {
    html = html.replace(/\s*<script\b[^>]*\bsrc="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/g, '');
  }
  html = html.replace(/<!-- rww:head -->[\s\S]*?<!-- \/rww:head -->/, '<!-- rww:head -->\n' + headBlock(route) + '\n    <!-- /rww:head -->');
  html = html.replace(/<script type="application\/ld\+json" id="rww-jsonld">[\s\S]*?<\/script>/, '<script type="application/ld+json" id="rww-jsonld">' + JSON.stringify(M.jsonLdFor(route)) + '</script>');
  html = applyChrome(html, renderMain(route));
  if (fields) html = html.replace('{{fieldPlanner}}', readPartial('field-plan'));
  if (planner) html = html.replace('{{winterPlanner}}', readPartial('winter-food'));
  return normalizeInternalLinks(html);
}
function buildStaticTemplate(template, chrome) {
  return normalizeInternalLinks(applyChrome(template, chrome));
}
function readPartial(name) {
  return fs.readFileSync(path.join(PARTIAL_DIR, name + '.html'), 'utf8');
}
function renderPartial(name, data) {
  return readPartial(name).replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] || '');
}
function applyChrome(html, chrome) {
  return html
    .replace('{{header}}', readPartial('header'))
    .replace('{{footer}}', readPartial('footer'))
    .replace('{{sidebarLeft}}', renderPartial('sidebar-left', chrome))
    .replace('{{sidebarRight}}', renderPartial('sidebar-right', chrome))
    .replace('{{main}}', chrome.main || '')
    .replace(/\n +\n(?= +<section class="category-command">)/, '\n\n');
}
function normalizeInternalLinks(html) {
  return html.replace(/href="(\/[^"#?]*)"/g, (match, href) => {
    if (href === '/' || /\.[a-z0-9]+$/i.test(href)) return match;
    return `href="${href.replace(/\/?$/, '/')}"`;
  });
}
function routes() {
  return ['/', '/about', '/privacy-policy', '/contact']
    .concat(D.categories.map((c) => '/' + c.id))
    .concat(D.pages.map((p) => '/' + p.category + '/' + p.id));
}
function outPath(route) {
  return route === '/' ? path.join(ROOT, 'index.html') : path.join(ROOT, route.replace(/^\//, ''), 'index.html');
}
function writeSitemap(allRoutes) {
  const urls = allRoutes.map((r) => {
    const loc = M.seoFor(r).canonical;
    const info = M.routeInfo(r);
    const dates = info.kind === 'category'
      ? D.pages.filter(p => p.category === info.category.id).map(p => p.lastUpdated).concat(D.fieldGuides[info.category.id]?.lastUpdated, info.category.lastUpdated)
      : [info.page?.lastUpdated, r === '/' ? D.site.homeUpdated : null];
    const modified = [D.site.lastUpdated, ...dates.filter(Boolean)].sort().pop();
    const depth = r.split('/').filter(Boolean).length;
    return `  <url><loc>${loc}</loc><lastmod>${r === '/privacy-policy' ? '2026-12-30' : modified}</lastmod><changefreq>${r === '/' ? 'daily' : 'weekly'}</changefreq><priority>${r === '/' ? '1.0' : (depth === 1 ? '0.8' : '0.7')}</priority></url>`;
  }).join('\n');
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
}
function run() {
  const template = fs.readFileSync(path.join(TEMPLATE_DIR, 'base.html'), 'utf8');
  const allRoutes = routes();
  allRoutes.forEach((route) => {
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, staticArticle(route, buildPage(template, route)), 'utf8');
  });
  const notFoundTemplate = fs.readFileSync(path.join(TEMPLATE_DIR, '404.html'), 'utf8');
  fs.writeFileSync(path.join(ROOT, '404.html'), buildStaticTemplate(notFoundTemplate, renderMain('/')), 'utf8');
  writeSitemap(allRoutes);
  console.log('Static prerender complete: ' + allRoutes.length + ' HTML files generated.');
}
run();

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "colonists/traits/index.html": [
      [
        "https://colony.gamewikihub.com/guides/best-traits-tier-list/",
        "Compare starting colonist traits"
      ]
    ],
    "combat/raid-types/index.html": [
      [
        "https://colony.gamewikihub.com/combat/turrets/",
        "Check turret coverage near blind corners"
      ]
    ],
    "medical/disease-guide/index.html": [
      [
        "https://colony.gamewikihub.com/biomes/jungle/",
        "Plan for disease in a jungle settlement"
      ]
    ],
    "mods/index.html": [
      [
        "https://colony.gamewikihub.com/updates/mod-compatibility/",
        "Check a modded colony on version 1.7"
      ]
    ],
    "research/best-research-order/index.html": [
      [
        "https://colony.gamewikihub.com/guides/end-game-colony/",
        "Prepare for the ship reactor countdown"
      ]
    ],
    "storyteller-ai/randy-random/index.html": [
      [
        "https://colony.gamewikihub.com/guides/randy-random-survival/",
        "Build a survival plan for Randy Random"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;margin:2.25rem 0 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    fs.writeFileSync(file, doc.replace('</main>', () => nav + '\n</main>'));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/farming/winter-food-calculator": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=colony,colony.farming.winter-food-calculator,colony.farming.crop-guide\">Winter food in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Count ready meals first. Compare winter demand with the harvest you can plan for.</p></nav>",
    "/farming/crop-guide": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=colony,colony.farming.winter-food-calculator,colony.farming.crop-guide\">Winter food in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Count ready meals first. Compare winter demand with the harvest you can plan for.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    html[data-gwh-static] .main-loading-buffer { display: none !important; }
    body.is-loading #main > :not(.main-loading-buffer) { visibility: visible; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(header .search, #menuToggle) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body>')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
