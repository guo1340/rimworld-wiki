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
global.location = { get pathname() { return CURRENT; }, origin: 'https://rimworld.gamewikihub.com' };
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
function renderMain(route, memoRoute = route) {
  CURRENT = route;
  // Preserve existing memos across editorial rebuilds. New routes use a stable hash.
  const file = memoRoute === '/404' ? path.join(ROOT, '404.html') : outPath(memoRoute);
  const prior = fs.existsSync(file) && fs.readFileSync(file, 'utf8').match(/<div class="storyteller-note"><span>Storyteller Memo<\/span><p>([^<]*)<\/p>/);
  window.__savedTip = prior && D.tips.find(t => escText(t) === prior[1]);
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
    `<meta property="og:site_name" content="RimWorld Wiki" />`,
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
    html = html.replace('</head>', '  <script defer src="/js/hub-news.js"></script>\n  </head>');
  }
  const planner = route === '/farming/winter-food-calculator';
  if (planner) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="/css/winter-food.css" />\n    <script defer src="/js/winter-food.js"></script>\n  </head>');
  }
  if (planner || M.routeInfo(route).kind === 'info') {
    html = html.replace(/\s*<script\b[^>]*\bsrc="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/g, '');
  }
  html = html.replace(/<!-- rww:head -->[\s\S]*?<!-- \/rww:head -->/, '<!-- rww:head -->\n' + headBlock(route) + '\n    <!-- /rww:head -->');
  html = html.replace(/<script type="application\/ld\+json" id="rww-jsonld">[\s\S]*?<\/script>/, '<script type="application/ld+json" id="rww-jsonld">' + JSON.stringify(M.jsonLdFor(route)) + '</script>');
  html = applyChrome(html, renderMain(route));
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
    .replace('{{main}}', chrome.main || '');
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
    const loc = D.site.baseUrl + (r === '/' ? '/' : r);
    const info = M.routeInfo(r);
    const dates = info.kind === 'category'
      ? D.pages.filter(p => p.category === info.category.id).map(p => p.lastUpdated)
      : [info.page?.lastUpdated, r === '/' ? D.site.homeUpdated : null];
    const modified = [D.site.lastUpdated, ...dates.filter(Boolean)].sort().pop();
    const depth = r.split('/').filter(Boolean).length;
    return `  <url><loc>${loc}</loc><lastmod>${modified}</lastmod><changefreq>${r === '/' ? 'daily' : 'weekly'}</changefreq><priority>${r === '/' ? '1.0' : (depth === 1 ? '0.8' : '0.7')}</priority></url>`;
  }).join('\n');
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, 'utf8');
}
function run() {
  const template = fs.readFileSync(path.join(TEMPLATE_DIR, 'base.html'), 'utf8');
  const allRoutes = routes();
  allRoutes.forEach((route) => {
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, buildPage(template, route), 'utf8');
  });
  const notFoundTemplate = fs.readFileSync(path.join(TEMPLATE_DIR, '404.html'), 'utf8');
  fs.writeFileSync(path.join(ROOT, '404.html'), buildStaticTemplate(notFoundTemplate, renderMain('/', '/404')), 'utf8');
  writeSitemap(allRoutes);
  console.log('Static prerender complete: ' + allRoutes.length + ' HTML files generated.');
}
run();
