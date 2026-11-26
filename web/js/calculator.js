/* Nominal, unlevered farmland scenarios. No network requests or dependencies. */
(function () {
  'use strict';

  const DEFAULTS = Object.freeze({price: 862500, rentPercent: 3.2, appreciationPercent: 6, years: 10});
  const LIMITS = Object.freeze({price: [1000, 100000000], rentPercent: [2.5, 5], appreciationPercent: [3, 8], years: [5, 10, 15, 20]});

  function validateScenario(input) {
    const values = ['price', 'rentPercent', 'appreciationPercent', 'years'].map(key => input[key]);
    if (!values.every(value => typeof value === 'number' && Number.isFinite(value))) throw new TypeError('Finite numeric inputs required');
    if (input.price <= 0 || input.price > LIMITS.price[1] || input.rentPercent < 0 || input.rentPercent > 100 ||
        input.appreciationPercent < 0 || input.appreciationPercent > 100 || !Number.isInteger(input.years) || input.years < 1 || input.years > 100) {
      throw new RangeError('Scenario outside supported limits');
    }
    return input;
  }

  // Exactly one sign change: initial purchase followed by positive annual receipts.
  function internalRateOfReturn(cashFlows) {
    if (!Array.isArray(cashFlows) || cashFlows.length < 2 || !cashFlows.every(Number.isFinite) ||
        cashFlows[0] >= 0 || cashFlows.slice(1).some(value => value < 0) || !cashFlows.slice(1).some(value => value > 0)) return null;
    const npv = rate => cashFlows.reduce((value, flow, year) => value + flow / Math.pow(1 + rate, year), 0);
    let lower = -0.999999;
    let upper = 1;
    while (npv(upper) > 0 && upper < 1048576) upper *= 2;
    if (npv(upper) > 0) return null;
    for (let iteration = 0; iteration < 160; iteration += 1) {
      const middle = (lower + upper) / 2;
      if (npv(middle) > 0) lower = middle;
      else upper = middle;
    }
    return (lower + upper) / 2;
  }

  function doublingTime(rentRate, appreciationRate) {
    if (!Number.isFinite(rentRate) || !Number.isFinite(appreciationRate) || rentRate < 0 || appreciationRate < 0) return null;
    if (rentRate === 0 && appreciationRate === 0) return null;
    const wealthMultiple = years => Math.pow(1 + appreciationRate, years) + rentRate * years;
    let upper = 1;
    while (wealthMultiple(upper) < 2 && upper < 1000000) upper *= 2;
    if (wealthMultiple(upper) < 2) return null;
    let lower = 0;
    for (let iteration = 0; iteration < 100; iteration += 1) {
      const middle = (lower + upper) / 2;
      if (wealthMultiple(middle) < 2) lower = middle;
      else upper = middle;
    }
    return (lower + upper) / 2;
  }

  function calculateProjection(input) {
    const {price, rentPercent, appreciationPercent, years} = validateScenario(input);
    const rentRate = rentPercent / 100;
    const appreciationRate = appreciationPercent / 100;
    const annualRent = price * rentRate;
    const rows = Array.from({length: years + 1}, (_, year) => {
      const landValue = price * Math.pow(1 + appreciationRate, year);
      const accumulatedRent = annualRent * year;
      return {year, annualRent: year === 0 ? 0 : annualRent, accumulatedRent, landValue, totalValue: landValue + accumulatedRent};
    });
    const last = rows[years];
    const gain = last.totalValue - price;
    const cashFlows = [-price, ...Array(years).fill(annualRent)];
    cashFlows[years] += last.landValue;
    return {
      price, years, annualRent, accumulatedRent: last.accumulatedRent, landValue: last.landValue,
      totalValue: last.totalValue, gain, roiPercent: gain / price * 100,
      irrPercent: internalRateOfReturn(cashFlows) * 100,
      paybackYears: rentRate > 0 ? 1 / rentRate : null,
      doublingYears: doublingTime(rentRate, appreciationRate), rows, cashFlows
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = {DEFAULTS, LIMITS, validateScenario, internalRateOfReturn, doublingTime, calculateProjection};
  if (typeof document === 'undefined') return;
  const root = document.querySelector('[data-calculator]');
  if (!root) return;

  const copy = {
  "es": {
    "eyebrow": "TU ESCENARIO, EN NÚMEROS",
    "title": "Calculadora de retorno de inversión",
    "intro": "Combiná renta anual y apreciación de la tierra. Ajustá los supuestos y compará cómo evoluciona tu capital.",
    "controls": "Supuestos del escenario",
    "price": "Precio de compra · USD",
    "priceNote": "Referencia comercial: USD 862.500 en total / USD 7.500 por ha orientativos.",
    "rent": "Renta anual estimada",
    "rentNote": "Arrendamiento agrícola o lechero, o resultado productivo estimado. Porcentaje fijo del precio de compra.",
    "appreciation": "Apreciación anual de la tierra",
    "appreciationNote": "Hipótesis de crecimiento compuesto en dólares; ajustable entre 3% y 8%.",
    "horizon": "Horizonte de inversión",
    "years5": "5 años",
    "years10": "10 años",
    "years15": "15 años",
    "years20": "20 años",
    "reset": "Restablecer escenario",
    "results": "Tu proyección",
    "annual": "Renta anual",
    "cash": "Rentas acumuladas",
    "land": "Valor final del campo",
    "gain": "Ganancia total",
    "gainNote": "Plusvalía + rentas; excluye el capital inicial.",
    "roi": "Retorno total sobre la compra",
    "irr": "TIR anual estimada",
    "irrNote": "Rentas al cierre de cada año y venta del campo al final del horizonte.",
    "payback": "Recuperación simple por rentas",
    "paybackNote": "Compra ÷ renta anual. No incluye venta, plusvalía ni reinversión.",
    "doubling": "Plazo estimado para duplicar",
    "doublingNote": "Cuando el valor del campo + rentas acumuladas alcanza 2 veces la compra. Requiere vender para realizar la plusvalía.",
    "outside": "Fuera del horizonte elegido.",
    "inside": "Dentro del horizonte elegido.",
    "yearUnit": "años",
    "chartTitle": "Dos motores, una proyección",
    "chartLand": "Valor del campo",
    "chartTotal": "Campo + rentas acumuladas",
    "chartDescription": "Proyección nominal del valor de la tierra y del valor total, incluidas rentas no reinvertidas, por año.",
    "tableSummary": "Ver detalle anual y flujos",
    "tableCaption": "Flujos anuales hipotéticos en USD. El campo solo se vende al final del horizonte.",
    "year": "Año",
    "annualFlow": "Renta cobrada",
    "cumulative": "Renta acumulada",
    "landColumn": "Valor del campo",
    "totalColumn": "Campo + rentas",
    "assumptions": "Cómo leer este escenario",
    "assumptionsText": "Valores nominales en USD, sin financiación. La renta se calcula sobre el precio inicial, se cobra al final de cada año y no se reinvierte. La tierra se aprecia a una tasa constante. La TIR supone venta al valor proyectado en el último año. El plazo para duplicar usa esa misma hipótesis más allá del horizonte y expresa una aproximación con renta prorrateada.",
    "costs": "No se deducen gastos de compra o venta, impuestos, mantenimiento, vacancia ni costos de explotación. Si se elige producción directa, ingresá la renta después de costos operativos. Los resultados son escenarios, no tasaciones ni retornos garantizados.",
    "priceError": "Ingresá un precio entre USD 1.000 y USD 100.000.000 para actualizar la proyección.",
    "unavailable": "No se alcanza",
    "summary": "Proyección actualizada",
    "noScript": "Activá JavaScript para ajustar los supuestos y calcular el retorno."
  },
  "en": {
    "eyebrow": "YOUR SCENARIO, IN NUMBERS",
    "title": "Investment return calculator",
    "intro": "Combine annual income and land appreciation. Adjust the assumptions to explore how your capital could evolve.",
    "controls": "Scenario assumptions",
    "price": "Purchase price · USD",
    "priceNote": "Commercial reference: USD 862,500 total / indicative USD 7,500 per ha.",
    "rent": "Estimated annual income",
    "rentNote": "Agricultural or dairy lease, or estimated operating result. Fixed percentage of the purchase price.",
    "appreciation": "Annual land appreciation",
    "appreciationNote": "Assumed compound growth in US dollars; adjustable from 3% to 8%.",
    "horizon": "Investment horizon",
    "years5": "5 years",
    "years10": "10 years",
    "years15": "15 years",
    "years20": "20 years",
    "reset": "Reset scenario",
    "results": "Your projection",
    "annual": "Annual income",
    "cash": "Accumulated income",
    "land": "Final land value",
    "gain": "Total gain",
    "gainNote": "Appreciation + income; excludes initial capital.",
    "roi": "Total return on purchase price",
    "irr": "Estimated annual IRR",
    "irrNote": "Income at each year end and sale of the land at the end of the horizon.",
    "payback": "Simple payback from income",
    "paybackNote": "Purchase price ÷ annual income. Excludes sale, appreciation and reinvestment.",
    "doubling": "Estimated time to double",
    "doublingNote": "When land value + accumulated income reaches twice the purchase price. Selling is required to realize appreciation.",
    "outside": "Beyond the selected horizon.",
    "inside": "Within the selected horizon.",
    "yearUnit": "years",
    "chartTitle": "Two drivers, one projection",
    "chartLand": "Land value",
    "chartTotal": "Land + accumulated income",
    "chartDescription": "Nominal projection of land value and total value, including non-reinvested income, by year.",
    "tableSummary": "View annual detail and cash flows",
    "tableCaption": "Hypothetical annual cash flows in USD. The land is sold only at the end of the horizon.",
    "year": "Year",
    "annualFlow": "Income received",
    "cumulative": "Accumulated income",
    "landColumn": "Land value",
    "totalColumn": "Land + income",
    "assumptions": "How to read this scenario",
    "assumptionsText": "Nominal USD values without financing. Income is calculated on the initial purchase price, received at each year end and not reinvested. Land appreciates at a constant rate. IRR assumes a sale at projected value in the final year. Time to double extends these assumptions beyond the horizon and is an approximation with pro-rated income.",
    "costs": "Purchase and sale expenses, taxes, maintenance, vacancy and operating costs are not deducted. For direct production, enter income after operating costs. These results are scenarios, not valuations or guaranteed returns.",
    "priceError": "Enter a price from USD 1,000 to USD 100,000,000 to update the projection.",
    "unavailable": "Not reached",
    "summary": "Projection updated",
    "noScript": "Enable JavaScript to adjust assumptions and calculate returns."
  },
  "pt": {
    "eyebrow": "SEU CENÁRIO, EM NÚMEROS",
    "title": "Calculadora de retorno do investimento",
    "intro": "Combine renda anual e valorização da terra. Ajuste as premissas e explore como seu capital pode evoluir.",
    "controls": "Premissas do cenário",
    "price": "Preço de compra · USD",
    "priceNote": "Referência comercial: USD 862.500 no total / USD 7.500 por ha indicativos.",
    "rent": "Renda anual estimada",
    "rentNote": "Arrendamento agrícola ou leiteiro, ou resultado produtivo estimado. Percentual fixo sobre o preço de compra.",
    "appreciation": "Valorização anual da terra",
    "appreciationNote": "Hipótese de crescimento composto em dólares; ajustável de 3% a 8%.",
    "horizon": "Horizonte do investimento",
    "years5": "5 anos",
    "years10": "10 anos",
    "years15": "15 anos",
    "years20": "20 anos",
    "reset": "Restaurar cenário",
    "results": "Sua projeção",
    "annual": "Renda anual",
    "cash": "Renda acumulada",
    "land": "Valor final do campo",
    "gain": "Ganho total",
    "gainNote": "Valorização + renda; exclui o capital inicial.",
    "roi": "Retorno total sobre a compra",
    "irr": "TIR anual estimada",
    "irrNote": "Renda ao fim de cada ano e venda do campo ao fim do horizonte.",
    "payback": "Recuperação simples pela renda",
    "paybackNote": "Compra ÷ renda anual. Não inclui venda, valorização nem reinvestimento.",
    "doubling": "Prazo estimado para duplicar",
    "doublingNote": "Quando o valor do campo + renda acumulada alcança 2 vezes a compra. É preciso vender para realizar a valorização.",
    "outside": "Fora do horizonte escolhido.",
    "inside": "Dentro do horizonte escolhido.",
    "yearUnit": "anos",
    "chartTitle": "Dois motores, uma projeção",
    "chartLand": "Valor do campo",
    "chartTotal": "Campo + renda acumulada",
    "chartDescription": "Projeção nominal do valor da terra e do valor total, incluindo renda não reinvestida, por ano.",
    "tableSummary": "Ver detalhes anuais e fluxos",
    "tableCaption": "Fluxos anuais hipotéticos em USD. O campo é vendido somente ao fim do horizonte.",
    "year": "Ano",
    "annualFlow": "Renda recebida",
    "cumulative": "Renda acumulada",
    "landColumn": "Valor do campo",
    "totalColumn": "Campo + renda",
    "assumptions": "Como ler este cenário",
    "assumptionsText": "Valores nominais em USD, sem financiamento. A renda é calculada sobre o preço inicial, recebida ao fim de cada ano e não reinvestida. A terra se valoriza a uma taxa constante. A TIR supõe venda pelo valor projetado no último ano. O prazo para duplicar estende essas premissas além do horizonte e é uma aproximação com renda proporcional.",
    "costs": "Não são deduzidos custos de compra ou venda, impostos, manutenção, vacância nem custos de exploração. Para produção direta, informe a renda após os custos operacionais. Os resultados são cenários, não avaliações nem retornos garantidos.",
    "priceError": "Informe um preço entre USD 1.000 e USD 100.000.000 para atualizar a projeção.",
    "unavailable": "Não alcançado",
    "summary": "Projeção atualizada",
    "noScript": "Ative o JavaScript para ajustar as premissas e calcular o retorno."
  },
  "zh": {
    "eyebrow": "您的投资情景，量化呈现",
    "title": "投资回报计算器",
    "intro": "结合年度收入与土地增值，调整假设，探索资本可能的变化。",
    "controls": "情景假设",
    "price": "购买价格 · 美元",
    "priceNote": "商业参考：总价862,500美元／每公顷参考价7,500美元。",
    "rent": "预计年度收入率",
    "rentNote": "农业或奶业租赁收入，或预计经营收益。按购买价格的固定比例计算。",
    "appreciation": "土地年度增值率",
    "appreciationNote": "美元计价复合增长假设；可在3%至8%之间调整。",
    "horizon": "投资期限",
    "years5": "5年",
    "years10": "10年",
    "years15": "15年",
    "years20": "20年",
    "reset": "重置情景",
    "results": "您的模拟结果",
    "annual": "年度收入",
    "cash": "累计收入",
    "land": "期末土地价值",
    "gain": "总收益",
    "gainNote": "增值加收入；不含初始本金。",
    "roi": "相对于购买价格的总回报率",
    "irr": "预计年化内部收益率（IRR）",
    "irrNote": "假设各年末收取收入，并于期限结束时出售土地。",
    "payback": "仅靠收入的简单回收期",
    "paybackNote": "购买价格÷年度收入。不包括出售、增值或再投资。",
    "doubling": "预计资产翻倍时间",
    "doublingNote": "土地价值加累计收入达到购买价格的两倍。增值须出售后才能实现。",
    "outside": "超出所选期限。",
    "inside": "处于所选期限内。",
    "yearUnit": "年",
    "chartTitle": "两类驱动，一项模拟",
    "chartLand": "土地价值",
    "chartTotal": "土地价值＋累计收入",
    "chartDescription": "按年显示土地名义价值及包含未再投资收入的总价值模拟。",
    "tableSummary": "查看年度明细及现金流",
    "tableCaption": "假设年度现金流，以美元表示。土地仅在期限结束时出售。",
    "year": "年份",
    "annualFlow": "已收收入",
    "cumulative": "累计收入",
    "landColumn": "土地价值",
    "totalColumn": "土地＋收入",
    "assumptions": "如何理解本情景",
    "assumptionsText": "采用美元名义金额，不含融资。收入按初始购买价格计算，各年末收取且不再投资。土地按固定比率增值。内部收益率假设最后一年按预计价值出售。翻倍时间将同一假设延伸至所选期限之外，按比例计入收入，为近似值。",
    "costs": "未扣除买卖费用、税款、维护、空置及经营成本。如选择直接生产，请输入扣除经营成本后的收益。结果是情景模拟，并非估值或保证回报。",
    "priceError": "请输入1,000至100,000,000美元的价格，以更新模拟。",
    "unavailable": "无法达到",
    "summary": "模拟已更新",
    "noScript": "请启用 JavaScript 以调整假设并计算回报。"
  },
  "ja": {
    "eyebrow": "投資シナリオを数字で確認",
    "title": "投資収益計算ツール",
    "intro": "年間収入と地価上昇を組み合わせ、前提条件を調整して資本価値の推移を検討できます。",
    "controls": "シナリオの前提条件",
    "price": "購入価格 · USD",
    "priceNote": "売出参考価格：総額USD 862,500 / 1 ha当たり参考価格USD 7,500。",
    "rent": "年間収入率の想定",
    "rentNote": "農業・酪農向け賃料、または想定事業収益。購入価格に対する一定の割合として計算します。",
    "appreciation": "年間地価上昇率",
    "appreciationNote": "米ドル建て複利成長の仮定。3～8%の範囲で調整できます。",
    "horizon": "投資期間",
    "years5": "5年",
    "years10": "10年",
    "years15": "15年",
    "years20": "20年",
    "reset": "前提条件を初期値に戻す",
    "results": "試算結果",
    "annual": "年間収入",
    "cash": "累積収入",
    "land": "期末土地価値",
    "gain": "総利益",
    "gainNote": "値上がり益と収入の合計。初期投資額を含みません。",
    "roi": "購入価格に対する総収益率",
    "irr": "推定年間内部収益率（IRR）",
    "irrNote": "各年末の収入と、投資期間末の土地売却を想定します。",
    "payback": "収入のみによる単純回収期間",
    "paybackNote": "購入価格 ÷ 年間収入。売却、値上がり益、再投資は含みません。",
    "doubling": "総価値が2倍になるまでの推定期間",
    "doublingNote": "土地価値と累積収入の合計が購入価格の2倍になる時点。値上がり益の実現には売却が必要です。",
    "outside": "選択した投資期間を超えます。",
    "inside": "選択した投資期間内です。",
    "yearUnit": "年",
    "chartTitle": "二つの収益源を一つの試算に",
    "chartLand": "土地価値",
    "chartTotal": "土地価値と累積収入",
    "chartDescription": "再投資しない収入を含む、土地価値と総価値の年別名目試算。",
    "tableSummary": "年別の内訳とキャッシュフローを見る",
    "tableCaption": "USD建ての仮定に基づく年間キャッシュフロー。土地売却は投資期間末のみとします。",
    "year": "年",
    "annualFlow": "受取収入",
    "cumulative": "累積収入",
    "landColumn": "土地価値",
    "totalColumn": "土地価値と収入",
    "assumptions": "試算の前提と読み方",
    "assumptionsText": "借入を使用しない名目USD建ての試算です。収入は初期購入価格を基準に計算し、各年末に受け取り、再投資しません。土地は一定率で値上がりすると仮定します。IRRは最終年に予想土地価値で売却する前提です。2倍になるまでの期間は、同じ仮定を投資期間後まで延長し、収入を期間按分した近似値です。",
    "costs": "売買費用、税金、維持費、空室・未稼働期間、事業費用は控除していません。直接経営の場合は、運営費控除後の収入を入力してください。結果はシナリオであり、鑑定価格や保証収益ではありません。",
    "priceError": "購入価格をUSD 1,000～100,000,000で入力して試算を更新してください。",
    "unavailable": "到達しません",
    "summary": "試算を更新しました",
    "noScript": "前提条件を調整して収益を計算するにはJavaScriptを有効にしてください。"
  },
  "ko": {
    "eyebrow": "투자 시나리오를 숫자로",
    "title": "투자수익률 계산기",
    "intro": "연간 수입과 토지가치 상승을 함께 고려하세요. 가정을 조정해 자산의 변화를 살펴볼 수 있습니다.",
    "controls": "시나리오 가정",
    "price": "매입가격 · USD",
    "priceNote": "거래 참고가격: 총 USD 862,500 / 참고 단위가격 USD 7,500/ha.",
    "rent": "예상 연간 수익률",
    "rentNote": "농업·낙농 임대차 수입 또는 예상 생산이익. 매입가격에 대한 일정 비율로 계산합니다.",
    "appreciation": "연간 토지가치 상승률",
    "appreciationNote": "미 달러 기준 복리 상승 가정이며 3~8% 범위에서 조정할 수 있습니다.",
    "horizon": "투자기간",
    "years5": "5년",
    "years10": "10년",
    "years15": "15년",
    "years20": "20년",
    "reset": "시나리오 초기화",
    "results": "예상 결과",
    "annual": "연간 수입",
    "cash": "누적 수입",
    "land": "최종 토지가치",
    "gain": "총이익",
    "gainNote": "가치 상승분 + 수입. 최초 투자원금은 제외합니다.",
    "roi": "매입가격 대비 총수익률",
    "irr": "예상 연간 내부수익률(IRR)",
    "irrNote": "매년 말 수입을 받고 투자기간 마지막에 토지를 매각한다고 가정합니다.",
    "payback": "수입 기준 단순 회수기간",
    "paybackNote": "매입가격 ÷ 연간 수입. 매각·가치 상승·재투자는 제외합니다.",
    "doubling": "자산 두 배 도달 예상기간",
    "doublingNote": "토지가치와 누적 수입의 합계가 매입가격의 두 배가 되는 시점. 가치 상승분을 실현하려면 매각이 필요합니다.",
    "outside": "선택한 투자기간을 초과합니다.",
    "inside": "선택한 투자기간 이내입니다.",
    "yearUnit": "년",
    "chartTitle": "두 가지 동인, 하나의 전망",
    "chartLand": "토지가치",
    "chartTotal": "토지 + 누적 수입",
    "chartDescription": "재투자하지 않은 수입을 포함한 토지가치 및 총자산의 연도별 명목 전망.",
    "tableCaption": "가상 연간 현금흐름(USD). 토지는 투자기간 마지막에만 매각합니다.",
    "year": "연도",
    "annualFlow": "수취 수입",
    "cumulative": "누적 수입",
    "landColumn": "토지가치",
    "totalColumn": "토지 + 수입",
    "assumptions": "시나리오 해석 방법",
    "assumptionsText": "차입금 없는 명목 USD 기준입니다. 수입은 최초 매입가격을 기준으로 산정하고 매년 말 수취하며 재투자하지 않습니다. 토지가치는 일정 비율로 상승합니다. IRR은 마지막 해의 예상가치로 매각한다고 가정합니다. 두 배 도달기간은 같은 가정을 투자기간 이후까지 연장하며, 수입을 기간에 비례해 계산한 근삿값입니다.",
    "costs": "매입·매각 비용, 세금, 유지비, 공실 및 운영비는 차감하지 않습니다. 직접 생산을 선택하면 운영비 차감 후 수입을 입력하세요. 결과는 시나리오이며 감정가나 보장 수익이 아닙니다.",
    "priceError": "예상 결과를 갱신하려면 USD 1,000~100,000,000 사이의 가격을 입력하세요.",
    "unavailable": "도달하지 않음",
    "summary": "예상 결과가 갱신되었습니다",
    "noScript": "가정을 조정하고 수익률을 계산하려면 JavaScript를 활성화하세요.",
    "tableSummary": "연도별 내역 및 현금흐름 보기"
  }
};
  const locale = {es: 'es-UY', en: 'en-US', pt: 'pt-BR', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR'};
  let lang = Object.hasOwn(copy, document.documentElement.lang) ? document.documentElement.lang : 'es';
  let scenario = {...DEFAULTS};
  const inputs = Object.fromEntries(Object.keys(DEFAULTS).map(key => [key, root.querySelector(`[data-calc-input="${key}"]`)]));
  const outputs = Object.fromEntries([...root.querySelectorAll('[data-calc-result]')].map(node => [node.dataset.calcResult, node]));
  const money = value => `USD ${new Intl.NumberFormat(locale[lang], {maximumFractionDigits: 0}).format(value)}`;
  const number = value => new Intl.NumberFormat(locale[lang], {minimumFractionDigits: 1, maximumFractionDigits: 1}).format(value);
  const ns = 'http://www.w3.org/2000/svg';
  function svgElement(tag, attributes = {}, text) {
    const node = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, String(value)));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function drawChart(result) {
    const mount = root.querySelector('[data-calc-chart]');
    const width = 760, height = 310, left = 75, right = 22, top = 28, bottom = 270;
    const maximum = result.totalValue * 1.08;
    const x = year => left + year / result.years * (width - left - right);
    const y = value => bottom - value / maximum * (bottom - top);
    const svg = svgElement('svg', {viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-labelledby': 'calc-chart-title calc-chart-desc'});
    svg.append(svgElement('title', {id: 'calc-chart-title'}, copy[lang].chartTitle));
    svg.append(svgElement('desc', {id: 'calc-chart-desc'}, `${copy[lang].chartDescription} ${result.years}: ${copy[lang].chartLand} ${money(result.landValue)}; ${copy[lang].chartTotal} ${money(result.totalValue)}.`));
    for (let index = 0; index <= 4; index += 1) {
      const value = maximum * index / 4;
      svg.append(svgElement('line', {x1: left, x2: width - right, y1: y(value), y2: y(value), class: 'calc-grid'}));
      svg.append(svgElement('text', {x: left - 10, y: y(value) + 4, 'text-anchor': 'end', class: 'calc-axis'}, new Intl.NumberFormat(locale[lang], {notation: 'compact', maximumFractionDigits: 1}).format(value)));
    }
    svg.append(svgElement('text', {x: left, y: 16, class: 'calc-axis'}, 'USD'));
    const step = result.years <= 10 ? 1 : 2;
    result.rows.filter(row => row.year % step === 0).forEach(row => {
      svg.append(svgElement('text', {x: x(row.year), y: bottom + 23, 'text-anchor': 'middle', class: 'calc-axis'}, row.year));
    });
    const points = name => result.rows.map(row => `${x(row.year)},${y(row[name])}`).join(' ');
    const area = `M ${x(0)} ${y(result.price)} ` + result.rows.map(row => `L ${x(row.year)} ${y(row.totalValue)}`).join(' ') + ' ' + [...result.rows].reverse().map(row => `L ${x(row.year)} ${y(row.landValue)}`).join(' ') + ' Z';
    svg.append(svgElement('path', {d: area, class: 'calc-rent-area'}));
    svg.append(svgElement('polyline', {points: points('landValue'), class: 'calc-land-line'}));
    svg.append(svgElement('polyline', {points: points('totalValue'), class: 'calc-total-line'}));
    mount.replaceChildren(svg);
  }

  function render() {
    const dict = copy[lang];
    root.querySelectorAll('[data-calculator-label]').forEach(node => { node.textContent = dict[node.dataset.calculatorLabel]; });
    const result = calculateProjection(scenario);
    for (const key of ['annualRent', 'accumulatedRent', 'landValue', 'gain', 'totalValue']) if (outputs[key]) outputs[key].textContent = money(result[key]);
    for (const key of ['roiPercent', 'irrPercent']) outputs[key].textContent = `${number(result[key])}%`;
    for (const key of ['paybackYears', 'doublingYears']) {
      outputs[key].textContent = result[key] === null ? dict.unavailable : `${number(result[key])} ${dict.yearUnit}`;
      root.querySelector(`[data-calc-horizon-note="${key}"]`).textContent = result[key] !== null && result[key] <= scenario.years ? dict.inside : dict.outside;
    }
    for (const key of ['rentPercent', 'appreciationPercent']) {
      root.querySelector(`[data-calc-rate="${key}"]`).textContent = `${number(scenario[key])}%`;
      inputs[key].setAttribute('aria-valuetext', `${number(scenario[key])}%`);
    }
    const body = root.querySelector('[data-calc-rows]');
    const rows = result.rows.map(row => {
      const tr = document.createElement('tr');
      [row.year, row.annualRent, row.accumulatedRent, row.landValue, row.totalValue].forEach((value, index) => {
        const cell = document.createElement(index === 0 ? 'th' : 'td');
        if (index === 0) cell.setAttribute('scope', 'row');
        cell.textContent = index === 0 ? String(value) : money(value);
        tr.append(cell);
      });
      return tr;
    });
    body.replaceChildren(...rows);
    drawChart(result);
    root.querySelector('[data-calc-status]').textContent = `${dict.summary}: ${scenario.years} ${dict.yearUnit}. ${dict.gain}: ${money(result.gain)}. ${dict.roi}: ${number(result.roiPercent)}%.`;
  }

  function readInput(key) {
    const node = inputs[key];
    const value = node.value.trim() === '' ? NaN : Number(node.value);
    const range = LIMITS[key];
    const valid = Number.isFinite(value) && (key === 'years' ? range.includes(value) : value >= range[0] && value <= range[1]);
    node.setAttribute('aria-invalid', String(!valid));
    if (key === 'price') root.querySelector('[data-calc-error]').hidden = valid;
    if (!valid) return;
    scenario[key] = value;
    render();
  }

  Object.entries(inputs).forEach(([key, node]) => node.addEventListener(key === 'years' ? 'change' : 'input', () => readInput(key)));
  root.querySelector('[data-calc-reset]').addEventListener('click', () => {
    scenario = {...DEFAULTS};
    Object.entries(inputs).forEach(([key, node]) => { node.value = scenario[key]; node.setAttribute('aria-invalid', 'false'); });
    root.querySelector('[data-calc-error]').hidden = true;
    render();
  });
  document.addEventListener('languagechange', event => {
    lang = Object.hasOwn(copy, event.detail?.lang) ? event.detail.lang : 'es';
    render();
  });
  render();
})();
