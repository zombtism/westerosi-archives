'use strict';

const get = id => document.getElementById(id);
const nav = get('nav');
const home = get('home');
const panel = get('archive-panel');
const main = get('archive-main');
const searchDialog = get('search-dialog');
const searchInput = get('search');
const readingButton = get('reading-mode');
const menuButton = get('menubtn');

function element(tag, label, className) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function link(id, label, className) {
  const node = element('a', label, className);
  node.href = '#' + id;
  return node;
}

const departments = {
  foundations: ['Foundations', 'Geography, settlement guides, and the institutions that shape everyday life.'],
  government: ['Government & Law', 'Houses, charters, civil rights, and the workings of the realm.'],
  healthcare: ['Healthcare', 'Entitlements, medical institutions, and the people who provide care.'],
  economics: ['Economics', 'Coinage, wages, public finance, and the movement of goods.'],
  history: ['History', 'Chronologies, archival research, and the records of the AU.'],
  anthropology: ['Anthropology', 'Languages, kinship, religion, foodways, and material culture.'],
  science: ['Natural Sciences', 'Ecology, geology, astronomy, and the limits of technology.'],
  magic: ['Magical Physics', 'Magic, draconic inheritance, and working models in thaumaturgy and arcane science.']
};

const subjectDepartments = {
  'Healthcare department': 'healthcare',
  'Politics, law & dynasties': 'government',
  'Individual Record Catalogues': 'foundations',
  'Theology & Religious Life': 'anthropology',
  'Houses, Families & Hereditary Institutions': 'government',
  'Family & Dynastic Dossiers': 'government',
  'Politics & Political Institutions': 'government',
  'Law, Justice & Civil Rights': 'government',
  'Employment Law & Labor Regulations': 'government',
  'Military, Naval & National Defense': 'government',
  'Currency & Monetary Systems': 'economics',
  'Banking, Finance & Wealth Management': 'economics',
  'Taxation & Public Finance': 'economics',
  'Business, Commerce & Industrial Development': 'economics',
  'Historical Encyclopedia': 'history',
  'Research, Models & Continuity': 'history',
  'Research & Continuity': 'history',
  'Narrative Universe': 'history',
  'People & Institutions': 'history',
  'Anthropology & Human Civilization': 'anthropology',
  'Sociology & Social Development': 'anthropology',
  'Magical Physics & Arcane Sciences': 'magic',
  'Genetics, Biology & Evolution': 'science',
  'Planetary & Astronomical Sciences': 'science',
  'Environmental Sciences & Ecology': 'science',
  'Archaeology & Historical Sciences': 'history',
  'Intellectual History & Philosophy': 'history',
  'Theology, Mythology & Folklore': 'anthropology',
  'Mortuary Sciences & Funerary Culture': 'anthropology',
  'International Relations & Geopolitics': 'government',
  'Criminology, Forensics & Civil Protection': 'government',
  'Psychology & Behavioral Sciences': 'healthcare',
  'Literature, Publishing & Information': 'anthropology',
  'Arts, Music & Performance': 'anthropology',
  'Sport, Recreation & Leisure': 'anthropology',
  'Domestic Life & Consumer Culture': 'anthropology',
  'Fashion, Design & Material Sciences': 'anthropology',
  'Advanced Architecture & Spatial Design': 'foundations',
  'Quantitative Sciences & Civilizational Validation': 'science',
  'Disaster Management & Humanitarian Affairs': 'government',
  'Primary Sources & Historical Reconstruction': 'history',
  'Individual Encyclopedic Registries': 'foundations',
  'Archival Management & Continuity': 'history',
  'Narrative Development': 'history',
  'Fashion & Material Culture': 'anthropology',
  'Cuisine & Culinary Culture': 'anthropology',
  'Theology & Religious Life': 'anthropology',
  'Arts, Entertainment & Culture': 'anthropology',
  'Flora, Fauna & Ecology': 'science',
  'Science, Engineering & Technological Development': 'science',
  'Agriculture, Food Production & Agricultural Houses': 'economics'
};

const titleDepartments = {
  'Foundations': 'geography architecture education demography transportation',
  'Government & Law': 'political constitutional the-law regional-law founding courts dynastic family-marriage military',
  'Healthcare': 'medicine',
  'Economics': 'economics agriculture purchasing',
  'History': 'historical',
  'Anthropology': 'civilizations language religion social arts',
  'Natural Sciences': 'climate cosmology natural science planetary',
  'Magical Physics': 'magic draconic-ancestry draconic-ecology'
};

