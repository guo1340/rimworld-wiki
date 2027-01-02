(function () {
  const D = window.WikiData;
  const main = document.getElementById('main');
  const leftNav = document.getElementById('leftNav');
  const rightNav = document.getElementById('rightNav');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const menuToggle = document.getElementById('menuToggle');

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const category = (id) => D.categories.find((c) => c.id === id);
  const pagesIn = (id) => D.pages.filter((p) => p.category === id);
  const page = (cat, id) => D.pages.find((p) => p.category === cat && p.id === id);
  const route = () => (location.pathname.replace(/\/$/, '') || '/').replace('/index.html', '/');
  const priority = ['01', '02', '03', '04', '05'];
  const firstLoadStarted = Date.now();
  const hrefFor = (href) => {
    if (!href || href === '/' || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return href;
    return href.startsWith('/') && !/\.[a-z0-9]+$/i.test(href) ? href.replace(/\/?$/, '/') : href;
  };
  const routeHref = (cat, id) => hrefFor(`/${cat}/${id}`);
  const categoryHref = (id) => hrefFor(`/${id}`);
  const normalizeBodyLinks = (html) => String(html || '').replace(/href="(\/[^"#?.]*[^"#?\/])"/g, (m, href) => `href="${hrefFor(href)}"`);

  function adSlot(kind) {
    // Keep the home feature break and the separate end-of-article slot.
    if (kind === 'banner' && route() !== '/') return '';
    if (route() === '/factions/pirates' || route() === '/farming/crop-guide' || route() === '/farming/winter-food-calculator' || D.infoPages[route().split('/')[1]]) return '';
    const banner = kind === 'banner';
    return `<div class="ad-slot ad-${esc(kind)}" role="complementary" aria-label="Advertisement"><span class="ad-label">Advertisements</span><ins class="adsbygoogle" style="display:block;${banner ? 'width:100%;height:90px;' : ''}" data-ad-client="ca-pub-1319817671788428" data-ad-slot="6141169453" ${banner ? '' : 'data-ad-format="auto"'} data-full-width-responsive="true"></ins></div>`;
  }
  function loadAds() {
    if (route() === '/' || route() === '/base-building') return;
    if (window.__GW_PRERENDER__) return;
    const script = document.querySelector('script[src*="/pagead/js/adsbygoogle.js"]');
    if (!script) return;

    // The asynchronous library and the initial loading screen can finish in either order.
    function start() {
      const pending = new Map();
      for (const unit of document.querySelectorAll('.ad-slot > ins.adsbygoogle:not([data-adsbygoogle-status])')) {
        pending.set(unit.parentElement, unit);
        // A push selects the next unit in DOM order. Do not let a hidden
        // sidebar take the request intended for an article.
        unit.remove();
      }
      if (!pending.size) return;
      const observer = window.ResizeObserver ? new ResizeObserver(requestVisible) : null;
      const reveal = new MutationObserver(requestVisible);
      function requestVisible() {
        if (document.documentElement.classList.contains('loading') || document.body.classList.contains('is-loading')) return;
        for (const [box, unit] of pending) {
          if (!box.isConnected || !box.clientWidth || getComputedStyle(box).visibility !== 'visible') continue;
          pending.delete(box);
          if (observer) observer.unobserve(box);
          box.appendChild(unit);
          try { window.adsbygoogle.push({}); } catch (e) { /* Ads unavailable. */ }
        }
        if (!pending.size) {
          reveal.disconnect();
          window.removeEventListener('resize', requestVisible);
        }
      }
      if (observer) pending.forEach((unit, box) => observer.observe(box));
      else window.addEventListener('resize', requestVisible);
      for (const node of [document.documentElement, document.body]) {
        reveal.observe(node, { attributes: true, attributeFilter: ['class'] });
      }
      requestVisible();
    }

    if (window.adsbygoogle) start();
    else script.addEventListener('load', start, { once: true });
  }
  function revealMainContent() {
    const body = document.body;
    if (!body || !body.classList.contains('is-loading')) return;
    const elapsed = Date.now() - firstLoadStarted;
    const wait = Math.max(0, 280 - elapsed);
    window.setTimeout(() => {
      window.requestAnimationFrame ? window.requestAnimationFrame(() => body.classList.remove('is-loading')) : body.classList.remove('is-loading');
    }, wait);
  }
  function setMeta(attr, key, value) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = value || '';
  }
  function applySeo(r) {
    if (!window.WikiMeta || !document.head) return;
    const seo = window.WikiMeta.seoFor(r);
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'keywords', seo.keywords.join(', '));
    setMeta('property', 'og:title', seo.ogTitle);
    setMeta('property', 'og:description', seo.ogDescription);
    setMeta('property', 'og:type', seo.ogType);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:image', seo.ogImage);
    setMeta('name', 'twitter:title', seo.ogTitle);
    setMeta('name', 'twitter:description', seo.ogDescription);
    setMeta('name', 'twitter:image', seo.ogImage);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = seo.canonical;
    let ld = document.getElementById('rww-jsonld');
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.id = 'rww-jsonld';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(window.WikiMeta.jsonLdFor(r));
  }

  function sourceNotes(entity) {
    if (entity?.references?.length) {
      const links = entity.references.map(s => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('');
      return `<aside class="source-notes"><b>Sources and scope</b><div class="src-meta"><span>${esc(entity.scope)}</span><span>Updated <time datetime="${esc(entity.lastUpdated)}">${esc(entity.lastUpdated)}</time></span></div><ul>${links}</ul><a href="/contact/">Report a correction</a></aside>`;
    }
    if (entity?.releaseSources) {
      const links = entity.releaseSources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('');
      return `<aside class="source-notes"><b>Developer sources</b><div class="src-meta">Guide updated <time datetime="${esc(entity.lastUpdated)}">${esc(entity.lastUpdated)}</time></div><ul>${links}</ul><a href="https://gamewikihub.com/news/#rimworld">More RimWorld news on GameWikiHub</a></aside>`;
    }
    const list = (entity && entity.sources || ['communityWiki', 'officialSite']).map((k) => D.sourceRegistry[k]).filter(Boolean);
    return `<aside class="source-notes"><b>Archive sources</b><div class="src-meta"><span>Updated ${esc(D.site.lastUpdated)}</span><span>${esc(D.site.buildStatus)}</span></div><ul>${list.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a> - ${esc(s.note)}</li>`).join('')}</ul></aside>`;
  }
  function sectionsHTML(sections) {
    return sections.map((s, i) => `<section class="colony-section"><h3><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.h)}</h3>${normalizeBodyLinks(s.body)}${s.list ? `<div class="task-grid">${s.list.map((x, n) => `<div><b>${priority[(n + i) % priority.length]}</b>${esc(x)}</div>`).join('')}</div>` : ''}</section>`).join('');
  }
  function relatedBlock(p) {
    return `<div class="related-orders">${relatedPages(p).map((r) => `<a href="${esc(hrefFor(r.href))}">${esc(r.label)}</a>`).join('')}</div>`;
  }
  function relatedPages(p, count = 5) {
    const sameCategory = D.pages
      .filter((candidate) => candidate.category === p.category && candidate.id !== p.id)
      .slice(0, count)
      .map((candidate) => ({ label: candidate.title, href: routeHref(candidate.category, candidate.id) }));
    const explicit = (p.related || [])
      .filter((r) => r && r.href && r.href !== `/${p.category}`)
      .map((r) => ({ label: r.label, href: r.href }));
    const seen = new Set();
    return [...explicit, ...sameCategory].filter((item) => {
      const key = p.references ? hrefFor(item.href) : item.href;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, count);
  }

  function renderLeftNav(active) {
    leftNav.innerHTML = `<div class="panel-title">Architect Menu</div>${D.categories.map((c, i) => `<a class="architect-row" href="${esc(categoryHref(c.id))}" data-r="/${esc(c.id)}"><span>${String(i + 1).padStart(2, '0')}</span><b>${esc(c.title)}</b></a>`).join('')}<div class="panel-title compact">Comms</div><a class="architect-row" href="/about/" data-r="/about"><span>AB</span><b>About</b></a><a class="architect-row" href="/privacy-policy/" data-r="/privacy-policy"><span>PP</span><b>Privacy</b></a><a class="architect-row" href="/contact/" data-r="/contact"><span>CT</span><b>Contact</b></a>`;
    leftNav.querySelectorAll('a').forEach((a) => {
      const r = a.getAttribute('data-r');
      if (r && (active === r || active.startsWith(r + '/'))) a.classList.add('active');
    });
  }
  function renderRightNav() {
    rightNav.innerHTML = `<div class="panel-title">Colony planning</div>
      <a class="alert-card red" href="/getting-started/first-week-survival/">Plan the first seven days</a>
      <a class="alert-card orange" href="/farming/winter-food-calculator/">Check winter food supplies</a>
      <a class="alert-card blue" href="/guides/efficient-freezer-setups/">Diagnose a warming freezer</a>
      <div class="panel-title compact">Guide shortcuts</div>
      <a href="/farming/crop-guide/">Compare crops</a>
      <a href="/farming/animal-farming/">Estimate a pen's feed needs</a>
      <a href="/base-building/freezer-design/">Build a freezer</a>
      <a href="/power/power-grid-design/">Calculate battery runtime</a>
      <a href="/biomes/tundra/">Plan for the tundra</a>
      <div class="storyteller-note"><span>Check your setup</span><p>Compare the guide's assumptions with your difficulty, mods and game version.</p><a href="/contact/">Report a correction</a></div>`;
  }
  function renderHome() {
    const topics = {
      'getting-started': 'Choose a scenario, plan the first week and check your colony’s wealth.',
      colonists: 'Look up skills, passions, traits, mood and relationships.',
      'base-building': 'Compare room layouts, storage capacity and building costs.',
      combat: 'Identify a raid and review cover, weapons and armor.',
      research: 'Find the research tree and compare benches.',
      power: 'Plan battery capacity and compare electricity sources.',
      farming: 'Choose crops for your soil and count meals for winter.',
      medical: 'Find guides to disease, injuries and surgery.',
      biomes: 'Plan for the tundra, desert, ice sheet or temperate forest.',
      factions: 'Look up pirates, outlanders and the Empire.',
      'storyteller-ai': 'Compare Cassandra Classic, Phoebe Chillax and Randy Random.',
      dlc: 'Browse Royalty, Ideology, Biotech and Anomaly.',
      mods: 'Check RimHUD and Hospitality (Continued) before installing.',
      guides: 'Troubleshoot a freezer or rethink a defensive layout.',
      updates: 'Read patch notes and check mod compatibility.'
    };
    const tasks = [
      ['first-week-survival', 'Just landed?', 'Assign jobs and plan for a late first harvest.'],
      ['storage-systems', 'Rice still outside?', 'Check shelf space and hauling priorities.'],
      ['efficient-freezer-setups', 'Freezer warming up?', 'Trace the cooler exhaust and door traffic.'],
      ['hospital-design', 'Wounded after a raid?', 'Set up a ward and leave space for a monitor.'],
      ['power-grid-design', 'Short on power?', 'Estimate how long the batteries can cover the gap.'],
      ['best-mods', 'Picking your first mod?', 'Compare a detailed character display with guest management.']
    ];
    main.innerHTML = `<section class="colony-hero task-hero">
        <img src="/assets/images/hero/homepage-hero.svg" alt="" />
        <div class="colony-overlay">
          <div class="hero-terminal">
            <span class="kicker">RimWorld 1.7 on PC</span>
            <h1>GameWikiHub Colony Guide</h1>
            <p>Start with the next decision in your save. Plan your first shelter, keep food cold or check where a raid might break through.</p>
            <div class="hero-actions">
              <a href="/getting-started/beginner-guide/">First shelter</a>
              <a href="/base-building/freezer-design/">Build a freezer</a>
              <a href="/combat/raid-types/">Identify a raid</a>
              <a href="/farming/winter-food-calculator/">Plan winter food</a>
            </div>
          </div>
        </div>
      </section>
      <nav class="game-news" aria-label="Game updates"><strong>News</strong><a data-gwh-news="rimworld" href="https://gamewikihub.com/news/#rimworld">RimWorld news on GameWikiHub</a><a href="https://gamewikihub.com/news/feed.xml" type="application/rss+xml">All games RSS</a><a href="/updates/patch-notes/">Patch guide</a></nav>
      <section class="colony-plan" aria-labelledby="pantry-title">
        <h2 id="pantry-title">Can the colony eat if the cook gets sick?</h2>
        <p>Count only ready meals that will stay edible. Leave out caravan supplies and meals your people cannot eat. This quick check budgets two meals per person per day. Adjust that estimate in the full planner.</p>
        <form id="pantry" hidden>
          <div class="pantry-fields">
            <label>People<input name="people" type="number" min="1" max="1000" required value="3"></label>
            <label>Days without cooking<input name="days" type="number" min="0" max="600" required value="5"></label>
            <label>Ready meals<input name="ready" type="number" min="0" max="10000000" required value="22"></label>
          </div>
          <p id="pantry-answer" role="status"></p>
          <div class="pantry-actions">
            <a id="pantry-next" href="/farming/winter-food-calculator/">Use these numbers in the winter food calculator &rarr;</a>
            <button type="reset">Reset example</button>
          </div>
        </form>
        <h3>Can 80 rice cover the last eight meals?</h3>
        <p>Three people need 30 meals for five days at this rate. With 22 ready, you can feed all three for three full days with four meals left. The fifth day ends eight meals short.</p>
        <p>If you still have time to cook, turn 80 rice into eight <a href="https://rimworldwiki.com/wiki/Simple_meal">simple meals</a> before the break. That closes the gap exactly. If cooking has already stopped, count those 80 rice separately and look for eight ready meals instead.</p>
        <p>For a longer winter, use the <a href="/farming/winter-food-calculator/">winter food calculator</a>. Replace the break length with days until food reaches storage, then add a reserve and any ingredients you can cook.</p>
      </section>
      <section class="home-tasks" aria-labelledby="task-heading">
        <h2 id="task-heading" class="panel-title">What needs attention?</h2>
        <div class="blueprint-grid">
          ${tasks.map(([id, question, advice]) => {
            const p = D.pages.find(entry => entry.id === id);
            return `<a class="blueprint-card" href="${esc(routeHref(p.category, p.id))}"><span class="room-code">${esc(category(p.category).title)}</span><h3>${esc(question)}</h3><p>${esc(advice)}</p><small>Open guide &rarr;</small></a>`;
          }).join('')}
        </div>
      </section>
      <section class="home-topics" aria-labelledby="topic-heading">
        <h2 id="topic-heading" class="panel-title">Browse by topic</h2>
        <div class="blueprint-grid">
          ${D.categories.map(c => `<a class="blueprint-card" href="${esc(categoryHref(c.id))}"><h3>${esc(c.title)}</h3><p>${esc(topics[c.id] || c.summary)}</p><small>${pagesIn(c.id).length} pages &rarr;</small></a>`).join('')}
        </div>
      </section>`;
  }

  // Each pair illustrates a measured route, independent of the game's pathfinding.
  function kitchenRoute(name, rows) {
    return `<figure><figcaption>${name}</figcaption><div class="tile-plan" aria-hidden="true">${rows.join('').split('').map(cell =>
      `<span class="tile-${cell}">${({C:'C', F:'F', D:'D', p:'•'})[cell] || ''}</span>`).join('')}</div></figure>`;
  }
  function renderBuildingPlans(c) {
    const groups = [
      ['Shelter and sleep', [
        ['base-layout-guide', 'Compare the wood saved by sharing a wall with the extra walking between two rooms.'],
        ['bedrooms', 'Compare a shared barracks with three private rooms on the same plot.']
      ]],
      ['Food and supplies', [
        ['freezer-design', 'Leave room for the cooler exhaust and keep an empty tile between the doors.'],
        ['storage-systems', 'Give the kitchen shelf first choice of the rice and let the overflow go elsewhere.']
      ]],
      ['Care and capture', [
        ['hospital-design', 'Start with a medical bed, then fit a monitor between two hospital beds.'],
        ['prison-design', 'Check for a free prisoner sleeping spot and a door that closes.']
      ]],
      ['Defense and fire', [
        ['killboxes', 'Trace the approach to four firing positions and check the retreat route.'],
        ['fire-safety', 'Measure a field firebreak and compare the trigger and spray distances of a firefoam popper.']
      ]]
    ];
    main.innerHTML = `<section class="category-command">
        <span class="kicker">RimWorld 1.7 on PC</span>
        <h1>${esc(c.title)}</h1>
        <p>Before drawing walls, mark the route that gets the most traffic. For a kitchen, start at the stove and trace the trip to the food shelf. Leave the aisle clear and put the freezer entrance close to the cook.</p>
        <p>Already have a cold room? If the food is warm, <a href="/guides/efficient-freezer-setups/">check the cooler</a>. If supplies run out before the next harvest, <a href="/farming/winter-food-calculator/">estimate the shortfall</a>.</p>
      </section>
      <section class="colony-plan" aria-labelledby="door-title">
        <h2 id="door-title">Move the door or move the shelf?</h2>
        <p>Mark the cook’s standing tile (C) and the pickup tile beside the food shelf (F). In these two plans, a wall separates them. Each dot marks a step along the aisle. Count the door (D) and the destination, but skip the starting tile.</p>
        <div class="tile-pair">
          ${kitchenRoute('Offset door · 10 steps', ['eeeeweeee','eCeeweeFe','epeeweepe','epppDpppe','eeeeweeee'])}
          ${kitchenRoute('Aligned door · 6 steps', ['eeeeweeee','eCppDppFe','eeeeweeee','eeeeweeee','eeeeweeee'])}
        </div>
        <p>The two work tiles are six columns apart. A doorway two rows below them adds two steps down and two back up. Align it with both work tiles and a round trip falls from 20 steps to 12. Six ingredient runs save 48 steps.</p>
        <p>Try moving the shelf first if rebuilding would open a cold room. Mark the new pickup tile and count again. If you still have to turn twice to reach the doorway, try a new door position on paper before changing the wall.</p>
        <p>This sketch counts horizontal and vertical moves only. Diagonal travel, <a href="https://rimworldwiki.com/wiki/Door">door opening time</a> and <a href="https://rimworldwiki.com/wiki/Temperature">heat exchange</a> can change the tradeoff. Watch one real cooking bill before committing materials.</p>
      </section>
      ${groups.map(([heading, cards]) => `<section class="building-group">
          <h2 class="panel-title">${esc(heading)}</h2>
          <div class="blueprint-grid">
            ${cards.map(([id, advice]) => {
              const p = page(c.id, id);
              return `<a class="blueprint-card" href="${esc(routeHref(c.id, id))}"><h3>${esc(p.title)}</h3><p>${esc(advice)}</p><small>${esc(p.facts.slice(0, 2).join(' / '))}</small></a>`;
            }).join('')}
          </div>
        </section>`).join('\n      ')}`;
  }
  function renderFieldGuide(c, guide) {
    main.innerHTML = `${adSlot('banner')}
      <section class="category-command">
        <span class="kicker">${esc(guide.scope)}</span>
        <h1>${esc(c.guideTitle)}</h1>
        <p>${esc(c.summary)}</p>
      </section>
      <section class="building-group">
        <h2 class="panel-title">${esc(guide.heading)}</h2>
        <div class="colony-section">
          ${guide.steps.map(([label, detail]) => `<p><strong>${esc(label)}.</strong> ${esc(detail)}</p>`).join('\n          ')}
        </div>
      </section>
      ${guide.groups.map(([heading, cards]) => `<section class="building-group">
          <h2 class="panel-title">${esc(heading)}</h2>
          <div class="blueprint-grid">
            ${cards.map(([categoryId, id, advice]) => {
              const p = page(categoryId, id);
              return `<a class="blueprint-card" href="${esc(routeHref(categoryId, id))}"><h3>${esc(p.title)}</h3><p>${esc(advice)}</p><small>Open guide &rarr;</small></a>`;
            }).join('')}
          </div>
        </section>`).join('\n      ')}
      ${sourceNotes(guide)}
      ${adSlot('in-article')}`;
  }
  function renderCategory(id) {
    const c = category(id);
    if (!c) return render404(id);
    if (id === 'base-building') return renderBuildingPlans(c);
    if (D.fieldGuides?.[id]) return renderFieldGuide(c, D.fieldGuides[id]);
    main.innerHTML = `${adSlot('banner')}<section class="category-command"><span class="kicker">Architect tab</span><h1>${esc(c.title)}</h1><p>${esc(c.summary)}</p></section><section class="blueprint-grid wide">${pagesIn(id).map((p, i) => `<a class="blueprint-card" href="${esc(routeHref(p.category, p.id))}"><span class="room-code">${esc(c.title.slice(0, 2).toUpperCase())}-${String(i + 1).padStart(2, '0')}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><small>${esc(p.facts.slice(0, 2).join(' / '))}</small></a>`).join('')}</section>${adSlot('in-article')}`;
  }
  function renderDetail(cat, id) {
    const c = category(cat);
    const p = page(cat, id);
    if (!c || !p) return render404(cat + '/' + id);
    main.innerHTML = `${adSlot('banner')}<article class="colony-page"><header class="page-command"><div><div class="breadcrumb"><a href="${esc(categoryHref(c.id))}">${esc(c.title)}</a> / ${esc(p.title)}</div><h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p></div></header>${p.id === 'winter-food-calculator' ? '{{winterPlanner}}' : p.id === 'crop-guide' ? '{{fieldPlanner}}' : ''}<div class="article-layout"><div>${sectionsHTML(p.sections)}${relatedBlock(p)}${sourceNotes(p)}</div><aside class="article-rail"><div class="work-priority"><b>Quick Facts</b>${p.facts.map((x, i) => `<div><span>${priority[i % priority.length]}</span>${esc(x)}</div>`).join('')}</div><div class="inspection-panel"><b>Inspection</b><a href="${esc(categoryHref(c.id))}">Category: ${esc(c.title)}</a>${relatedPages(p, 5).map((r) => `<a href="${esc(hrefFor(r.href))}">${esc(r.label)}</a>`).join('')}</div></aside></div></article>${adSlot('in-article')}`;
  }
  function renderInfo(slug) {
    const p = D.infoPages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `${adSlot('banner')}<article class="colony-page"><header class="page-command"><div><div class="breadcrumb">Comms / ${esc(p.title)}</div><h1>${esc(p.title)}</h1></div></header><div class="article-layout"><section class="colony-section">${normalizeBodyLinks(p.body)}</section><aside class="inspection-panel"><b>Site Files</b><a href="/about/">About</a><a href="/privacy-policy/">Privacy Policy</a><a href="/contact/">Contact</a></aside></div>${slug === 'contact' || slug === 'privacy-policy' ? '' : sourceNotes(p)}</article>`;
  }
  function render404(slug) {
    main.innerHTML = `<section class="colony-page"><header class="page-command"><div><h1>Colony Record Missing</h1><p>No archive entry found for <code>${esc(slug)}</code>.</p><p><a href="/">Return to colony command</a></p></div></header></section>`;
  }
  function navigate() {
    if (document.body && window.__GW_PRERENDER__) document.body.classList.add('is-loading');
    const r = route();
    renderLeftNav(r);
    renderRightNav();
    const seg = r.split('/').filter(Boolean);
    if (r === '/') renderHome();
    else if (seg.length === 1 && category(seg[0])) renderCategory(seg[0]);
    else if (seg.length === 1 && D.infoPages[seg[0]]) renderInfo(seg[0]);
    else if (seg.length === 2) renderDetail(seg[0], seg[1]);
    else render404(r);
    applySeo(r);
    setTimeout(loadAds, 0);
    revealMainContent();
  }
  function go(path) {
    const clean = path.replace(/\/$/, '') || '/';
    if (clean === route()) return;
    history.pushState({}, '', clean);
    leftNav.classList.remove('open');
    navigate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const searchIndex = Array.isArray(D.searchIndex) ? D.searchIndex : [
    ...D.categories.map((c) => ({ title: c.title, sub: 'Architect Tab', href: '/' + c.id, tags: c.summary })),
    ...D.pages.map((p) => ({ title: p.title, sub: category(p.category).title, href: '/' + p.category + '/' + p.id, tags: p.facts.join(' ') })),
    ...Object.entries(D.infoPages).map(([k, p]) => ({ title: p.title, sub: 'Comms', href: '/' + k, tags: p.body }))
  ];
  function runSearch(q) {
    if (!q) {
      searchResults.classList.remove('open');
      return;
    }
    const low = q.toLowerCase();
    const matches = searchIndex.filter((x) => (x.title + ' ' + x.sub + ' ' + x.tags).toLowerCase().includes(low)).slice(0, 12);
    searchResults.innerHTML = matches.length ? matches.map((m) => `<a href="${esc(hrefFor(m.href))}">${esc(m.title)}<span>${esc(m.sub)}</span></a>`).join('') : '<div class="empty">No colony records match.</div>';
    searchResults.classList.add('open');
  }
  if (!window.__GW_PRERENDER__ && route() === '/') {
    const query = new URLSearchParams(location.search).get('q')?.trim();
    if (query) {
      searchInput.value = query;
      runSearch(query);
    }
  }
  searchInput.addEventListener('input', () => runSearch(searchInput.value.trim()));
  function setMenu(open) {
    leftNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }
  searchInput.addEventListener('focus', () => {
    if (menuToggle) setMenu(false);
    runSearch(searchInput.value.trim());
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) {
      if (!e.target.closest('.search')) searchResults.classList.remove('open');
      return;
    }
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return;
    const url = new URL(href, location.origin);
    if (url.origin !== location.origin) return;
    if (!window.__GW_PRERENDER__) {
      searchInput.value = '';
      searchResults.classList.remove('open');
      return;
    }
    e.preventDefault();
    searchInput.value = '';
    searchResults.classList.remove('open');
    go(url.pathname);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      searchResults.classList.remove('open');
      if (menuToggle && leftNav.classList.contains('open')) {
        setMenu(false);
        menuToggle.focus();
      }
    }
  });
  window.addEventListener('popstate', () => { if (window.__GW_PRERENDER__) navigate(); });
  if (menuToggle && !window.__GW_PRERENDER__) {
    menuToggle.setAttribute('aria-controls', 'leftNav');
    setMenu(false);
    menuToggle.onclick = () => setMenu(!leftNav.classList.contains('open'));
  }
  if (window.__GW_PRERENDER__) {
    navigate();
  } else {
    setTimeout(loadAds, 0);
    revealMainContent();
  }
  if (document.documentElement?.hasAttribute?.('data-gwh-static')) document.documentElement.classList.add('gwh-bound');
})();
