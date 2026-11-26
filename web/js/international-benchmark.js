/**
 * Interactive International Farmland Benchmark & Arbitrage Simulator
 * Vanilla JS, accessible, zero external dependencies.
 */
(() => {
  'use strict';

  const HECTARES = 115; // Official registered hectares base (115 ha + fractions, ~116 ha)
  const CURRENT_PRICE_HA = 7500;
  const CURRENT_TOTAL = HECTARES * CURRENT_PRICE_HA; // 862,500 USD

  const BENCHMARKS = {
    us: {
      priceHa: 29500,
      regionKey: 'us',
      rating: 'S&P AA+',
      tax: '0%'
    },
    au: {
      priceHa: 18500,
      regionKey: 'au',
      rating: 'S&P AAA',
      tax: '0%'
    },
    ar: {
      priceHa: 14000,
      regionKey: 'ar',
      rating: 'S&P B−',
      tax: '24%–33%'
    },
    colonia: {
      priceHa: 9707,
      regionKey: 'colonia',
      rating: 'S&P BBB+',
      tax: '0%'
    }
  };

  const getLocale = () => {
    const lang = document.documentElement.lang || 'es';
    const map = {
      es: 'es-UY',
      en: 'en-US',
      pt: 'pt-BR',
      zh: 'zh-CN',
      ja: 'ja-JP',
      ko: 'ko-KR'
    };
    return map[lang] || 'es-UY';
  };

  const formatUSD = (val) => {
    const locale = getLocale();
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val).replace('US$', 'USD ').replace('$', 'USD ');
  };

  const formatPercent = (val) => {
    const locale = getLocale();
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1
    }).format(val);
  };

  function initArbitrageSimulator() {
    const container = document.getElementById('intl-arbitrage-sim');
    if (!container) return;

    const buttons = container.querySelectorAll('.intl-sim-btn');
    const projectedValEl = container.querySelector('#sim-projected-val');
    const latentGainEl = container.querySelector('#sim-latent-gain');
    const gainPctEl = container.querySelector('#sim-gain-pct');
    const benchmarkPriceEl = container.querySelector('#sim-benchmark-price');

    if (!projectedValEl || !latentGainEl) return;

    function calculate(benchmarkKey) {
      const b = BENCHMARKS[benchmarkKey] || BENCHMARKS.us;
      const projectedTotal = HECTARES * b.priceHa;
      const latentGain = projectedTotal - CURRENT_TOTAL;
      const revalPercent = ((projectedTotal / CURRENT_TOTAL) - 1) * 100;

      projectedValEl.textContent = formatUSD(projectedTotal);
      latentGainEl.textContent = `+${formatUSD(latentGain)}`;
      if (gainPctEl) gainPctEl.textContent = `+${formatPercent(revalPercent)}%`;
      if (benchmarkPriceEl) benchmarkPriceEl.textContent = `${formatUSD(b.priceHa)}/ha`;

      buttons.forEach(btn => {
        const isActive = btn.dataset.benchmark === benchmarkKey;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        calculate(btn.dataset.benchmark);
      });
    });

    // Default to US
    calculate('us');

    // Recalculate on language change to update formatting
    document.addEventListener('languagechange', () => {
      const activeBtn = container.querySelector('.intl-sim-btn.active');
      const key = activeBtn ? activeBtn.dataset.benchmark : 'us';
      calculate(key);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initArbitrageSimulator);
  } else {
    initArbitrageSimulator();
  }
})();
