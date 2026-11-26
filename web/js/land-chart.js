/* Local SVG chart. Values and provenance are supplied by #land-price-data. */
(() => {
  'use strict';
  const mount = document.getElementById('land-price-chart');
  const source = document.getElementById('land-price-data');
  const readout = document.getElementById('land-price-readout');
  if (!mount || !source || !readout) return;

  let data;
  try { data = JSON.parse(source.textContent); } catch (_) { return; }
  if (!Array.isArray(data) || !data.length || !data.every(row =>
    Number.isFinite(row.year) && Number.isFinite(row.national) &&
    Number.isFinite(row.colonia) && row.national >= 0 && row.colonia >= 0)) return;

  const defaults = {
  "es": {
    "chart_national": "Uruguay · promedio nacional",
    "chart_colonia": "Colonia",
    "chart_offer": "Este campo · USD 7.500/ha",
    "chart_estimate": "aproximación orientativa",
    "chart_aria": "Evolución del precio de la tierra en Colonia y Uruguay, en dólares por hectárea",
    "chart_unit": "USD / ha"
  },
  "en": {
    "chart_national": "Uruguay · national average",
    "chart_colonia": "Colonia",
    "chart_offer": "This farm · USD 7,500/ha",
    "chart_estimate": "indicative approximation",
    "chart_aria": "Land price evolution in Colonia and Uruguay, in US dollars per hectare",
    "chart_unit": "USD / ha"
  },
  "pt": {
    "chart_national": "Uruguai · média nacional",
    "chart_colonia": "Colonia",
    "chart_offer": "Este campo · USD 7.500/ha",
    "chart_estimate": "aproximação indicativa",
    "chart_aria": "Evolução do preço da terra em Colonia e no Uruguai, em dólares por hectare",
    "chart_unit": "USD / ha"
  },
  "zh": {
    "chart_national": "乌拉圭 · 全国平均",
    "chart_colonia": "Colonia",
    "chart_offer": "本地块 · 7,500美元／公顷",
    "chart_aria": "Colonia 与乌拉圭土地价格走势，以美元／公顷表示",
    "chart_unit": "美元／公顷",
    "chart_estimate": "示意近似值"
  },
  "ja": {
    "chart_national": "ウルグアイ · 全国平均",
    "chart_colonia": "コロニア",
    "chart_offer": "本物件 · USD 7,500/ha",
    "chart_estimate": "参考概算値",
    "chart_aria": "コロニアとウルグアイの地価推移（1ヘクタール当たり米ドル）",
    "chart_unit": "USD / ha"
  },
  "ko": {
    "chart_national": "우루과이 · 전국 평균",
    "chart_colonia": "콜로니아",
    "chart_offer": "본 토지 · USD 7,500/ha",
    "chart_aria": "콜로니아와 우루과이 토지가격 추이, 헥타르당 미 달러",
    "chart_unit": "USD / ha",
    "chart_estimate": "참고용 근삿값"
  }
};
  let lang = Object.hasOwn(defaults, document.documentElement.lang) ? document.documentElement.lang : 'es';
  let labels = defaults[lang];
  let selected = data.length - 1;
  let active = selected;
  let chartWidth = 0;
  let svg;
  let marker;
  let points = [];
  const buttons = [...document.querySelectorAll('.chart-year')];
  const ns = 'http://www.w3.org/2000/svg';
  const format = value => new Intl.NumberFormat({es: 'es-UY', en: 'en-US', pt: 'pt-BR', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR'}[lang], {maximumFractionDigits: 0}).format(value);
  const element = (tag, attributes = {}, text) => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const describe = row => `${row.year}: ${labels.chart_national} USD ${format(row.national)}/ha; ${labels.chart_colonia} ${row.coloniaEstimate ? '≈ ' : ''}USD ${format(row.colonia)}/ha${row.coloniaEstimate ? ` (${labels.chart_estimate})` : ''}`;

  function update(index) {
    active = index;
    const row = data[index];
    if (marker) {
      marker.setAttribute('x1', points[index].x);
      marker.setAttribute('x2', points[index].x);
    }
    mount.querySelectorAll('.chart-point').forEach(point => {
      const isActive = Number(point.dataset.index) === index;
      point.classList.toggle('is-active', isActive);
      point.setAttribute('r', isActive ? 6 : 4);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.year) === row.year)));
    readout.replaceChildren();
    const year = document.createElement('strong');
    year.className = 'chart-readout-year';
    year.textContent = row.year;
    readout.append(year);
    [['national', labels.chart_national, row.national], ['colonia', labels.chart_colonia, row.colonia]].forEach(([name, label, value]) => {
      const item = document.createElement('span');
      item.className = `chart-readout-${name}`;
      item.textContent = `${label}: ${name === 'colonia' && row.coloniaEstimate ? '≈ ' : ''}USD ${format(value)}/ha`;
      if (name === 'colonia' && row.coloniaEstimate) item.textContent += ` · ${labels.chart_estimate}`;
      readout.append(item);
    });
  }

  function draw() {
    const width = Math.max(280, Math.min(mount.clientWidth || 720, 1000));
    chartWidth = width;
    const height = width < 480 ? 320 : 370;
    const left = width < 480 ? 48 : 60;
    const right = 18;
    const top = 36;
    const bottom = height - 35;
    const maximum = Math.ceil(Math.max(10000, ...data.map(row => Math.max(row.national, row.colonia))) / 2000) * 2000;
    const x = index => left + index * (width - left - right) / Math.max(1, data.length - 1);
    const y = value => bottom - value * (bottom - top) / maximum;
    points = data.map((row, index) => ({x: x(index), national: y(row.national), colonia: y(row.colonia)}));
    svg = element('svg', {viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-labelledby': 'land-chart-svg-title land-chart-svg-description', class: 'land-price-svg'});
    svg.append(element('title', {id: 'land-chart-svg-title'}, labels.chart_aria));
    svg.append(element('desc', {id: 'land-chart-svg-description'}, `${data.map(describe).join('. ')}. ${labels.chart_offer}.`));
    svg.append(element('text', {x: left, y: 17, class: 'chart-axis-unit'}, labels.chart_unit));

    for (let value = 0; value <= maximum; value += 2000) {
      svg.append(element('line', {x1: left, x2: width - right, y1: y(value), y2: y(value), class: 'chart-grid'}));
      svg.append(element('text', {x: left - 9, y: y(value) + 4, 'text-anchor': 'end', class: 'chart-axis-label'}, format(value)));
    }
    data.forEach((row, index) => svg.append(element('text', {x: x(index), y: height - 10, 'text-anchor': 'middle', class: 'chart-axis-label'}, row.year)));

    const area = `M ${x(0)} ${bottom} ` + points.map(point => `L ${point.x} ${point.colonia}`).join(' ') + ` L ${x(data.length - 1)} ${bottom} Z`;
    svg.append(element('path', {d: area, class: 'chart-colonia-area'}));
    marker = element('line', {x1: x(active), x2: x(active), y1: top, y2: bottom, class: 'chart-selection'});
    svg.append(marker);
    svg.append(element('line', {x1: left, x2: width - right, y1: y(7500), y2: y(7500), class: 'chart-offer-line'}));
    svg.append(element('text', {x: left + 8, y: y(7500) - 9, class: 'chart-offer-label'}, labels.chart_offer));

    ['national', 'colonia'].forEach(name => {
      for (let i = 1; i < points.length; i += 1) {
        const estimated = name === 'colonia' && (data[i - 1].coloniaEstimate || data[i].coloniaEstimate);
        svg.append(element('line', {x1: points[i - 1].x, y1: points[i - 1][name], x2: points[i].x, y2: points[i][name], class: `chart-series chart-${name}${estimated ? ' chart-estimated' : ''}`}));
      }
      points.forEach((point, index) => {
        const estimated = name === 'colonia' && data[index].coloniaEstimate;
        const circle = element('circle', {cx: point.x, cy: point[name], r: 4, class: `chart-point chart-point-${name}${estimated ? ' chart-point-estimated' : ''}`, 'data-index': index});
        circle.append(element('title', {}, describe(data[index])));
        svg.append(circle);
      });
    });
    svg.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const rect = svg.getBoundingClientRect();
      const localX = (event.clientX - rect.left) * width / rect.width;
      const index = Math.max(0, Math.min(data.length - 1, Math.round((localX - left) / (width - left - right) * (data.length - 1))));
      if (index !== active) update(index);
    });
    svg.addEventListener('pointerleave', () => update(selected));
    svg.addEventListener('click', event => {
      const rect = svg.getBoundingClientRect();
      const localX = (event.clientX - rect.left) * width / rect.width;
      selected = Math.max(0, Math.min(data.length - 1, Math.round((localX - left) / (width - left - right) * (data.length - 1))));
      update(selected);
    });
    mount.replaceChildren(svg);
    update(active);
  }

  buttons.forEach(button => {
    const select = () => {
      const index = data.findIndex(row => row.year === Number(button.dataset.year));
      if (index !== -1) { selected = index; update(index); }
    };
    button.addEventListener('click', select);
    button.addEventListener('focus', select);
  });
  document.addEventListener('languagechange', event => {
    lang = Object.hasOwn(defaults, event.detail?.lang) ? event.detail.lang : 'es';
    labels = {...defaults[lang], ...(event.detail?.dict || {})};
    draw();
  });
  draw();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      const next = Math.max(280, Math.min(mount.clientWidth || 720, 1000));
      if (Math.abs(next - chartWidth) > 1) draw();
    }).observe(mount);
  } else {
    window.addEventListener('resize', draw);
  }
})();

