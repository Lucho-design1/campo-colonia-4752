/* Historical snapshots, not live quotes. All observations retain the source's
 * period, geography and units. Official source URLs and page references are
 * included in each card; no prices are fetched or interpolated at runtime. */
(() => {
  'use strict';
  const sources = {
    livestock: 'https://www.planagropecuario.org.uy/uploads/monitoreos/40_Presentaci%C3%B3n_Resultados_de_Carpetas_Verdes._Ejercicio_2024-2025.pdf',
    inac: 'https://www.inac.uy/innovaportal/v/23280/37/innova.bs/precios-y-valores',
    worldbank: 'https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Pink-Sheet-October-2026.pdf',
    colonia: 'https://www.gub.uy/ministerio-ganaderia-agricultura-pesca/sites/ministerio-ganaderia-agricultura-pesca/files/2020-02/publicacion_inv2018-cf.pdf#page=17',
    colonia2021: 'https://www.gub.uy/ministerio-ganaderia-agricultura-pesca/sites/ministerio-ganaderia-agricultura-pesca/files/2021-10/PUBLICACION_INV_2021.pdf#page=11'
  };
  const history = [
    {id: 'livestock', years: ['2020/21', '2021/22', '2022/23', '2023/24', '2024/25'], decimals: 2,
      series: [{key: 'steer', values: [1.83, 2.48, 2.11, 1.79, 2.21]}, {key: 'calf', values: [2.28, 2.76, 2.63, 2.58, 2.90]}],
      links: [{url: sources.livestock, key: 'source_livestock'}, {url: sources.inac, key: 'source_inac'}]},
    {id: 'grains', years: ['2023', '2024', '2025'], decimals: 1,
      series: [{key: 'soy', values: [598, 462, 414]}, {key: 'wheat', values: [340.4, 268.7, 243.3]}],
      links: [{url: sources.worldbank, key: 'source_worldbank'}]},
    {id: 'colonia', years: ['2014', '2015', '2016', '2017', '2018'], decimals: 0,
      series: [{key: 'soy_yield', values: [2515, 2402, 2151, 2955, 1424]}],
      links: [{url: sources.colonia, key: 'source_colonia'}, {url: sources.colonia2021, key: 'source_colonia2021'}]},
    {id: 'gold', years: ['2023', '2024', '2025'], decimals: 0,
      series: [{key: 'gold_price', values: [1943, 2388, 3442]}],
      links: [{url: sources.worldbank + '#page=2', key: 'source_worldbank'}]}
  ];
  const copy = {
  "es": {
    "livestock_title": "Ganado vacuno · Uruguay",
    "livestock_unit": "USD/kg en pie · promedios por ejercicio julio–junio",
    "livestock_note": "Novillo gordo y ternero de 140 kg. Son precios por kilo vivo; no equivalen al precio por kg de carcasa de INAC. La renta ganadera depende también de productividad, clima y costos.",
    "grains_title": "Soja y trigo · mercado internacional",
    "grains_unit": "USD/tonelada · promedios anuales",
    "grains_note": "Soja FOB Golfo de EE. UU. y trigo estadounidense HRW. Referencias internacionales: el precio recibido en Uruguay descuenta logística y condiciones comerciales. El Banco Mundial informa sustituciones de series de oleaginosas desde 2025; comparar con cautela.",
    "colonia_title": "Rendimiento de soja · Colonia",
    "colonia_unit": "kg/ha sembrada · cosechas 2014–2018",
    "colonia_note": "Serie departamental histórica de DIEA, cuadro 10. No describe el rendimiento de estos padrones. Hito adicional, zafra 2020/21: soja de primera sin riego 2.153 kg/ha y de segunda sin riego 2.010 kg/ha (cuadro 5); categorías distintas de la serie del gráfico.",
    "gold_title": "Oro · referencia patrimonial",
    "gold_unit": "USD/onza troy · promedios anuales",
    "gold_note": "Promedio de precios spot diarios. Referencia para comparar activos y cobertura de valor: el oro también fluctúa y no genera renta productiva. Esta serie no acredita oro ni recursos minerales en el campo.",
    "steer": "Novillo gordo",
    "calf": "Ternero 140 kg",
    "soy": "Soja",
    "wheat": "Trigo HRW",
    "soy_yield": "Soja · Colonia",
    "gold_price": "Oro",
    "table": "Ver datos y períodos",
    "period": "Período",
    "source_livestock": "Plan Agropecuario · Carpetas Verdes 2024/25",
    "source_inac": "INAC · referencia en kg de carcasa",
    "source_worldbank": "Banco Mundial · Pink Sheet, octubre 2026",
    "source_colonia": "MGAP–DIEA · Invierno 2018, cuadro 10",
    "source_colonia2021": "MGAP–DIEA · Invierno 2021, cuadro 5",
    "latest": "Último dato de esta serie",
    "verified": "Datos históricos verificados al 01/11/2026. Cortes y períodos distintos por serie; no son cotizaciones en vivo. Las líneas unen observaciones publicadas, sin datos intermedios. Escalas independientes desde cero. Los precios y rendimientos no equivalen a rentabilidad neta."
  },
  "en": {
    "livestock_title": "Cattle · Uruguay",
    "livestock_unit": "USD/kg live weight · July–June financial-year averages",
    "livestock_note": "Finished steers and 140 kg calves. Live-weight prices differ from INAC carcass-weight prices. Livestock income also depends on productivity, weather and costs.",
    "grains_title": "Soybeans and wheat · international markets",
    "grains_unit": "USD/metric tonne · annual averages",
    "grains_note": "US Gulf FOB soybeans and US HRW wheat. International benchmarks: prices received in Uruguay reflect logistics and commercial terms. The World Bank reports oilseed series replacements from 2025; comparisons require care.",
    "colonia_title": "Soybean yield · Colonia",
    "colonia_unit": "kg/planted ha · 2014–2018 harvests",
    "colonia_note": "DIEA historical departmental series, table 10. These are not yields for these parcels. Separate 2020/21 observation: rainfed first-crop soybeans 2,153 kg/ha and second-crop soybeans 2,010 kg/ha (table 5); these categories differ from the chart series.",
    "gold_title": "Gold · wealth reference",
    "gold_unit": "USD/troy ounce · annual averages",
    "gold_note": "Average daily spot prices. A reference for asset comparison and store of value: gold prices also fluctuate and generate no productive rental income. This series provides no evidence of gold or mineral resources on the property.",
    "steer": "Finished steer",
    "calf": "140 kg calf",
    "soy": "Soybeans",
    "wheat": "HRW wheat",
    "soy_yield": "Soybeans · Colonia",
    "gold_price": "Gold",
    "table": "View data and periods",
    "period": "Period",
    "source_livestock": "Plan Agropecuario · Green Folders 2024/25",
    "source_inac": "INAC · carcass-weight reference",
    "source_worldbank": "World Bank · Pink Sheet, October 2026",
    "source_colonia": "MGAP–DIEA · Winter 2018, table 10",
    "source_colonia2021": "MGAP–DIEA · Winter 2021, table 5",
    "latest": "Latest observation in this series",
    "verified": "Historical data verified on 1 November 2026. Series have different cutoffs and periods; these are not live quotes. Lines connect published observations without intermediate data. Independent scales begin at zero. Prices and yields do not equal net returns."
  },
  "pt": {
    "livestock_title": "Gado bovino · Uruguai",
    "livestock_unit": "USD/kg vivo · médias por exercício julho–junho",
    "livestock_note": "Novilho gordo e bezerro de 140 kg. Os preços por quilo vivo diferem dos preços por kg de carcaça do INAC. A renda pecuária também depende de produtividade, clima e custos.",
    "grains_title": "Soja e trigo · mercado internacional",
    "grains_unit": "USD/tonelada · médias anuais",
    "grains_note": "Soja FOB Golfo dos EUA e trigo americano HRW. Referências internacionais: o preço recebido no Uruguai considera logística e condições comerciais. O Banco Mundial informa substituições de séries de oleaginosas desde 2025; comparar com cautela.",
    "colonia_title": "Rendimento da soja · Colonia",
    "colonia_unit": "kg/ha semeado · colheitas 2014–2018",
    "colonia_note": "Série departamental histórica da DIEA, quadro 10. Não descreve o rendimento destes imóveis. Dado separado da safra 2020/21: soja de primeira sem irrigação 2.153 kg/ha e de segunda sem irrigação 2.010 kg/ha (quadro 5); categorias diferentes da série do gráfico.",
    "gold_title": "Ouro · referência patrimonial",
    "gold_unit": "USD/onça troy · médias anuais",
    "gold_note": "Média dos preços spot diários. Referência para comparar ativos e reserva de valor: o ouro também oscila e não gera renda produtiva. Esta série não comprova ouro ou recursos minerais na propriedade.",
    "steer": "Novilho gordo",
    "calf": "Bezerro 140 kg",
    "soy": "Soja",
    "wheat": "Trigo HRW",
    "soy_yield": "Soja · Colonia",
    "gold_price": "Ouro",
    "table": "Ver dados e períodos",
    "period": "Período",
    "source_livestock": "Plan Agropecuario · Carpetas Verdes 2024/25",
    "source_inac": "INAC · referência em kg de carcaça",
    "source_worldbank": "Banco Mundial · Pink Sheet, outubro 2026",
    "source_colonia": "MGAP–DIEA · Inverno 2018, quadro 10",
    "source_colonia2021": "MGAP–DIEA · Inverno 2021, quadro 5",
    "latest": "Último dado desta série",
    "verified": "Dados históricos verificados em 01/11/2026. Séries com datas de corte e períodos diferentes; não são cotações em tempo real. As linhas unem observações publicadas, sem dados intermediários. Escalas independentes a partir de zero. Preços e rendimentos não equivalem à rentabilidade líquida."
  },
  "zh": {
    "livestock_title": "牛只 · 乌拉圭",
    "livestock_unit": "美元／公斤活重 · 7月至次年6月财年均价",
    "livestock_note": "育肥牛及140公斤犊牛。活重价格不同于 INAC 的胴体重价格。畜牧收入还取决于生产力、天气及成本。",
    "grains_title": "大豆与小麦 · 国际市场",
    "grains_unit": "美元／吨 · 年均价",
    "grains_note": "美国墨西哥湾大豆 FOB 价格及美国硬红冬小麦（HRW）价格。国际参考：乌拉圭实际收购价须考虑物流及商业条件。世界银行自2025年起更换部分油籽数据序列，比较时须谨慎。",
    "colonia_title": "大豆单产 · Colonia",
    "colonia_unit": "公斤／播种公顷 · 2014—2018年收成",
    "colonia_note": "DIEA 省级历史序列，表10，并非本宗地单产。另列2020/21季数据：无灌溉首季大豆2,153公斤／公顷，第二季大豆2,010公斤／公顷（表5）；类别与图表序列不同。",
    "gold_title": "黄金 · 财富参考",
    "gold_unit": "美元／金衡盎司 · 年均价",
    "gold_note": "每日现货价格的平均值，用于资产比较及保值参考。金价也会波动，且不产生生产性租赁收入。本序列不能证明本地块存在黄金或其他矿产资源。",
    "steer": "育肥牛",
    "calf": "140公斤犊牛",
    "soy": "大豆",
    "wheat": "硬红冬小麦 HRW",
    "soy_yield": "大豆 · Colonia",
    "gold_price": "黄金",
    "table": "查看数据及时期",
    "period": "时期",
    "source_livestock": "Plan Agropecuario · Carpetas Verdes 2024/25",
    "source_inac": "INAC · 胴体重参考",
    "source_worldbank": "世界银行 · Pink Sheet，2026年10月",
    "source_colonia": "MGAP–DIEA · 2018年冬季，表10",
    "source_colonia2021": "MGAP–DIEA · 2021年冬季，表5",
    "latest": "本序列最近观测值",
    "verified": "历史数据核查日期：2026年11月1日。各序列截点与时期不同，并非实时报价。连线连接已发布观测值，不补充中间数据。各图采用独立标尺，均从零开始。价格与单产不等于净回报。"
  },
  "ja": {
    "livestock_title": "肉牛 · ウルグアイ",
    "livestock_unit": "USD/生体重kg · 7月～翌6月の年度平均",
    "livestock_note": "肥育去勢牛と体重140 kgの子牛。生体重1 kg当たり価格であり、INACの枝肉重量価格とは異なります。畜産収益には、生産性、気候、費用も影響します。",
    "grains_title": "大豆・小麦 · 国際市場",
    "grains_unit": "USD/メートルトン · 年間平均",
    "grains_note": "米国メキシコ湾岸FOB大豆と米国HRW小麦の国際参考価格です。ウルグアイでの受取価格は物流や取引条件を反映します。世界銀行は2025年以降の油糧種子系列の変更を報告しており、比較には注意が必要です。",
    "colonia_title": "大豆収量 · コロニア",
    "colonia_unit": "kg/作付ha · 2014～2018年収穫",
    "colonia_note": "DIEAの県別過去系列、表10。本物件の収量を示すものではありません。別の観測値として、2020/21年度は非灌漑の第一作大豆2,153 kg/ha、第二作大豆2,010 kg/ha（表5）です。これらはグラフ系列と区分が異なります。",
    "gold_title": "金 · 資産価値の参考指標",
    "gold_unit": "USD/トロイオンス · 年間平均",
    "gold_note": "日次現物価格の平均。資産比較・価値保全の参考指標ですが、金価格も変動し、生産用地の賃料収入は生みません。本系列は本物件の金や鉱物資源の存在を証明しません。",
    "steer": "肥育去勢牛",
    "calf": "体重140 kgの子牛",
    "soy": "大豆",
    "wheat": "HRW小麦",
    "soy_yield": "大豆 · コロニア",
    "gold_price": "金",
    "table": "データと対象期間を見る",
    "period": "期間",
    "source_livestock": "Plan Agropecuario · Carpetas Verdes 2024/25",
    "source_inac": "INAC · 枝肉重量基準の参考値",
    "source_worldbank": "世界銀行 · Pink Sheet 2026年10月",
    "source_colonia": "MGAP–DIEA · 2018年冬、表10",
    "source_colonia2021": "MGAP–DIEA · 2021年冬、表5",
    "latest": "本系列の最新観測値",
    "verified": "過去データの確認日：2026年11月1日。系列により締切日と対象期間が異なり、現在の相場ではありません。線は公表観測値を結び、中間データはありません。尺度はそれぞれ独立してゼロから始まります。価格と収量は純収益を示しません。"
  },
  "ko": {
    "livestock_title": "소 · 우루과이",
    "livestock_unit": "USD/생체중 kg · 7월~다음 해 6월 회계연도 평균",
    "livestock_note": "비육우와 140kg 송아지의 생체중 기준 가격입니다. INAC의 도체중 kg당 가격과 다릅니다. 축산 수익은 생산성·기후·비용에도 영향을 받습니다.",
    "grains_title": "대두와 밀 · 국제시장",
    "grains_unit": "USD/톤 · 연평균",
    "grains_note": "미국 걸프 FOB 대두 및 미국산 HRW 밀 가격입니다. 국제 참고치이며, 우루과이 실수취 가격에는 물류와 거래 조건이 반영됩니다. 세계은행은 2025년부터 유지종자 시계열 대체를 보고하므로 비교 시 주의가 필요합니다.",
    "colonia_title": "대두 수확량 · 콜로니아",
    "colonia_unit": "파종면적 ha당 kg · 2014~2018년 수확",
    "colonia_note": "DIEA의 과거 주별 시계열(표 10)이며 해당 필지의 수확량이 아닙니다. 별도 2020/21년 관측값은 비관개 1기작 대두 2,153kg/ha, 비관개 2기작 대두 2,010kg/ha입니다(표 5). 차트 시계열과 분류가 다릅니다.",
    "gold_title": "금 · 자산 비교 지표",
    "gold_unit": "USD/트로이온스 · 연평균",
    "gold_note": "일일 현물가격의 평균입니다. 자산 비교 및 가치 보존 검토용 지표이며, 금 가격도 변동하고 생산용 임대수입을 발생시키지 않습니다. 이 시계열은 본 토지의 금이나 광물자원 존재를 입증하지 않습니다.",
    "steer": "비육우",
    "calf": "140kg 송아지",
    "soy": "대두",
    "wheat": "HRW 밀",
    "soy_yield": "대두 · 콜로니아",
    "gold_price": "금",
    "table": "데이터 및 기간 보기",
    "period": "기간",
    "source_livestock": "Plan Agropecuario · Carpetas Verdes 2024/25",
    "source_inac": "INAC · 도체중 기준 참고가격",
    "source_worldbank": "세계은행 · Pink Sheet, 2026년 10월",
    "source_colonia": "MGAP–DIEA · 2018년 겨울, 표 10",
    "source_colonia2021": "MGAP–DIEA · 2021년 겨울, 표 5",
    "latest": "이 시계열의 최신 관측값",
    "verified": "과거 자료 확인일: 2026년 11월 1일. 시계열마다 기준일과 기간이 다르며 실시간 시세가 아닙니다. 선은 공표된 관측값을 연결하며 중간 데이터는 없습니다. 각 차트의 척도는 0부터 독립적으로 시작합니다. 가격과 수확량은 순수익률을 의미하지 않습니다."
  }
};
  const host = document.getElementById('market-charts');
  if (!host) return;
  const svgNS = 'http://www.w3.org/2000/svg';
  let language = Object.hasOwn(copy, document.documentElement.lang) ? document.documentElement.lang : 'es';
  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const svgNode = (tag, attributes = {}, text) => {
    const element = document.createElementNS(svgNS, tag);
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, String(value)));
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const number = (value, decimals) => new Intl.NumberFormat({es: 'es-UY', en: 'en-US', pt: 'pt-BR', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR'}[language], {maximumFractionDigits: decimals, minimumFractionDigits: decimals}).format(value);
  function chart(dataset, labels) {
    const svg = svgNode('svg', {viewBox: '0 0 460 210', role: 'img', 'aria-labelledby': `market-${dataset.id}-title market-${dataset.id}-description`, class: 'market-history-chart'});
    svg.append(svgNode('title', {id: `market-${dataset.id}-title`}, labels[`${dataset.id}_title`]));
    svg.append(svgNode('desc', {id: `market-${dataset.id}-description`}, `${labels[`${dataset.id}_unit`]}. ${dataset.series.map(series => `${labels[series.key]}: ${dataset.years.map((year, i) => `${year}: ${number(series.values[i], dataset.decimals)}`).join('; ')}`).join('. ')}`));
    const max = Math.max(...dataset.series.flatMap(series => series.values));
    const ceiling = Math.ceil(max / (max > 100 ? 500 : 0.5)) * (max > 100 ? 500 : 0.5);
    const x = index => 53 + index / (dataset.years.length - 1) * 388;
    const y = value => 177 - value / ceiling * 144;
    [0, ceiling / 2, ceiling].forEach(tick => {
      svg.append(svgNode('line', {x1: 53, x2: 441, y1: y(tick), y2: y(tick), class: 'market-chart-grid'}));
      svg.append(svgNode('text', {x: 45, y: y(tick) + 4, 'text-anchor': 'end', class: 'market-chart-label'}, number(tick, tick < 10 ? 1 : 0)));
    });
    dataset.years.forEach((year, index) => svg.append(svgNode('text', {x: x(index), y: 201, 'text-anchor': 'middle', class: 'market-chart-label'}, year)));
    dataset.series.forEach((series, seriesIndex) => {
      svg.append(svgNode('polyline', {points: series.values.map((value, i) => `${x(i)},${y(value)}`).join(' '), fill: 'none', class: `market-line market-line-${seriesIndex}`}));
      series.values.forEach((value, index) => {
        const point = svgNode('circle', {cx: x(index), cy: y(value), r: 4, class: `market-point market-point-${seriesIndex}`});
        point.append(svgNode('title', {}, `${labels[series.key]} · ${dataset.years[index]} · ${number(value, dataset.decimals)}`));
        svg.append(point);
      });
    });
    return svg;
  }
  function render() {
    const labels = copy[language];
    const grid = node('div', 'market-history-grid');
    history.forEach((dataset, index) => {
      const card = node('article', `market-history-card market-history-${dataset.id}`);
      card.append(node('span', 'market-card-number', `0${index + 1} / 04`));
      card.append(node('h3', '', labels[`${dataset.id}_title`]));
      card.append(node('p', 'market-unit', labels[`${dataset.id}_unit`]));
      const latest = node('div', 'market-latest');
      latest.append(node('strong', '', number(dataset.series[0].values.at(-1), dataset.decimals)));
      const latestLabel = node('span', '', `${labels.latest} · ${dataset.years.at(-1)}`);
      latest.append(latestLabel);
      card.append(latest, chart(dataset, labels));
      const legend = node('div', 'market-history-legend');
      dataset.series.forEach((series, i) => legend.append(node('span', `market-series-${i}`, labels[series.key])));
      card.append(legend, node('p', 'market-context', labels[`${dataset.id}_note`]));
      const details = node('details', 'market-data-details');
      details.append(node('summary', '', labels.table));
      const table = node('table', 'market-data-table');
      const caption = node('caption', '', `${labels[`${dataset.id}_title`]} · ${labels[`${dataset.id}_unit`]}`);
      const head = node('thead');
      const headings = node('tr');
      [labels.period, ...dataset.series.map(series => labels[series.key])].forEach(title => {
        const th = node('th', '', title); th.scope = 'col'; headings.append(th);
      });
      head.append(headings);
      const body = node('tbody');
      dataset.years.forEach((year, i) => {
        const row = node('tr');
        const yearHeading = node('th', '', year); yearHeading.scope = 'row'; row.append(yearHeading);
        dataset.series.forEach(series => row.append(node('td', '', number(series.values[i], dataset.decimals))));
        body.append(row);
      });
      table.append(caption, head, body);
      details.append(table);
      card.append(details);
      const links = node('div', 'market-source-links');
      dataset.links.forEach(source => {
        const link = node('a', '', labels[source.key] + ' ↗');
        link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; links.append(link);
      });
      card.append(links);
      grid.append(card);
    });
    host.replaceChildren(grid, node('p', 'market-history-method', labels.verified));
  }
  render();
  document.addEventListener('languagechange', event => {
    language = Object.hasOwn(copy, event.detail?.lang) ? event.detail.lang : 'es';
    render();
  });
})();