const regionalMatchers = {
  Crownlands: /\bcrownlands\b|king.s landing|red keep/i,
  Dragonstone: /\bdragonstone\b/i,
  Driftmark: /\bdriftmark\b|high tide/i,
  North: /\bthe north\b|winterfell|white harbor/i,
  Reach: /\bthe reach\b|oldtown|highgarden|mander/i,
  Westerlands: /\bwesterlands\b|lannisport|casterly rock/i,
  Riverlands: /\briverlands\b|riverrun|maidenpool/i,
  Vale: /\bthe vale\b|gulltown|eyrie/i,
  Stormlands: /\bstormlands\b|storm.s end/i,
  'Iron Islands': /\biron islands\b|\bpyke\b/i,
  Dorne: /\bdorne\b|dornish|sunspear/i,
  'Beyond the Wall': /beyond the wall/i,
  Essos: /\bessos\b|free cities|braavos|pentos|qarth|valyria/i,
  'Summer Isles': /summer isles/i,
  'Sothoryos & Ulthos': /\bsothoryos\b|\bulthos\b/i
};

const dates = {
  'Before the Conquest': /\b\d+\s*BC\b|before (?:the conquest|unification)|pre-conquest|age of heroes|first men migration/i,
  '1–99 AC': /\b[1-9]\d?\s*AC\b/i,
  '100–119 AC': /\b11\d\s*AC\b|\b10\d\s*AC\b/i,
  '120–139 AC': /\b1[23]\d\s*AC\b/i
};

const entries = JSON.parse(get('data').textContent).map(({id, name}) => {
  const page = get(id);
  const originalSubject = page.querySelector('.eyebrow')?.textContent.split('/').at(-1).trim() || '';
  const intro = page.querySelector('.lede')?.textContent || '';
  const sourceStatus = page.querySelector('.article-controls span')?.textContent || '';
  const titleMatch = Object.keys(departments).find(key =>
    titleDepartments[departments[key][0]].split(' ').some(prefix => id === prefix || id.startsWith(prefix + '-'))
  );
  const department = id === 'draconic-ecology-hereditary-research' ? 'magic' : subjectDepartments[originalSubject] || titleMatch || 'foundations';
  const subject = ['Lore', 'Foundational reference', 'Culture', 'Healthcare department'].includes(originalSubject)
    ? ({government: 'Legal & political foundations', anthropology: 'Culture & society', science: 'Natural world', magic: 'Magic & inheritance', healthcare: 'Care & institutions'}[department] || 'General reference')
    : originalSubject;
  const status = /^(?:historical-(?:research|medical-references)|civilization-research|living-world-research|advanced-historical-research)/.test(id)
    ? 'Research'
    : /\bestablished AU canon\b/i.test(sourceStatus) ? 'Established AU canon'
      : /draft|proposed|working reference/i.test(sourceStatus + ' ' + intro) ? 'Working draft' : 'AU reference';
  const sections = [...page.querySelectorAll('section[id]')].map(section => {
    const copy = section.querySelector('[data-section-copy]')?.textContent || '';
    const heading = section.querySelector('h2')?.textContent || section.id;
    const text = section.textContent.replace(copy, '').replace(/\s+/g, ' ').trim();
    return {id: section.id, node: section, heading, text, index: text.toLowerCase()};
  });
  const context = [name, intro, ...sections.map(section => section.text)].join(' ');
  const metadata = [name, intro, ...sections.map(section => section.heading)].join(' ');
  return {
    id, name, page, department, subject, status, intro, sections,
    regions: Object.keys(regionalMatchers).filter(region => regionalMatchers[region].test(context)),
    periods: Object.keys(dates).filter(period => dates[period].test(metadata))
  };
});

const byId = new Map(entries.map(entry => [entry.id, entry]));
const bySection = new Map(entries.flatMap(entry => entry.sections.map(section => [section.id, {entry, section}])));
const groups = Object.fromEntries(Object.keys(departments).map(key => [key, entries.filter(entry => entry.department === key)]));
const views = {'writer-toolkit': 'Writer’s Toolkit', 'saved-articles': 'Bookmarks', 'reading-history': 'Reading history'};
const prefix = 'westerosi-archive.';
const storage = {
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
    catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); }
    catch { /* Reading controls still work for this session. */ }
  }
};
let bookmarks = new Set(storage.read('bookmarks', []).filter(id => byId.has(id)));
let history = storage.read('history', []).filter(item => byId.has(item.id));
let currentEntry;
let lastNavEntry;