/* Progressive enhancement: both datasets and sources remain readable without JS. */
(() => {
  'use strict';
  const tablist = document.getElementById('land-chart-tabs');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll('[data-chart-tab]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.chartTab));
  if (!tabs.length || panels.some(panel => !panel)) return;

  function activateTab(index, focus = false) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      activateTab(next, true);
    });
  });
  const activateLinkedPanel = () => {
    const hash = window.location.hash;
    let index = panels.findIndex(panel => `#${panel.id}` === hash);
    if (index === -1 && (hash === '#internacional' || hash === '#comparativa-internacional')) {
      index = panels.findIndex(panel => panel.id === 'land-panel-international');
    }
    if (index !== -1) {
      activateTab(index);
      panels[index].scrollIntoView?.({block: 'start'});
    }
  };
  activateTab(0);
  activateLinkedPanel();
  window.addEventListener('hashchange', activateLinkedPanel);
  tablist.hidden = false;

  const bars = [...document.querySelectorAll('[data-intl-region]')];
  const detail = document.getElementById('intl-price-detail');
  if (!bars.length || !detail) return;
  let selected = Math.max(0, bars.findIndex(bar => bar.getAttribute('aria-pressed') === 'true'));
  const locale = () => ({es: 'es-UY', en: 'en-US', pt: 'pt-BR', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR'}[document.documentElement.lang] || 'es-UY');

  function describe(index) {
    const bar = bars[index];
    detail.textContent = ['.intl-region strong', '.intl-zone', '.intl-value', '.intl-rating', '.intl-tax', '.intl-delta']
      .map(selector => bar.querySelector(selector)?.textContent.trim().replace(/\s+/g, ' '))
      .filter(Boolean).join(' · ');
  }

  function select(index) {
    selected = index;
    bars.forEach((bar, position) => bar.setAttribute('aria-pressed', String(position === index)));
    describe(index);
  }

  function localize() {
    const integers = new Intl.NumberFormat(locale(), {maximumFractionDigits: 0});
    const decimals = new Intl.NumberFormat(locale(), {minimumFractionDigits: 1, maximumFractionDigits: 1});
    document.querySelectorAll('[data-intl-value]').forEach(node => {
      const value = Number(node.dataset.intlValue);
      if (Number.isFinite(value) && value > 0) node.textContent = `USD ${integers.format(value)}/ha`;
    });
    document.querySelectorAll('[data-intl-discount]').forEach(node => {
      const reference = Number(node.dataset.intlDiscount);
      if (!Number.isFinite(reference) || reference <= 0) return;
      const difference = (7500 / reference - 1) * 100;
      node.textContent = `${difference > 0 ? '+' : difference < 0 ? '−' : ''}${decimals.format(Math.abs(difference))}%`;
    });
    describe(selected);
  }

  bars.forEach((bar, index) => {
    bar.addEventListener('click', () => select(index));
    bar.addEventListener('focus', () => select(index));
    bar.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') describe(index);
    });
    bar.addEventListener('pointerleave', () => describe(selected));
    bar.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % bars.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + bars.length - 1) % bars.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = bars.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      bars[next].focus();
    });
  });
  document.addEventListener('languagechange', localize);
  localize();
})();
