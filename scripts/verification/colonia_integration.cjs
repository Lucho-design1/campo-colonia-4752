const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const start = performance.now();
const web = process.cwd() + '/web/';
const evidenceDir = process.env.COLONIA_VERIFICATION_DIR || path.join(os.tmpdir(), 'colonia-languages');
fs.mkdirSync(evidenceDir,{recursive:true});
let assertions = 0;
const equal = (a,b,message) => { assert.equal(a,b,message); assertions++; };
const ok = (value,message) => { assert.ok(value,message); assertions++; };
const bindings = {'data-i18n-placeholder':'placeholder','data-i18n-aria-label':'aria-label','data-i18n-title':'title','data-i18n-query':'data-query','data-i18n-alt':'alt','data-i18n-content':'content','data-i18n-value':'value'};
function camel(value){return value.replace(/-([a-z])/g,(_,letter)=>letter.toUpperCase());}
function matches(node,selector) {
  if (!(node instanceof Element)) return false;
  if (selector.includes(' ')) {const parts=selector.trim().split(/\s+/);const last=parts.pop();if(!matches(node,last))return false;const ancestor=parts.join(' ');for(let parent=node.parentNode;parent;parent=parent.parentNode)if(matches(parent,ancestor))return true;return false;}
  if (selector.includes(',')) return selector.split(',').some(part => matches(node, part.trim()));
  if (selector.startsWith('.')) return node.className.split(/\s+/).includes(selector.slice(1));
  if (selector.startsWith('#')) return node.id === selector.slice(1);
  const match = selector.match(/^(?:([a-z0-9-]+))?(?:\[([^=\]]+)(?:="([^"]*)")?\])?$/i);
  if (!match) throw Error('Unsupported selector: '+selector);
  return (!match[1] || node.tagName === match[1].toLowerCase()) && (!match[2] || Object.hasOwn(node.attrs,match[2]) && (match[3] === undefined || node.attrs[match[2]] === match[3]));
}
class TextNode { constructor(text){this.textContent=String(text);} }
class Element {
  constructor(tag,attrs={},children=[]) {
    this.tagName=tag.toLowerCase();this.ownerDocument=null;this.parentNode=null;this.attrs={...attrs};this.children=children;this.events={};this.style={};this.clientWidth=720;this.scrollTop=0;this.scrollHeight=1000;this._value=undefined;
    this.dataset=new Proxy({}, {get:(_,key)=>this.attrs['data-'+String(key).replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase())]});
    this.classList={add:(...names)=>{const c=new Set(this.className.split(/\s+/).filter(Boolean));names.forEach(n=>c.add(n));this.className=[...c].join(' ');},toggle:(name,force)=>{const classes=new Set(this.className.split(/\s+/).filter(Boolean));const active=force===undefined?!classes.has(name):force;active?classes.add(name):classes.delete(name);this.className=[...classes].join(' ');return active;},remove:name=>{this.className=this.className.split(/\s+/).filter(item=>item!==name).join(' ');},contains:name=>this.className.split(/\s+/).includes(name)};
  }
  get textContent(){return this.children.map(node=>node.textContent).join('');}set textContent(value){this.children=[new TextNode(value)];}
  get className(){return this.attrs.class||'';}set className(value){this.attrs.class=String(value);}
  get id(){return this.attrs.id||'';}set id(value){this.attrs.id=String(value);}
  get lang(){return this.attrs.lang||'';}set lang(value){this.attrs.lang=String(value);}
  get href(){return this.attrs.href||'';}set href(value){this.attrs.href=String(value);}
  get target(){return this.attrs.target||'';}set target(value){this.attrs.target=String(value);}
  get rel(){return this.attrs.rel||'';}set rel(value){this.attrs.rel=String(value);}
  get scope(){return this.attrs.scope||'';}set scope(value){this.attrs.scope=String(value);}
  get action(){return this.attrs.action||'';}
  get value(){if(this._value!==undefined)return this._value;if(this.tagName==='select'){const opts=this.querySelectorAll('option');return (opts.find(node=>'selected'in node.attrs)||opts[0])?.attrs.value||'';}return this.attrs.value||'';}set value(value){this._value=String(value);}
  get tabIndex(){return Number(this.attrs.tabindex??0);}set tabIndex(value){this.attrs.tabindex=String(value);}
  focus(){if(this.ownerDocument)this.ownerDocument.activeElement=this;this.emit('focus',{target:this,currentTarget:this});}
  contains(node){return node===this||this.descendants().includes(node);}
  closest(selector){for(let node=this;node;node=node.parentNode)if(matches(node,selector))return node;return null;}
  get hidden(){return 'hidden'in this.attrs;}set hidden(value){if(value)this.attrs.hidden='';else delete this.attrs.hidden;}
  hasAttribute(key){return Object.hasOwn(this.attrs,key);}removeAttribute(key){delete this.attrs[key];}
  getAttribute(key){return this.attrs[key]??null;}setAttribute(key,value){this.attrs[key]=String(value);}
  append(...nodes){for(const item of nodes){const node=typeof item==='string'?new TextNode(item):item;node.parentNode=this;node.ownerDocument=this.ownerDocument;this.children.push(node);}}
  appendChild(node){this.append(node);return node;}
  replaceChildren(...nodes){this.children=[];this.append(...nodes);}
  descendants(){return this.children.flatMap(node=>node instanceof Element?[node,...node.descendants()]:[]);}
  querySelectorAll(selector){return this.descendants().filter(node=>matches(node,selector));}
  querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
  addEventListener(type,fn){(this.events[type]??=[]).push(fn);}
  async emit(type,event={}){event.target??=this;event.currentTarget??=this;event.preventDefault??=()=>{};for(const fn of this.events[type]||[])await fn(event);}
  getBoundingClientRect(){return {left:0,width:this.clientWidth};}
  reset(){this.resetCount=(this.resetCount||0)+1;this.querySelectorAll('input').forEach(node=>{node._value=undefined;});}
}
function materialize(tree){return typeof tree==='string'?new TextNode(tree):new Element(tree.tag,tree.attrs,tree.children.map(materialize));}
const sourceHashes={};
function setup(page,{query='?lang=en',saved='pt',denyStorage=false,anchor='#contenido'}={}) {
  const html=materialize(JSON.parse(fs.readFileSync(path.join(evidenceDir,page+'.fixture.json'),'utf8')));
  const storage=new Map(saved?[['campo_colonia_language',saved]]:[]),events={};
  const location={href:'https://local.invalid/'+page+query+anchor,search:query,hash:anchor};
  const network=[],warnings=[];let fetchMode='success';
  const all=()=>[html,...html.descendants()];
  const document={documentElement:html,querySelectorAll:selector=>all().filter(node=>matches(node,selector)),querySelector:selector=>all().find(node=>matches(node,selector))||null,getElementById:id=>all().find(node=>node.id===id)||null,createElement:tag=>{const node=new Element(tag);node.ownerDocument=document;return node;},createElementNS:(_,tag)=>{const node=new Element(tag);node.ownerDocument=document;return node;},addEventListener:(type,fn)=>(events[type]??=[]).push(fn),dispatchEvent:event=>{for(const fn of events[event.type]||[])fn(event);}};
  for(const node of all()){node.ownerDocument=document;for(const child of node.children)child.parentNode=node;}document.activeElement=document.querySelector('body');
  const localStorage={getItem:key=>{if(denyStorage)throw Error('Storage disabled in fixture');return storage.get(key)||null;},setItem:(key,value)=>{if(denyStorage)throw Error('Storage disabled in fixture');storage.set(key,String(value));}};
  const windowEvents={};const window={location,history:{replaceState:(_,__,url)=>{location.href=String(url);location.search=new URL(url).search;location.hash=new URL(url).hash;}},addEventListener:(type,fn)=>(windowEvents[type]??=[]).push(fn),emit:async(type,event={})=>{for(const fn of windowEvents[type]||[])await fn(event);}};
  const context=vm.createContext({document,window,localStorage,URL,URLSearchParams,Intl,console:{log(){},warn:(...args)=>warnings.push(args)},setTimeout:fn=>{fn();return 1;},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail;}},ResizeObserver:class{observe(){}},FormData:class{constructor(form){this.items=[...form.querySelectorAll('input').filter(node=>node.attrs.name).map(node=>[node.attrs.name,node.value]),['email','test@example.invalid'],['message','Synthetic test only']];}entries(){return this.items[Symbol.iterator]();}},fetch:async(url,options)=>{network.push({url,method:options.method});if(fetchMode==='offline')throw Error('Synthetic offline response');return {ok:fetchMode==='success'};}});
  const scripts=document.querySelectorAll('script[src]').map(node=>node.attrs.src);
  for(const script of scripts){ok(/^js\/[a-z-]+\.js$/.test(script),page+' local script');const source=fs.readFileSync(web+script,'utf8');sourceHashes[script]=crypto.createHash('sha256').update(source).digest('hex');vm.runInContext(source,context,{filename:script});}
  for(const fn of events.DOMContentLoaded||[])fn();
  return {page,html,document,window,context,storage,location,network,warnings,all,fetchMode:value=>fetchMode=value,scripts};
}
function verifyAria(env) {
 const ids=env.all().map(node=>node.id).filter(Boolean);
 equal(new Set(ids).size,ids.length,env.page+' unique static and dynamic IDs');
 for(const node of env.all()) for(const attr of ['aria-labelledby','aria-describedby','aria-controls']) if(node.attrs[attr]) {
  for(const id of node.attrs[attr].split(/\s+/))ok(env.document.getElementById(id),env.page+' '+attr+' resolves '+id);
 }
 for(const svg of env.document.querySelectorAll('svg[role="img"]'))ok(svg.attrs['aria-labelledby']||svg.attrs['aria-label'],env.page+' chart has accessible name');
}
function verifyTranslations(env,lang) {
 const {document,context,location,storage}=env;
 equal(document.documentElement.lang,lang,env.page+' language');
 equal(storage.get('campo_colonia_language'),lang,env.page+' preference persisted');
 equal(new URL(location.href).searchParams.get('lang'),lang,env.page+' URL language');
 equal(new URL(location.href).hash,'#contenido',env.page+' hash preserved');
 const dict=vm.runInContext('translations',context)[lang];
 for(const node of env.all()){
  if(node.attrs['data-i18n'])equal(node.textContent,dict[node.attrs['data-i18n']],env.page+' translated '+node.attrs['data-i18n']);
  for(const [binding,attr]of Object.entries(bindings))if(node.attrs[binding])equal(node.attrs[attr],dict[node.attrs[binding]],env.page+' translated '+binding);
  if('data-language-link'in node.attrs)equal(new URL(node.attrs.href,location.href).searchParams.get('lang'),lang,env.page+' language-aware destination');
 }
 equal(document.querySelectorAll('.lang-btn').filter(node=>node.attrs['aria-pressed']==='true').length,1,env.page+' exactly one active language');
 for(const button of document.querySelectorAll('.lang-btn'))equal(button.classList.contains('active'),button.textContent.toLowerCase()===lang,env.page+' active button');
 const nav=document.querySelector('.nav-links');
 equal(nav.querySelectorAll('a').length,6,env.page+' six navigation links');
 for(const dest of ['index.html','inversores.html','mineria.html','tecnologia.html','fraccionamiento.html'])ok(nav.querySelectorAll('a').some(node=>new URL(node.href,location.href).pathname.endsWith('/'+dest)),env.page+' nav destination '+dest);
 if(env.page==='index.html'){
  equal(new URL(document.getElementById('btn-hero-wa').href).searchParams.get('text'),dict.whatsapp_message,'WhatsApp localized');
  const schema=JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  equal(schema.name,dict.property_title,'schema localized');equal(schema.offers.price,'920000','asking price retained');
 }
 verifyAria(env);
}
async function verifyInternational(env) {
 const {document,context}=env;
 const history=document.getElementById('land-tab-history');
 const international=document.getElementById('land-tab-international');
 const hpanel=document.getElementById('land-panel-history');
 const ipanel=document.getElementById('land-panel-international');
 equal(document.getElementById('land-chart-tabs').hidden,false,'tabs enabled with JavaScript');
 const selectedTab=(tab,panel,other)=>{
  equal(tab.attrs['aria-selected'],'true','active tab selected');equal(tab.tabIndex,0,'active tab in tab order');
  equal(panel.hidden,false,'active panel visible');equal(other.hidden,true,'other panel hidden');
  equal(document.querySelectorAll('.chart-tab').filter(n=>n.attrs['aria-selected']==='true').length,1,'one selected tab');
 };
 selectedTab(history,hpanel,ipanel);
 await international.emit('click');selectedTab(international,ipanel,hpanel);
 await international.emit('keydown',{key:'ArrowRight'});selectedTab(history,hpanel,ipanel);equal(document.activeElement,history,'right arrow wraps and moves tab focus');
 await history.emit('keydown',{key:'ArrowLeft'});selectedTab(international,ipanel,hpanel);equal(document.activeElement,international,'left arrow wraps and moves tab focus');
 await international.emit('keydown',{key:'Home'});selectedTab(history,hpanel,ipanel);
 await history.emit('keydown',{key:'End'});selectedTab(international,ipanel,hpanel);
 const bars=document.querySelectorAll('.intl-bar');const ids=['us','au','ar','colonia','property','uruguay'];
 equal(bars.map(n=>n.dataset.intlRegion).join(','),ids.join(','),'six ranked regions in requested order');
 const selectedRegion=(index)=>{
  equal(bars.filter(n=>n.attrs['aria-pressed']==='true').length,1,'one selected region');
  equal(bars[index].attrs['aria-pressed'],'true','expected region selected');
  equal(document.getElementById('intl-price-readout').attrs['aria-live'],'polite','region changes announced politely');
  ok(!ipanel.textContent.includes('undefined'),'international copy defined');
 };
 await bars[0].emit('click');selectedRegion(0);
 ok(document.getElementById('intl-price-readout').textContent.includes('29,500'),'US readout uses English unit grouping');
 ok(document.getElementById('intl-price-detail').textContent.includes('US · Corn Belt'),'region readout names the country');
 await bars[1].emit('pointerenter',{pointerType:'mouse'});ok(document.getElementById('intl-price-readout').textContent.includes('18,500'),'mouse hover previews region');selectedRegion(0);
 await bars[1].emit('pointerleave');ok(document.getElementById('intl-price-readout').textContent.includes('29,500'),'pointer leave restores selected region');
 await bars[1].emit('pointerenter',{pointerType:'touch'});ok(document.getElementById('intl-price-readout').textContent.includes('29,500'),'touch does not accidentally preview region');
 await bars[0].emit('keydown',{key:'ArrowDown'});selectedRegion(1);equal(document.activeElement,bars[1],'down arrow moves region focus');
 await bars[1].emit('keydown',{key:'Home'});selectedRegion(0);equal(document.activeElement,bars[0],'Home selects first region');
 await bars[0].emit('keydown',{key:'End'});selectedRegion(5);equal(document.activeElement,bars[5],'End selects last region');
 await bars[5].emit('keydown',{key:'ArrowRight'});selectedRegion(0);
 await bars[0].emit('keydown',{key:'ArrowUp'});selectedRegion(5);
 for(const lang of ['es','en','pt','zh','ja','ko']){
  const focus=document.activeElement;
  context.setLanguage(lang);
  equal(document.activeElement,focus,'language preserves region focus');
  ok(env.all().includes(focus),'focused control retained in document');
  selectedRegion(5);selectedTab(international,ipanel,hpanel);
  const locale={es:'es-UY',en:'en-US',pt:'pt-BR',zh:'zh-CN',ja:'ja-JP',ko:'ko-KR'}[lang];
  ok(document.getElementById('intl-price-readout').textContent.includes(new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(4178)),'live selection localizes number');
  for(const node of document.querySelectorAll('[data-intl-value]')){
   const value=Number(node.attrs['data-intl-value']);
   ok(node.textContent.includes(new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(value)),'international prices localize '+value);
  }
  for(const node of document.querySelectorAll('[data-intl-discount]')){
   const reference=Number(node.attrs['data-intl-discount']);const difference=(1-8000/reference)*100;
   if(reference>8000)ok(node.textContent.includes(new Intl.NumberFormat(locale,{minimumFractionDigits:1,maximumFractionDigits:1}).format(Math.abs(difference))),'international discount computed '+reference);
  }
  for(const bar of bars){ok(bar.querySelector('.intl-region').textContent.trim(),'region has localized native accessible name');ok(bar.querySelector('.intl-rating').textContent.trim(),'region name contains credit information');ok(bar.querySelector('.intl-tax').textContent.trim(),'region name contains export duty information');}
 }
 context.setLanguage('en');
 await history.emit('click');
}
(async()=>{
 const summary=[];
 for(const page of ['index.html','inversores.html','mineria.html','tecnologia.html','fraccionamiento.html']){
  const env=setup(page);equal(env.document.documentElement.lang,'en',page+' query wins over stored pt');
  const stored=setup(page,{query:'',saved:'pt'});equal(stored.document.documentElement.lang,'pt',page+' stored preference used');
  const denied=setup(page,{query:'',saved:null,denyStorage:true});equal(denied.document.documentElement.lang,'es',page+' optional storage may be denied');
  const unsupported=setup(page,{query:'?lang=xx'});equal(unsupported.document.documentElement.lang,'es',page+' unsupported language falls back safely');
  const {document,context}=env;
  if(page==='inversores.html'){
   await verifyInternational(env);
   const direct=setup(page,{anchor:'#land-panel-international'});
   equal(direct.document.getElementById('land-panel-international').hidden,false,'comparison deep link opens international panel');
   equal(direct.document.getElementById('land-panel-history').hidden,true,'deep link hides historical panel');
   direct.location.hash='#land-panel-history';await direct.window.emit('hashchange');
   equal(direct.document.getElementById('land-panel-history').hidden,false,'history hash selects historical panel');
   direct.location.hash='#land-panel-international';await direct.window.emit('hashchange');
   equal(direct.document.getElementById('land-panel-international').hidden,false,'comparison hashchange selects international panel');
   const price=document.getElementById('calc-price');price.value='1000000';await price.emit('input');
   const years=document.getElementById('calc-years');years.value='15';await years.emit('change');
  }
  for(const lang of ['es','en','pt','zh','ja','ko']){
   const button=document.querySelectorAll('.lang-btn').find(node=>node.textContent.toLowerCase()===lang);
   ok(button.attrs.onclick,lang+' actual language button handler');vm.runInContext(button.attrs.onclick,context);
   verifyTranslations(env,lang);
   if(page==='inversores.html'){
    equal(document.getElementById('calc-price').value,'1000000','language preserves edited purchase price');
    equal(document.getElementById('calc-years').value,'15','language preserves horizon');
    equal(document.querySelector('[data-calc-rows]').querySelectorAll('tr').length,16,'annual table remains in sync');
    ok(document.querySelector('[data-calc-result="gain"]').textContent.includes('USD'),'ROI output rendered');
    ok(document.querySelector('[data-calc-chart]').querySelector('svg'),'ROI SVG rendered');
    equal(document.getElementById('market-charts').querySelectorAll('.market-history-card').length,4,'four market cards');
    equal(document.getElementById('market-charts').querySelectorAll('svg').length,4,'four market charts');
    equal(document.getElementById('land-price-chart').querySelectorAll('.chart-point').length,12,'land history has two series and six years');
    ok(!document.getElementById('market-charts').textContent.includes('undefined'),'all market text localized');
    ok(!document.querySelector('[data-calculator]').textContent.includes('undefined'),'all calculator text localized');
    const yearButton=document.querySelectorAll('.chart-year')[0];await yearButton.emit('click');ok(document.getElementById('land-price-readout').textContent.includes('2000'),'land history year selection works');
   }
   await document.getElementById('chat-toggle-btn').emit('click');ok(document.getElementById('chat-widget-box').classList.contains('active'),'assistant opens');
   const quick=document.querySelectorAll('.chat-quick-btn').find(node=>node.attrs['data-i18n']==='chat_quick_calculator');await quick.emit('click');
   const messages=document.getElementById('chat-messages-container');const reply=messages.children.at(-1);
   const link=reply.querySelector('a');ok(link,'calculator response has safe local destination');
   const url=new URL(link.href,env.location.href);equal(url.pathname,'/inversores.html','assistant routes to hub');equal(url.hash,'#calculadora','assistant routes to calculator');equal(url.searchParams.get('lang'),lang,'assistant link preserves response language');
   await document.getElementById('chat-close-btn').emit('click');ok(!document.getElementById('chat-widget-box').classList.contains('active'),'assistant closes');
   if(page==='index.html'){
    const form=document.getElementById('lead-form');let prevented=false;env.fetchMode('success');await form.emit('submit',{preventDefault(){prevented=true;}});
    ok(prevented,'form prevents native submission');equal(form.resetCount,(env.network.length+1)/2,'success resets form');equal(document.getElementById('form-feedback-message').textContent,vm.runInContext('translations',context)[lang].form_success,'success feedback localized');
    env.fetchMode('offline');await form.emit('submit',{preventDefault(){}});equal(document.getElementById('form-fallback-contact').hidden,false,'offline shows direct contact fallback');equal(document.getElementById('form-feedback-message').textContent,vm.runInContext('translations',context)[lang].form_error,'offline feedback localized');
   }
   verifyAria(env);
  }
  for (const lang of ['es','en','pt','zh','ja','ko']) {
   context.setLanguage(lang);
   const questions = {
    es: ['centro de datos','data center','inteligencia artificial','IA','campus tecnológico','energía renovable','fibra óptica','precio de un data center','retorno de IA'],
    en: ['data center','artificial intelligence','AI','technology campus','renewable energy','optical fiber','data center price','AI returns'],
    pt: ['centro de dados','data center','inteligência artificial','IA','campus tecnológico','energia renovável','fibra óptica','preço de um data center','retorno de IA'],
    zh: ['数据中心','人工智能','可再生能源','光纤'], ja: ['データセンター','人工知能','再生可能エネルギー','光ファイバー'], ko: ['데이터센터','인공지능','재생에너지','광섬유']
   };
   for (const question of questions[lang]) {
    document.getElementById('chat-input-text').value = question;
    await document.getElementById('chat-send-btn').emit('click');
    const response = document.getElementById('chat-messages-container').children.at(-1);
    const link = response.querySelector('a');
    ok(link, lang+' assistant technology link '+question);
    const target = new URL(link.href, env.location.href);
    equal(target.pathname, '/tecnologia.html', lang+' technology destination '+question);
    equal(target.searchParams.get('lang'), lang, lang+' technology language '+question);
    ok(!response.textContent.includes('undefined'), lang+' no undefined in reply');
   }
   for (const question of {es:['minería','historia de la tierra','ganadería'],en:['mining','historical land prices','cattle'],pt:['mineração','história da terra','pecuária'],zh:['采矿','土地历史','畜牧'],ja:['鉱業','土地価格の推移','畜産'],ko:['광업','토지 가격 추이','축산']}[lang]) {
    const entry = context.getAssistantEntry(question, lang);
    ok(!entry.link || !String(entry.link).startsWith('technology'), lang+' no IA substring capture '+question);
    ok(!/tecnologia.html/.test(entry.response), lang+' no technology response '+question);
   }
  }
  const input=document.getElementById('chat-input-text');input.value='<img src=x onerror=alert(1)> calculadora';await document.getElementById('chat-send-btn').emit('click');
  const user=document.getElementById('chat-messages-container').children.at(-2);equal(user.querySelectorAll('img').length,0,'user input stays inert');ok(user.textContent.includes('<img'),'user input kept as text');
  equal(env.network.length,page==='index.html'?12:0,page+' only synthetic contact requests');
  summary.push({page,scripts:env.scripts,language_cycles:['es','en','pt','zh','ja','ko'],simulated_requests:env.network.length,actual_requests:0});
 }
 const result={status:'passed',assertions,duration_ms:+(performance.now()-start).toFixed(3),pages:summary,source_sha256:sourceHashes,limits:['DOM simulation only; browser rendering not checked','All fetch calls intercepted; no real form submissions or external requests']};
 fs.writeFileSync(path.join(evidenceDir,'integration-result.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