function entryList(items) {
  const list = element('ul', '', 'entry-list');
  for (const entry of items) {
    const row = element('li');
    row.append(link(entry.id, entry.name), element('small', entry.subject + ' · ' + entry.status));
    list.append(row);
  }
  return list;
}

const primary = element('div', '', 'nav-utilities');
for (const [id, title] of Object.entries(views)) primary.append(link(id, title));
nav.append(primary, element('h2', 'Departments', 'nav-label'));
const departmentCards = get('department-cards');
const entryLinks = new Map();
const departmentLinks = new Map();

for (const [key, [title, description]] of Object.entries(departments)) {
  const id = 'browse-' + key;
  const count = groups[key].length;
  const card = link(id, '', 'tile');
  card.append(element('h3', title), element('p', description, 'tile-desc'), element('small', count + ' articles'));
  departmentCards.append(card);

  const details = element('details', '', 'nav-group');
  const summary = element('summary', title);
  const overview = link(id, 'Department overview', 'department-overview');
  departmentLinks.set(key, overview);
  details.append(summary, overview);

  for (const entry of groups[key]) {
    const row = element('div', '', 'nav-entry');
    const articleLink = link(entry.id, entry.name);
    entryLinks.set(entry.id, {articleLink, row, details});
    row.append(articleLink);
    details.append(row);
  }
  nav.append(details);
}

get('archive-count').textContent = entries.length + ' articles · ' + bySection.size + ' sections';

const relatedOverrides = {
  'universal-healthcare-entitlements': ['health-insurance-medical-finance', 'medical-law-ethics-patient-rights'],
  'health-insurance-medical-finance': ['universal-healthcare-entitlements', 'public-treasuries-appropriations-fiscal-reserves'],
  'family-marriage-succession-law': ['the-law-of-the-realm', 'targaryen-a-reconstructed-royal-dynasty'],
  'targaryen-a-reconstructed-royal-dynasty': ['velaryon-maritime-draconic-lineage', 'red-keep-residence-government-public-access'],
  'constitutional-institutional-timeline-1-120-ac': ['founding-charters-statutory-register', 'constitutional-government-legislative-procedure']
};

const glossary = {
  'AC': ['After the Conquest. The archive uses AC to date years following Aegon’s Conquest.', 'historical-chronology'],
  'BC': ['Before the Conquest. Used for events dated before Aegon’s Conquest.', 'historical-chronology'],
  'safe-conduct': ['A document authorizing passage under specified protections or conditions.', 'transportation-communication-diplomacy'],
  'dynastic compact': ['An agreement about succession, property, or political obligations between houses.', 'family-marriage-succession-law'],
  'benefit reviewer': ['An independent regional official who can hear appeals over denied healthcare services.', 'universal-healthcare-entitlements'],
  'health certificate': ['A portable record that can establish enrollment in the healthcare system.', 'universal-healthcare-entitlements'],
  'Faith of the Seven': ['A religious tradition whose worship, institutions, and relationship with other faiths vary across the realm.', 'faith-of-the-seven-old-gods-religious-pluralism'],
  'stag': ['A silver unit of account. The working reference model values one stag at 56 pennies.', 'the-royal-coinage-standards-of-value'],
  'stags': ['Silver units of account. The working reference model values one stag at 56 pennies.', 'the-royal-coinage-standards-of-value']
};
const inlineReferences = {
  'Red Keep': 'red-keep-residence-government-public-access',
  'High Tide': 'dragonstone-high-tide-residential-design-studies',
  'Dragonstone': 'dragonstone-regional-encyclopedia',
  'Oldtown': 'oldtown-city-of-learning-and-civic-power',
  'Aegon’s Conquest': 'historical-chronology',
  "Aegon's Conquest": 'historical-chronology',
  'Office of Common Health': 'healthcare-systems-governance',
  'Rhaenyra': 'rhaenyra-alicent-character-foundations',
  'Alicent': 'rhaenyra-alicent-character-foundations',
  'civil marriage': 'family-marriage-succession-law'
};
const inlinePattern = new RegExp('\\b(' + [...Object.keys(glossary), ...Object.keys(inlineReferences)].join('|') + ')\\b', 'gi');
const inlineTerms = new Map(Object.keys({...glossary, ...inlineReferences}).map(term => [term.toLowerCase(), term]));

