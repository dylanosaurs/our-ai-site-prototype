(() => {
  'use strict';
  const tools = Array.isArray(window.OUR_TOOL_CATALOG) ? window.OUR_TOOL_CATALOG : [];
  const search = document.getElementById('search-input');
  const filters = document.getElementById('category-filters');
  const grid = document.getElementById('tool-cards');
  const count = document.getElementById('result-count');
  const empty = document.getElementById('no-results');
  const details = document.getElementById('detail-panel');
  let phase = 'All';
  const phases = [
    'All',
    '01. Study Planning & Design',
    '02. Data Collection',
    '03. Synthesis & Analysis',
    '04. Reporting & Storytelling'
  ];
  const clean = value => String(value ?? '');
  const create = (tag, className, textContent) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (textContent !== undefined) element.textContent = clean(textContent);
    return element;
  };
  function link(text, href, className = '') {
    const a = create('a', className, text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  function renderFilters() {
    filters.replaceChildren();
    for (const phaseName of phases) {
      const b = create('button', 'chip' + (phaseName === phase ? ' active' : ''), phaseName);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(phaseName === phase));
      b.addEventListener('click', () => { phase = phaseName; closeDetails(); render(); });
      filters.append(b);
    }
  }
  function card(item) {
    const article = create('article', 'tool-card');
    const top = create('div', 'card-top');
    top.append(create('span', 'tool-type', item.type), create('span', 'group-tag', item.group));
    const title = create('h3', '', item.title);
    const description = create('p', 'card-description', item.description);
    const meta = create('div', 'card-metadata');
    meta.append(create('span', 'phase-pill', (item.phases || []).join(' · ')), create('span', 'version', item.sourceVersion));
    const actions = create('div', 'card-actions');
    const view = create('button', 'button button-card', 'View details →');
    view.type = 'button';
    view.addEventListener('click', () => showDetails(item));
    actions.append(view, link('Source on GitHub ↗', item.github, 'text-link'));
    article.append(top, title, description, meta, actions);
    return article;
  }
  function render() {
    renderFilters();
    const q = search.value.trim().toLocaleLowerCase();
    const found = tools.filter(item => (phase === 'All' || (item.phases || []).includes(phase)) &&
      [item.title, item.description, item.terms, item.group, ...(item.phases || [])].join(' ').toLocaleLowerCase().includes(q));
    grid.replaceChildren(...found.map(card));
    empty.hidden = found.length !== 0;
    count.textContent = `${found.length} ${found.length === 1 ? 'tool' : 'tools'} found`;
  }
  function infoRow(label, value) {
    const row = create('div', 'info-row');
    row.append(create('dt', '', label), create('dd', '', value));
    return row;
  }
  function detailSection(title, body) {
    const section = create('section', 'detail-section');
    section.append(create('h4', '', title), create('p', '', body));
    return section;
  }
  function closeDetails() { details.hidden = true; details.replaceChildren(); }
  function showDetails(item) {
    details.replaceChildren();
    const back = create('button', 'back-button', '← Back to results');
    back.type = 'button';
    back.addEventListener('click', () => { closeDetails(); document.getElementById('browse-title').focus?.(); document.getElementById('browse').scrollIntoView({behavior:'smooth'}); });
    const heading = create('h3', '', item.title);
    heading.id = 'detail-title';
    const summary = create('p', 'detail-lead', item.description);
    const metadata = create('dl', 'info-grid');
    metadata.append(infoRow('Research phase', (item.phases || []).join(' · ')), infoRow('Tool type', item.type), infoRow('Source version', item.sourceVersion), infoRow('Evaluation label', item.review));
    const sections = create('div', 'details-grid');
    sections.append(detailSection('Intended use', item.purpose), detailSection('Limitations & evaluation', item.cautions), detailSection('Data handling', item.data));
    const action = create('div', 'detail-actions');
    action.append(link('View source & instructions ↗', item.github, 'button button-primary'));
    if (item.release) {
      action.append(link('Download pinned release ↗', item.release, 'button button-outline'));
    } else {
      const note = create('div', 'release-note', 'Pinned release download: not connected in this demonstration.');
      action.append(note);
    }
    details.append(back, heading, summary, metadata, sections, action);
    details.hidden = false;
    details.scrollIntoView({behavior:'smooth', block:'start'});
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  search.addEventListener('input', () => { closeDetails(); render(); });
  document.getElementById('clear-filters').addEventListener('click', () => { search.value = ''; phase = 'All'; closeDetails(); render(); search.focus(); });
  render();
})();
