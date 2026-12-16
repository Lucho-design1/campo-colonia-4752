/* Deterministic language/FAQ/financial regression checks. No network requests. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const evidenceDir = process.env.COLONIA_VERIFICATION_DIR || path.join(os.tmpdir(), 'colonia-languages');
fs.mkdirSync(evidenceDir, {recursive: true});
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const start = performance.now();
const root = 'web/';
const langs = ['es', 'en', 'pt', 'zh', 'ja', 'ko'];
let assertions = 0;
const ok = (value, message) => { assert.ok(value, message); assertions++; };
const eq = (a, b, message) => { assert.deepEqual(a, b, message); assertions++; };
const near = (a, b, tolerance = 1e-7) => ok(Math.abs(a - b) < tolerance, `${a} ≈ ${b}`);
const read = path => fs.readFileSync(root + path, 'utf8');
const ctx = vm.createContext({document: {addEventListener() {}}});
vm.runInContext(read('js/assistant.js'), ctx);
const dictionaries = JSON.parse(read('js/site.js').split('const translations = ')[1].split(';\n\nfunction setLanguage')[0]);
const faqs = vm.runInContext('FAQS', ctx);
const labels = vm.runInContext('ASSISTANT_LINK_LABELS', ctx);
const destinations = vm.runInContext('ASSISTANT_LINKS', ctx);
eq(Object.keys(dictionaries), langs, 'six site dictionaries');
eq(Object.keys(faqs), langs, 'six FAQ catalogs');
eq(Object.keys(labels), langs, 'six safe link label catalogs');

// Capture the calculator/markets dictionaries without rendering or changing source files.
function copyFrom(path, marker) {
  const scope = vm.createContext({document: {querySelector() { return {}; }}});
  const source = read(path).replace(marker, 'globalThis.testCopy = copy; return;\n' + marker);
  vm.runInContext(source, scope);
  return scope.testCopy;
}
const calculatorCopy = copyFrom('js/calculator.js', 'const locale =');
const marketsCopy = copyFrom('js/markets.js', 'const host =');
for (const [name, catalog] of Object.entries({site: dictionaries, calculator: calculatorCopy, markets: marketsCopy, links: labels})) {
  eq(Object.keys(catalog), langs, name + ' language parity');
  for (const lang of langs) {
    eq(Object.keys(catalog[lang]).sort(), Object.keys(catalog.es).sort(), name + ' key parity ' + lang);
    for (const [key, value] of Object.entries(catalog[lang])) {
      ok(typeof value === 'string' && value.trim().length > 0, name + ' nonempty ' + lang + ':' + key);
      ok(!/undefined|\bTODO\b|\bTRANSLATE\b/.test(value), name + ' complete ' + lang + ':' + key);
    }
  }
}
const questions = {
  es: ['zona franca', 'Ley 15.921', 'Ley 19.566', 'nueva zona franca'],
  en: ['free zone', 'Law 15.921', 'Law 19.566', 'new private free zone'],
  pt: ['zona franca', 'Lei 15.921', 'Lei 19.566', 'nova zona franca'],
  zh: ['可以申请新的自由贸易区吗', '15.921号法律', '19.566号法律', '第１５．９２１号法律'],
  ja: ['新しいフリーゾーンを申請できますか', '法律15.921', '法律19.566', '法律１５．９２１'],
  ko: ['새 자유무역지대를 신청할 수 있나요', '법률 15.921', '법률 19.566', '법률 １５．９２１']
};
const regionQuestions = {
  es: ['Nueva Helvecia', 'Colonia Suiza', 'zona franca de Colonia'],
  en: ['Nueva Helvecia', 'Colonia Suiza', 'Colonia free zone'],
  pt: ['Nueva Helvecia', 'Colonia Suiza', 'zona franca de Colonia'],
  zh: ['Nueva Helvecia自由贸易区', '科洛尼亚自由贸易区'],
  ja: ['Nueva Helveciaのフリーゾーン', 'Coloniaのフリーゾーン'],
  ko: ['Nueva Helvecia 자유무역지대', 'Colonia 자유무역지대']
};
for (const lang of langs) {
  for (const question of questions[lang]) {
    const entry = ctx.getAssistantEntry(question, lang);
    eq(entry.link, 'freezones', lang + ' free-zone intent: ' + question);
    ok(entry.response.includes('15.921') && entry.response.includes('19.566'), lang + ' both laws');
    ok(entry.response.includes('116'), lang + ' site scale and conditional scope');
  }
  for (const question of regionQuestions[lang]) {
    const entry = ctx.getAssistantEntry(question, lang);
    ok(['freezones', 'technologyRegime'].includes(entry.link), lang + ' regional free-zone intent: ' + question);
  }
  for (const [key, query] of Object.entries(dictionaries[lang]).filter(([key]) => key.startsWith('chat_query_'))) {
    const entry = ctx.getAssistantEntry(query, lang);
    ok(entry.response && entry.response !== ctx.getAssistantReply('xyzzy987654321', lang), lang + ' localized quick query recognized: ' + key);
    if (key === 'chat_query_calculator') eq(entry.link, 'calculator', lang + ' calculator intent');
    if (key === 'chat_query_technology') ok(entry.link?.startsWith('technology'), lang + ' technology intent');
  }
  for (const [key, anchor] of Object.entries(destinations)) {
    ok(labels[lang][key], lang + ' local link label ' + key);
    const url = new URL(ctx.getAssistantLinkHref(key, lang), 'https://local.invalid');
    eq(url.searchParams.get('lang'), lang, lang + ' link retains language');
    eq(url.hash, anchor, lang + ' safe anchor');
    ok(['/inversores.html', '/tecnologia.html', '/fraccionamiento.html', '/eolico.html'].includes(url.pathname), lang + ' local destination');
  }
  eq(ctx.getAssistantLinkHref('javascript:alert(1)', lang), null, 'unknown link rejected');
  for (const entry of faqs[lang]) {
    ok(Array.isArray(entry.keywords) && entry.keywords.length > 0, lang + ' FAQ has keywords');
    ok(typeof entry.response === 'string' && entry.response.length > 15, lang + ' substantive FAQ');
    if (entry.link) ok(Object.hasOwn(destinations, entry.link), lang + ' known FAQ link');
  }
}
// Preserve Korean composition, Japanese voiced characters and full-width numbers.
eq(ctx.normalizeAssistantText('자유무역지대'), '자유무역지대', 'Hangul remains composed');
eq(ctx.normalizeAssistantText('データセンター'), 'データセンター', 'Japanese voicing preserved');
eq(ctx.normalizeAssistantText('１５．９２１'), '15.921', 'full-width numeric law identifier');
ok(ctx.getAssistantEntry('Can you tell us the price?', 'en').link !== 'international', 'English us is not US country intent');
ok(!ctx.getAssistantEntry('ganadería', 'es').link?.startsWith('technology'), 'Spanish substring IA does not capture cattle');
for (const [lang, query] of [['zh', '这块土地的价值多少钱'], ['ja', 'この土地の地価はいくらですか'], ['ko', '토지 가격은 얼마인가요']]) {
  ok(ctx.getAssistantReply(query, lang).includes('920,000'), lang + ' property price does not route to historical prices');
}
for (const [lang, query] of [['ja', '家畜の飼育はできますか'], ['ko', '소를 기를 수 있나요']]) {
  ok(ctx.getAssistantReply(query, lang).includes('91%'), lang + ' ordinary livestock suitability query');
}
for (const lang of ['zh', 'ja', 'ko']) {
  const query = {zh: '土地价格历史', ja: '地価の推移', ko: '토지 가격 추이'}[lang];
  ok(ctx.getAssistantEntry(query, lang).link !== 'international', lang + ' historical intent does not open international comparison');
  ok(!ctx.getAssistantEntry('email', lang).link?.startsWith('technology'), lang + ' Latin AI does not match inside email');
}

// Independent recurrence checks verify unchanged calculations after localization.
const {calculateProjection, internalRateOfReturn, doublingTime} = require(process.cwd() + '/' + root + 'js/calculator.js');
for (const years of [5, 10, 15, 20]) for (const rentPercent of [2.5, 3.2, 5]) for (const appreciationPercent of [3, 6, 8]) {
  const price = 920000, result = calculateProjection({price, years, rentPercent, appreciationPercent});
  near(result.annualRent, price * rentPercent / 100);
  near(result.landValue, price * (1 + appreciationPercent / 100) ** years);
  near(result.gain, result.landValue - price + result.annualRent * years);
  let discounted = -price, discount = 1;
  for (let year = 1; year <= years; year++) {
    discount /= 1 + result.irrPercent / 100;
    discounted += result.annualRent * discount;
    if (year === years) discounted += result.landValue * discount;
  }
  near(discounted, 0, 1e-5);
  near((1 + appreciationPercent / 100) ** result.doublingYears + rentPercent / 100 * result.doublingYears, 2);
}
eq(internalRateOfReturn([-100, 0]), null, 'no positive return');
eq(internalRateOfReturn([-100, NaN]), null, 'invalid cash flow');
eq(doublingTime(0, 0), null, 'no growth does not double');
const result = {status: 'passed', assertions, duration_ms: +(performance.now() - start).toFixed(3),
  translation_keys: Object.fromEntries(langs.map(lang => [lang, Object.keys(dictionaries[lang]).length])),
  source_sha256: Object.fromEntries(['js/site.js', 'js/assistant.js', 'js/calculator.js', 'js/markets.js', 'js/land-chart.js'].map(path => [path, crypto.createHash('sha256').update(read(path)).digest('hex')]))};
fs.writeFileSync(path.join(evidenceDir, 'languages-result.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result));
