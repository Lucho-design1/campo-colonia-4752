/* Independent subdivision arithmetic, DOM interaction and multilingual intent checks.
 * All requests in the shared fixture are intercepted. No browser or network needed.
 */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const evidenceDir = process.env.COLONIA_VERIFICATION_DIR || path.join(os.tmpdir(), 'colonia-languages');
const started = performance.now();
const root = 'web/';
const langs = ['es', 'en', 'pt', 'zh', 'ja', 'ko'];
const locales = {es:'es-UY',en:'en-US',pt:'pt-BR',zh:'zh-CN',ja:'ja-JP',ko:'ko-KR'};
let assertions = 0;
const ok = (value, message) => { assert.ok(value, message); assertions++; };
const eq = (actual, expected, message) => { assert.deepEqual(actual, expected, message); assertions++; };
const close = (actual, expected, message, tolerance = 1e-8) => ok(Math.abs(actual - expected) <= tolerance, `${message}: ${actual} ≈ ${expected}`);
const read = path => fs.readFileSync(root + path, 'utf8');
const modulePath = process.cwd() + '/' + root + 'js/subdivision.js';
const {calculateSubdivision, TOTAL_HECTARES, DEFAULTS, LIMITS} = require(modulePath);
eq(TOTAL_HECTARES, 116, 'rounded 116-ha conceptual baseline');
eq(DEFAULTS, {lotSizeM2:5000,reservePercent:40}, 'default conceptual eco scenario');
eq(LIMITS, {lotSizeM2:[2500,50000],reservePercent:[20,50]}, 'requested interactive domains');

// The oracle uses integer square metres for the slider domain, separately from
// the implementation. Full sweep catches floor/round and area accounting errors.
for (let lotSizeM2 = 2500; lotSizeM2 <= 50000; lotSizeM2 += 500) {
  let previousCount = Infinity;
  for (let reservePercent = 20; reservePercent <= 50; reservePercent++) {
    const result = calculateSubdivision({lotSizeM2,reservePercent});
    const reservedM2 = 1160000 * reservePercent / 100;
    const netM2 = 1160000 - reservedM2;
    const count = Math.floor(netM2 / lotSizeM2);
    eq(result.lotCount, count, `integer lot count ${lotSizeM2}/${reservePercent}`);
    close(result.reservedHa, reservedM2/10000, 'reserved ha');
    close(result.availableHa, netM2/10000, 'net available ha');
    close(result.allocatedHa, count*lotSizeM2/10000, 'whole-lot allocation');
    close(result.remainderHa, (netM2-count*lotSizeM2)/10000, 'fractional residual retained');
    close(result.totalHa, result.reservedHa+result.allocatedHa+result.remainderHa, 'area conservation');
    close(result.densityPerHa, count/116, 'gross density uses entire property');
    ok(result.remainderHa >= -1e-9 && result.remainderHa < lotSizeM2/10000+1e-9, 'remainder less than one lot');
    ok(result.lotCount <= previousCount, 'higher reserve cannot create more lots');
    previousCount = result.lotCount;
  }
}
for (const reservePercent of [20,33.25,40,49.999,50]) {
  let previousCount = Infinity;
  for (const lotSizeM2 of [2500,2500.5,4999.99,5000,10000,30000,49999.9,50000]) {
    const result = calculateSubdivision({lotSizeM2,reservePercent});
    ok(result.lotCount <= previousCount, 'larger lots cannot increase density');
    close(result.reservedHa+result.allocatedHa+result.remainderHa,116,'decimal area conservation');
    previousCount = result.lotCount;
  }
}
for (const [input,count] of [
  [{lotSizeM2:2500,reservePercent:20},371],
  [{lotSizeM2:2500,reservePercent:50},232],
  [{lotSizeM2:50000,reservePercent:20},18],
  [{lotSizeM2:50000,reservePercent:50},11],
  [{lotSizeM2:5000,reservePercent:40},139],
  [{lotSizeM2:4000,reservePercent:40},174]
]) eq(calculateSubdivision(input).lotCount,count,'independent boundary/default example');
for (const input of [undefined,null,{},[],{lotSizeM2:'5000',reservePercent:40},
  {lotSizeM2:5000,reservePercent:'40'},{lotSizeM2:NaN,reservePercent:40},
  {lotSizeM2:5000,reservePercent:Infinity},{lotSizeM2:Infinity,reservePercent:40},
  {lotSizeM2:2499,reservePercent:40},{lotSizeM2:50001,reservePercent:40},
  {lotSizeM2:5000,reservePercent:19.9},{lotSizeM2:5000,reservePercent:50.1}]) {
  assert.throws(()=>calculateSubdivision(input),{name:/TypeError|RangeError/}); assertions++;
}
const unchanged = {lotSizeM2:5000,reservePercent:40};
calculateSubdivision(Object.freeze(unchanged));eq(unchanged,{lotSizeM2:5000,reservePercent:40},'pure API does not mutate callers');
const emptyDocument = {querySelector(){return null;}};
vm.runInNewContext(read('js/subdivision.js'),{document:emptyDocument});
ok(true,'subdivision script safely ignores pages without calculator');