function addInlineReferences(entry) {
  const used = new Set();
  for (const {node} of entry.sections) {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
      acceptNode(textNode) {
        return textNode.parentElement.closest('a, button, h2, h3, h4, code, pre, figcaption')
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const textNode of nodes) {
      let end = 0;
      const fragment = document.createDocumentFragment();
      for (const match of textNode.textContent.matchAll(inlinePattern)) {
        const term = inlineTerms.get(match[0].toLowerCase());
        if (used.has(term) || inlineReferences[term] === entry.id) continue;
        used.add(term);
        fragment.append(textNode.textContent.slice(end, match.index));
        if (glossary[term]) {
          const button = element('button', match[0], 'term');
          button.type = 'button';
          button.dataset.term = term;
          button.setAttribute('aria-haspopup', 'dialog');
          fragment.append(button);
        } else {
          fragment.append(link(inlineReferences[term], match[0], 'inline-reference'));
        }
        end = match.index + match[0].length;
      }
      if (end) {
        fragment.append(textNode.textContent.slice(end));
        textNode.replaceWith(fragment);
      }
    }
  }
}

const prepared = new Set();
function prepareArticle(entry) {
  if (prepared.has(entry.id)) return;
  prepared.add(entry.id);
  const {page, sections} = entry;
  const breadcrumb = page.querySelector('.eyebrow');
  breadcrumb.replaceChildren(link('', 'Archives'), ' / ', link('browse-' + entry.department, departments[entry.department][0]));
  const controls = page.querySelector('.article-controls');
  const status = element('span', entry.status, 'article-status');
  status.dataset.status = entry.status;
  status.title = 'Status based on the source entry’s editorial notes.';
  page.querySelector('h1').after(status);
  const save = element('button', 'Bookmark');
  save.type = 'button';
  save.dataset.bookmark = entry.id;
  controls.append(save);
  const contents = page.querySelector('.toc');
  if (contents) {
    const title = contents.querySelector('strong');
    if (title) title.textContent = 'In this article';
  }
  const related = page.querySelector('.related');
  if (related) {
    const heading = related.querySelector('h2');
    if (heading) heading.textContent = 'Related articles';
    const list = related.querySelector('ul');
    const overrideIds = relatedOverrides[entry.id] || [];
    const existing = [...list.querySelectorAll('a')].map(anchor => anchor.hash.slice(1)).filter(id => byId.has(id));
    const candidates = groups[entry.department].filter(item => item.subject === entry.subject && item !== entry).slice(0, 3).map(item => item.id);
    const ids = [...new Set([...overrideIds, ...existing, ...candidates])];
    if (ids.length) list.replaceWith(entryList(ids.map(id => byId.get(id))));
    else related.classList.add('hidden');
  }
  for (const {node} of sections) {
    for (const table of node.querySelectorAll('table')) {
      if (table.parentElement.classList.contains('tablewrap')) table.parentElement.tabIndex = 0;
    }
  }
  addInlineReferences(entry);
}

function updateNav(entry, section, department) {
  if (lastNavEntry) {
    const {articleLink, row} = entryLinks.get(lastNavEntry);
    articleLink.removeAttribute('aria-current');
    row.querySelector('ul')?.remove();
  }
  primary.querySelector('[aria-current]')?.removeAttribute('aria-current');
  for (const anchor of departmentLinks.values()) anchor.removeAttribute('aria-current');
  if (department) {
    const anchor = departmentLinks.get(department);
    anchor.setAttribute('aria-current', 'page');
    anchor.closest('details').open = true;
  }
  if (!entry) return;
  const {articleLink, row, details} = entryLinks.get(entry.id);
  articleLink.setAttribute('aria-current', 'page');
  details.open = true;
  const list = element('ul', '', 'nav-sections');
  for (const item of entry.sections) {
    const li = element('li');
    const anchor = link(item.id, item.heading);
    if (item === section) anchor.setAttribute('aria-current', 'location');
    li.append(anchor);
    list.append(li);
  }
  row.append(list);
}

