(() => {
  'use strict';

  const TOTAL_HA = 115.5; // Net approximate usable hectares
  const TOTAL_SQM = TOTAL_HA * 10000;

  const lotSlider = document.getElementById('sim-lot-size');
  const commonSlider = document.getElementById('sim-common-area');
  const lotValOut = document.getElementById('sim-lot-size-val');
  const commonValOut = document.getElementById('sim-common-area-val');

  const countOut = document.getElementById('sim-result-count');
  const privAreaOut = document.getElementById('sim-result-priv-area');
  const privPctOut = document.getElementById('sim-result-priv-pct');
  const pubAreaOut = document.getElementById('sim-result-pub-area');
  const pubPctOut = document.getElementById('sim-result-pub-pct');
  const densityOut = document.getElementById('sim-result-density');
  const barPriv = document.getElementById('sim-bar-priv');
  const barPub = document.getElementById('sim-bar-pub');

  if (!lotSlider || !commonSlider || !countOut) return;

  function formatSqm(sqm, lang) {
    const numFmt = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : lang === 'ja' ? 'ja-JP' : lang === 'ko' ? 'ko-KR' : lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en-US' : 'es-UY');
    const ha = (sqm / 10000).toFixed(1).replace('.0', '');
    if (sqm >= 10000) {
      return `${numFmt.format(sqm)} m² (${ha} ha)`;
    }
    return `${numFmt.format(sqm)} m² (${(sqm / 10000).toFixed(2).replace('.', ',')} ha)`;
  }

  function update() {
    const lang = document.documentElement.lang || 'es';
    const lotSize = parseFloat(lotSlider.value) || 5000;
    const commonPct = parseFloat(commonSlider.value) || 35;
    const privPct = 100 - commonPct;

    lotValOut.textContent = formatSqm(lotSize, lang);
    commonValOut.textContent = `${commonPct}%`;

    const privSqm = TOTAL_SQM * (privPct / 100);
    const pubSqm = TOTAL_SQM * (commonPct / 100);

    const privHa = privSqm / 10000;
    const pubHa = pubSqm / 10000;

    const estimatedLots = Math.floor(privSqm / lotSize);
    const density = (estimatedLots / TOTAL_HA).toFixed(1).replace('.', ',');

    const numFmt = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : lang === 'ja' ? 'ja-JP' : lang === 'ko' ? 'ko-KR' : lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en-US' : 'es-UY');

    countOut.textContent = numFmt.format(estimatedLots);
    privAreaOut.textContent = `${privHa.toFixed(1).replace('.', ',')} ha`;
    privPctOut.textContent = `${privPct}% ${lang === 'en' ? 'of territory' : lang === 'pt' ? 'do território' : lang === 'zh' ? '土地面积' : lang === 'ja' ? '私有面積' : lang === 'ko' ? '사유 면적' : 'del territorio'}`;

    pubAreaOut.textContent = `${pubHa.toFixed(1).replace('.', ',')} ha`;
    pubPctOut.textContent = `${commonPct}% ${lang === 'en' ? 'shared reserve' : lang === 'pt' ? 'reserva comum' : lang === 'zh' ? '公共预留' : lang === 'ja' ? '共用緑地' : lang === 'ko' ? '공용 유보' : 'de reserva verde'}`;

    densityOut.textContent = `${density} ${lang === 'en' ? 'houses / ha' : lang === 'pt' ? 'casas / ha' : lang === 'zh' ? '住宅 / 公顷' : lang === 'ja' ? '戸 / ha' : lang === 'ko' ? '가구 / ha' : 'casas / ha'}`;

    if (barPriv && barPub) {
      barPriv.style.width = `${privPct}%`;
      barPub.style.width = `${commonPct}%`;
    }
  }

  lotSlider.addEventListener('input', update);
  commonSlider.addEventListener('input', update);

  document.querySelectorAll('.sim-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      if (preset === 'chacras') {
        lotSlider.value = 30000;
        commonSlider.value = 25;
      } else if (preset === 'barrio') {
        lotSlider.value = 5000;
        commonSlider.value = 35;
      } else if (preset === 'ecovillage') {
        lotSlider.value = 2500;
        commonSlider.value = 40;
      }
      update();
    });
  });

  document.addEventListener('languagechange', update);
  update();
})();