// Reuse the regression suite's DOM implementation without executing its suite.
// Actual HTML is materialized by colonia_structure.py; product source is unchanged.
const harnessSource = fs.readFileSync('scripts/verification/colonia_integration.cjs','utf8');
const splitMarker = '(async()=>{';
ok(harnessSource.includes(splitMarker),'known shared fixture entry point');
const harness = vm.createContext({require,process,performance,console,URL,URLSearchParams,Intl,setTimeout});
vm.runInContext(harnessSource.split(splitMarker)[0]+'\nglobalThis.fixtureSetup=setup;',harness);
const env = harness.fixtureSetup('fraccionamiento.html',{query:'?lang=es',saved:'pt'});
const {document,context} = env;
const ids = ['sub-lot-size','sub-reserve','sub-lot-value','sub-reserve-value','sub-result-count',
  'sub-result-allocated','sub-result-reserved','sub-result-remainder','sub-result-density','sub-summary'];
for (const id of ids) ok(document.getElementById(id),'actual calculator DOM '+id);
const controls = [document.getElementById('sub-lot-size'),document.getElementById('sub-reserve')];
for (const control of controls) {
  eq(control.attrs.type,'range','native keyboard-accessible slider');
  ok(document.querySelectorAll('label').some(label=>label.attrs.for===control.id),'explicit associated label');
  ok(control.attrs['aria-describedby'],'slider explanatory text referenced');
}
ok(document.getElementById('sub-summary').attrs['aria-live']==='polite' ||
   document.getElementById('sub-summary').attrs.role==='status','live scenario summary');
for (const anchor of ['simulador','ordenamiento']) ok(document.getElementById(anchor),'stable assistant deep link '+anchor);

const checks = {
  es:{subdivision:['fraccionamiento','loteo','cuántas casas se pueden hacer','chacras rurales'],planning:['ordenamiento territorial','Ley 18.308','PAI']},
  en:{subdivision:['subdivision','how many houses can be built','rural plots','lot size'],planning:['land-use planning','Law 18.308','PAI']},
  pt:{subdivision:['fracionamento','loteamento','quantas casas podem ser construídas','chácaras rurais'],planning:['ordenamento territorial','Lei 18.308','PAI']},
  zh:{subdivision:['土地分割','能建多少房屋','乡村地块'],planning:['国土规划','18.308号法律','PAI']},
  ja:{subdivision:['土地分割','何軒の家を建てられますか','農村区画'],planning:['土地利用計画','法律18.308','PAI']},
  ko:{subdivision:['토지 분할','주택 몇 채를 지을 수 있나요','농촌 필지'],planning:['토지 이용 계획','법률 18.308','PAI']}
};