function recordVisit(entry, section) {
  const previous = history.find(item => item.id === entry.id);
  history = [{id: entry.id, target: section?.id || previous?.target || entry.id}, ...history.filter(item => item.id !== entry.id)].slice(0, 40);
  storage.write('history', history);
}

function updateBookmark(entry) {
  const button = entry.page.querySelector('[data-bookmark]');
  const saved = bookmarks.has(entry.id);
  button.setAttribute('aria-pressed', saved);
  button.textContent = saved ? 'Bookmarked' : 'Bookmark';
}

const toolkit = [
  ['Everyday prices', 'In the 120 AC Crownlands model, an ordinary loaf is 2 pennies, an egg is 1 penny, and a local ferry is 4 pennies. These are ordinary-year Crownlands estimates. Oldtown prices still need a local model.', 'purchasing-power-wages-household-prices--a-120-ac-reference-basket-illustrative-ordinary-year'],
  ['Naming & forms of address', 'Start with the character’s region, home language, household, and social position. Rhoynish influence reaches personal names in Dorne. Titles and honorifics vary with culture, rank, and intimacy.', 'language-and-social-class'],
  ['Travel durations', 'The road model uses 25 km per ordinary cart day. A surveyed 150 km route takes six days of movement, with more time for rest, crossings, or weather. Use the model with surveyed distances.', 'roads-bridges-inland-navigation-passenger-services--illustrative-cost-and-time-model'],
  ['Marriage & succession', 'The proposed civil minimum is 18, with free consent and registration. Civil unions are open regardless of sex. A religious rite and a dynastic compact have separate roles in law.', 'family-marriage-succession-law--civil-religious-and-dynastic-status'],
  ['Cultural etiquette', 'Check where the scene takes place before choosing a form of address. The same title can signal rank, intimacy, professional standing, or allegiance depending on local custom.', 'language-and-social-class'],
  ['Regional food & dress', 'Use the regional foodways registry to choose dishes by staple crops, preservation, trade, and season. The dress and textiles article covers how climate, work, and local materials affect clothing.', 'regional-foodways-culinary-registry', 'regional-dress-textiles-adornment']
];

function renderPanel(id, department) {
  const title = department ? departments[department][0] : views[id];
  const breadcrumb = element('p', '', 'eyebrow');
  breadcrumb.append(link('', 'Archives'), ' / ', department ? 'Departments' : title);
  panel.replaceChildren(breadcrumb, element('h1', title));
  if (department) {
    panel.append(element('p', departments[department][1], 'lede'), entryList(groups[department]));
  } else if (id === 'writer-toolkit') {
    panel.append(element('p', 'Quick references for writing a scene, with links to the full AU notes.', 'lede'));
    const cards = element('div', '', 'toolkit-grid');
    for (const [label, summary, source, extra] of toolkit) {
      const card = element('section', '', 'toolkit-card');
      card.append(element('h2', label), element('p', summary), link(source, 'Open source entry'));
      if (extra) card.append(link(extra, 'Open dress & textiles'));
      cards.append(card);
    }
    panel.append(cards);
  } else if (id === 'saved-articles') {
    panel.append(bookmarks.size ? entryList([...bookmarks].map(key => byId.get(key))) : element('p', 'Save an article with its Bookmark button. Your bookmarks stay in this browser.', 'lede'));
  } else {
    if (!history.length) {
      panel.append(element('p', 'Articles you visit will appear here.', 'lede'));
      return;
    }
    const list = element('ul', '', 'entry-list');
    for (const {id: articleId, target} of history) {
      const row = element('li');
      row.append(link(bySection.has(target) ? target : articleId, byId.get(articleId).name));
      if (bySection.has(target)) row.append(element('small', bySection.get(target).section.heading));
      list.append(row);
    }
    const clear = element('button', 'Clear reading history');
    clear.type = 'button';
    clear.addEventListener('click', () => {
      history = [];
      storage.write('history', history);
      renderPanel(id);
      main.focus();
    });
    panel.append(list, clear);
  }
}

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}