(async()=>{
  controls[0].value='4000';await controls[0].emit('input');
  controls[1].value='40';await controls[1].emit('input');
  for (const lang of langs) {
    context.setLanguage(lang);
    eq(document.documentElement.lang,lang,'calculator locale changes');
    eq(controls[0].value,'4000','language keeps edited lot size');
    eq(controls[1].value,'40','language keeps edited reserve');
    eq(document.getElementById('sub-result-count').textContent,new Intl.NumberFormat(locales[lang],{maximumFractionDigits:0}).format(174),'live count matches current inputs');
    const dict=vm.runInContext('translations',context)[lang];
    for(const [key,value] of Object.entries(dict).filter(([key])=>key.startsWith('sub_'))) {
      ok(typeof value==='string'&&value.trim().length>0,'localized subdivision '+lang+':'+key);
      ok(!/\bTODO\b|TRANSLATE|undefined/.test(value),'no incomplete copy '+lang+':'+key);
    }
    for(const id of ids) ok(!document.getElementById(id).textContent.includes('undefined'),'render has no missing language copy '+id);
    for(const control of controls) ok(control.attrs['aria-valuetext']?.trim(),'localized slider value spoken '+lang);
    for(const [intent,questions] of Object.entries(checks[lang])) for(const question of questions) {
      const entry=context.getAssistantEntry(question,lang);
      ok(entry.link?.startsWith('subdivision'),'native '+intent+' recognized '+lang+':'+question);
      const url=new URL(context.getAssistantLinkHref(entry.link,lang),'https://local.invalid');
      eq(url.pathname,'/fraccionamiento.html','subdivision destination');
      eq(url.searchParams.get('lang'),lang,'subdivision assistant preserves language');
      eq(url.hash,intent==='planning'?'#ordenamiento':'#simulador','intent-specific section');
    }
    const ownKeys=Object.keys(dict).filter(key=>key.startsWith('sub_')).sort();
    eq(ownKeys,Object.keys(vm.runInContext('translations',context).es).filter(key=>key.startsWith('sub_')).sort(),'all page keys translated '+lang);
  }
  for(const [lot,reserve,count] of [[2500,20,371],[50000,50,11],[5000,40,139]]) {
    controls[0].value=String(lot);await controls[0].emit('input');
    controls[1].value=String(reserve);await controls[1].emit('input');
    eq(document.getElementById('sub-result-count').textContent,new Intl.NumberFormat('ko-KR').format(count),'live endpoint updates both controls');
  }
  const reset=document.querySelector('[data-sub-reset]');ok(reset,'reset control');
  await reset.emit('click');eq(controls[0].value,'5000','reset lot size');eq(controls[1].value,'40','reset reserve');
  eq(document.getElementById('sub-result-count').textContent,'139','reset updates outputs');
  for(const preset of document.querySelectorAll('[data-sub-preset]')) {
    await preset.emit('click');
    const oracle=calculateSubdivision({lotSizeM2:Number(controls[0].value),reservePercent:Number(controls[1].value)});
    eq(document.getElementById('sub-result-count').textContent,new Intl.NumberFormat('ko-KR').format(oracle.lotCount),'preset recomputes result');
  }
  const result={status:'passed',assertions,duration_ms:+(performance.now()-started).toFixed(3),
    arithmetic_cases:96*31,language_cycles:langs,
    source_sha256:Object.fromEntries(['js/subdivision.js','fraccionamiento.html','css/fraccionamiento.css','js/site.js','js/assistant.js'].map(path=>[path,crypto.createHash('sha256').update(read(path)).digest('hex')])),
    limits:['DOM simulation only; browser rendering not checked','No actual external requests or messages']};
  fs.mkdirSync(evidenceDir,{recursive:true});
  fs.writeFileSync(path.join(evidenceDir,'subdivision-result.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result));
})().catch(error=>{console.error(error);process.exitCode=1;});