function route(focus = true) {
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { /* Invalid fragment. */ }
  const locationSection = bySection.get(id);
  const entry = locationSection?.entry || byId.get(id);
  const section = locationSection?.section;
  const key = id.startsWith('browse-') ? id.slice(7) : '';
  const department = Object.hasOwn(departments, key) ? key : '';
  const isPanel = Boolean(department || Object.hasOwn(views, id));
  currentEntry?.page.classList.add('hidden');
  home.classList.toggle('hidden', Boolean(entry || isPanel));
  panel.classList.toggle('hidden', !isPanel);
  readingButton.hidden = !entry;
  if (!entry) setReading(false);
  setMenu(false);
  updateNav(entry, section, department);
  lastNavEntry = entry?.id;
  currentEntry = entry;
  if (entry) {
    prepareArticle(entry);
    updateBookmark(entry);
    entry.page.classList.remove('hidden');
    recordVisit(entry, section);
  } else if (isPanel) {
    const active = [...primary.querySelectorAll('a')].find(anchor => anchor.hash.slice(1) === id);
    active?.setAttribute('aria-current', 'page');
    renderPanel(id, department);
  }
  const legacy = home.contains(get(id)) && id !== 'home' ? get(id) : null;
  if (legacy && get('edition-index').contains(legacy)) get('edition-index').open = true;
  const heading = section?.node.querySelector('h2') || entry?.page.querySelector('h1') || panel.querySelector('h1');
  document.title = (section?.heading || entry?.name || (department && departments[department][0]) || views[id] || 'Home') + ' | The Westerosi Archives';
  if (focus && (entry || isPanel)) {
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
  }
  if (legacy || section) requestAnimationFrame(() => (legacy || section.node).scrollIntoView({block: 'start'}));
  else window.scrollTo({top: 0, behavior: 'instant'});
}

const filterOptions = {
  department: Object.entries(departments).map(([key, [title]]) => [key, title]),
  period: [...Object.keys(dates), 'Unspecified'].map(period => [period, period]),
  region: Object.keys(regionalMatchers).map(region => [region, region]),
  subject: [...new Set(entries.map(entry => entry.subject))].sort().map(subject => [subject, subject])
};
const filters = Object.fromEntries(Object.entries(filterOptions).map(([field, options]) => {
  const select = get('filter-' + field);
  select.add(new Option(field === 'subject' ? 'All subjects' : field === 'region' ? 'All regions' : field === 'period' ? 'All periods' : 'All departments', ''));
  for (const [value, label] of options) select.add(new Option(label, value));
  select.addEventListener('change', search);
  return [field, select];
}));
const resultList = get('search-results');
const moreResults = get('more-results');
let results = [];
let shown = 0;

function search() {
  const query = searchInput.value.trim().toLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  const {department, period, region, subject} = Object.fromEntries(Object.entries(filters).map(([key, select]) => [key, select.value]));
  results = [];
  for (const entry of entries) {
    if (department && entry.department !== department) continue;
    if (subject && entry.subject !== subject) continue;
    if (region && !entry.regions.includes(region)) continue;
    if (period && !(period === 'Unspecified' ? !entry.periods.length : entry.periods.includes(period))) continue;
    const title = entry.name.toLowerCase();
    const metadata = [title, entry.subject, entry.intro].join(' ').toLowerCase();
    if (words.every(word => metadata.includes(word))) {
      results.push({entry, id: entry.id, title: entry.name, rank: query && title.includes(query) ? 0 : 1});
    }
    if (!words.length) continue;
    for (const section of entry.sections) {
      if (!words.every(word => section.index.includes(word) || metadata.includes(word))) continue;
      const match = words.map(word => section.index.indexOf(word)).find(index => index >= 0);
      if (match === undefined) continue;
      const start = Math.max(0, match - 32);
      const snippet = (start ? '…' : '') + section.text.slice(start, match + 112).trim() + (match + 112 < section.text.length ? '…' : '');
      results.push({entry, id: section.id, title: section.heading, snippet, rank: section.heading.toLowerCase().includes(query) ? 1 : 2});
    }
  }
  results.sort((a, b) => a.rank - b.rank);
  shown = 0;
  resultList.replaceChildren();
  get('search-count').textContent = results.length ? results.length + (results.length === 1 ? ' result' : ' results') : 'No matching entries.';
  renderMore();
}

function renderMore() {
  const batch = results.slice(shown, shown + 30);
  for (const {entry, id, title, snippet} of batch) {
    const row = element('li');
    row.append(link(id, title), element('small', (id === entry.id ? departments[entry.department][0] : entry.name) + ' · ' + entry.status));
    if (snippet) row.append(element('p', snippet));
    resultList.append(row);
  }
  shown += batch.length;
  moreResults.hidden = shown >= results.length;
}

function openSearch() {
  if (searchDialog.open || document.querySelector('dialog[open]')) return;
  searchDialog.showModal();
  search();
  searchInput.focus();
}

function goFromDialog(event) {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;
  event.currentTarget.close();
  if (anchor.hash === location.hash) {
    event.preventDefault();
    route();
  }
}

const appearanceOptions = {
  theme: ['dark', 'light', 'parchment'],
  'font-size': ['standard', 'large', 'largest'],
  'line-spacing': ['comfortable', 'compact', 'spacious']
};

for (const [id, values] of Object.entries(appearanceOptions)) {
  const select = get(id);
  const setting = storage.read(id, values[0]);
  select.value = values.includes(setting) ? setting : values[0];
  document.documentElement.setAttribute('data-' + id, select.value);
  select.addEventListener('change', () => {
    document.documentElement.setAttribute('data-' + id, select.value);
    storage.write(id, select.value);
  });
}

function setReading(active) {
  document.body.classList.toggle('reading', active);
  readingButton.setAttribute('aria-pressed', active);
  readingButton.textContent = active ? 'Exit reading mode' : 'Reading mode';
}

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  setMenu(!open);
});
get('open-search').addEventListener('click', openSearch);
get('home-search').addEventListener('click', openSearch);
get('open-appearance').addEventListener('click', () => get('appearance-dialog').showModal());
readingButton.addEventListener('click', () => setReading(!document.body.classList.contains('reading')));
searchInput.addEventListener('input', search);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') resultList.querySelector('a')?.click();
});
searchDialog.addEventListener('click', goFromDialog);
moreResults.addEventListener('click', () => {
  const firstNew = shown;
  renderMore();
  resultList.children[firstNew]?.querySelector('a').focus();
});
get('glossary-dialog').addEventListener('click', goFromDialog);
document.addEventListener('keydown', event => {
  const editing = event.target.closest('input, textarea, select, [contenteditable="true"]');
  if (event.key === '/' && !editing && !event.ctrlKey && !event.metaKey && !event.altKey && !document.querySelector('dialog[open]')) {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  const save = event.target.closest('[data-bookmark]');
  if (save) {
    const id = save.dataset.bookmark;
    if (bookmarks.has(id)) bookmarks.delete(id);
    else bookmarks.add(id);
    storage.write('bookmarks', [...bookmarks]);
    updateBookmark(byId.get(id));
  }
  const term = event.target.closest('[data-term]');
  if (term) {
    const [definition, id] = glossary[term.dataset.term];
    get('glossary-title').textContent = term.textContent;
    get('glossary-definition').textContent = definition;
    const source = get('glossary-source');
    source.href = '#' + id;
    source.textContent = byId.get(id).name;
    get('glossary-dialog').showModal();
  }
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor?.hash === location.hash && anchor.getAttribute('href') !== '#archive-main' && !event.defaultPrevented) {
    event.preventDefault();
    route();
  }
});
window.addEventListener('hashchange', () => route());
const scenario = get('advanced-calculator');
if (scenario) {
  const population = get('adv-pop');
  const storageLoss = get('adv-loss');
  const physicians = get('adv-phys');
  const output = get('adv-output');
  const fields = [population, storageLoss, physicians];
  storageLoss.step = physicians.step = 'any';

  function calculateScenario() {
    if (fields.some(field => !field.value || !field.validity.valid)) {
      output.textContent = 'Enter a population from 1 to 10,000,000, a storage loss from 0 to 90%, and 0 to 100,000 physician equivalents.';
      return;
    }
    const residents = population.valueAsNumber;
    const demand = residents * 4;
    const capacity = physicians.valueAsNumber * 3600;
    const grain = residents * 0.45 * 365 / 1000 / (1 - storageLoss.valueAsNumber / 100);
    const format = value => value.toLocaleString(undefined, {maximumFractionDigits: 2});
    output.textContent = [
      `Annual grain procurement: ${format(grain)} tonnes.`,
      `Outpatient demand: ${format(demand)} visits; available slots: ${format(capacity)}; unmet slots: ${format(Math.max(0, demand - capacity))}.`,
      `Minimum outpatient equivalents (rounded up): ${format(Math.ceil(demand / 3600))}.`
    ].join(' ');
  }

  scenario.addEventListener('input', calculateScenario);
  calculateScenario();
}
route(false);
