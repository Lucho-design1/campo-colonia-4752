from pathlib import Path
from bs4 import BeautifulSoup, Tag, NavigableString
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json, re, time, os, tempfile
started=time.perf_counter(); count=0
root=Path('web'); tmp=Path(os.environ.get('COLONIA_VERIFICATION_DIR') or (Path(tempfile.gettempdir())/'colonia-languages')); tmp.mkdir(parents=True,exist_ok=True)
def check(value,label):
 global count
 assert value,label
 count+=1
def unique(pairs):
 out={}
 for key,value in pairs:
  check(key not in out,'duplicate dictionary key '+key);out[key]=value
 return out
dicts=json.loads(re.search(r'const translations = (\{.*?\n\});',(root/'js/site.js').read_text(),re.S)[1],object_pairs_hook=unique)
for lang,d in dicts.items():
 check(set(d)==set(dicts['es']),lang+' key parity')
 check(all(isinstance(v,str) and v for v in d.values()),lang+' nonempty strings')
class Balance(HTMLParser):
 def __init__(self): super().__init__();self.stack=[]
 def handle_starttag(self,tag,attrs):
  if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}: self.stack.append(tag)
 def handle_endtag(self,tag):
  check(bool(self.stack) and self.stack[-1]==tag,'balanced '+tag+' after '+str(self.stack[-3:]));self.stack.pop()
pages={n:BeautifulSoup((root/n).read_text(),'html.parser') for n in ['index.html','inversores.html','eolico.html','tecnologia.html','fraccionamiento.html']}
bindings={'data-i18n':None,'data-i18n-placeholder':'placeholder','data-i18n-aria-label':'aria-label','data-i18n-content':'content','data-i18n-title':'title','data-i18n-alt':'alt','data-i18n-query':'data-query','data-i18n-value':'value'}
def fixture(node):
 return {'tag':node.name,'attrs':{k:' '.join(v) if isinstance(v,list) else v for k,v in node.attrs.items()},'children':[fixture(n) if isinstance(n,Tag) else str(n) for n in node.children if isinstance(n,(Tag,NavigableString))]}
for name,soup in pages.items():
 parser=Balance();parser.feed((root/name).read_text());check(not parser.stack,name+' closed tags')
 check(len(soup.select('main'))==1,name+' main');check(len(soup.select('h1'))==1,name+' h1')
 ids=[n['id'] for n in soup.select('[id]')];check(len(ids)==len(set(ids)),name+' unique IDs')
 check(soup.select_one('main#contenido'),name+' skip target')
 for binding,attr in bindings.items():
  for node in soup.select('['+binding+']'):
   key=node[binding];check(all(key in d for d in dicts.values()),name+' translation '+key)
   check((node.get(attr) if attr else node.get_text(strip=True))==dicts['es'][key],name+' Spanish fallback '+key)
 for node in soup.select('[aria-labelledby],[aria-describedby]'):
  for attr in ['aria-labelledby','aria-describedby']:
   check(all(i in ids for i in node.get(attr,'').split()),name+' '+attr)
 for node in soup.select('a[href],script[src],link[href],img[src]'):
  uri=node.get('href',node.get('src'));parsed=urlsplit(uri)
  if parsed.scheme or parsed.netloc: continue
  target=root/unquote(parsed.path or name);check(target.is_file(),name+' local asset '+uri)
  if parsed.fragment and target.name in pages: check(pages[target.name].find(id=parsed.fragment),name+' local fragment '+uri)
 for details in soup.select('details'): check(details.find('summary',recursive=False),name+' disclosure summary')
 nav=soup.select('.nav-links a');base=['index.html','inversores.html','fraccionamiento.html','eolico.html','tecnologia.html','index.html#contacto'];hrefs=[n['href'] for n in nav];check(hrefs==base or (name=='index.html' and hrefs==['index.html','#comparativa-internacional']+base[1:]),name+' nav parity')
 check(len(soup.select('.nav-links [aria-current="page"]'))==1,name+' current page')
 check(soup.select_one('.nav-links [aria-current="page"]')['href']==name,name+' current page route')
 for n in soup.select('img'): check(n.has_attr('alt'),name+' image alt')
 (tmp/(name+'.fixture.json')).write_text(json.dumps(fixture(soup.html),ensure_ascii=False))
 check(all('defer' in script.attrs for script in soup.select('script[src]')),name+' defer scripts')
home,hub,report,technology,subdivision=pages.values()
check(not home.select('#land-price-chart,#calculadora,#market-charts'), 'home keeps analysis separate')
check(home.select_one('#inversion a')['href']=='inversores.html','executive hub CTA')
check(len(home.select('.gallery-item'))==10,'all original photographs retained')
for s in ['Tres Esquinas','371','372','Arroyo Colla','Montes del Plata','920.000','8.000']:check(s in home.get_text(), 'property identity '+s)
check(report.select_one('#eolic-legal-title'),'eolic legal section present')
data=json.loads(hub.select_one('#land-price-data').string)
expected=[(2000,448,599),(2005,725,1170),(2010,2633,4294),(2015,3584,7047),(2020,3295,5291),(2025,4178,9707)]
check([(r['year'],r['national'],r['colonia']) for r in data]==expected,'DIEA unchanged observations')
for row,values in zip(hub.select('.market-data-table tbody tr'),expected):check(tuple(int(n.get_text().replace(' ','')) for n in row.select('th,td'))==values,'DIEA table matches SVG')
for key,minv,maxv,default in [('price','1000','100000000','920000'),('rentPercent','2.5','5','3.2'),('appreciationPercent','3','8','6')]:
 n=hub.select_one('[data-calc-input="'+key+'"]');check((n['min'],n['max'],n['value'])==(minv,maxv,default),'calculator defaults '+key)
check([n['value'] for n in hub.select('#calc-years option')]==['5','10','15','20'],'horizons')
check(round(((4178/448)**(1/25)-1)*100,2)==9.34,'long term CAGR')
check(round(((4178/3584)**(1/10)-1)*100,2)==1.55,'recent CAGR')
for section_id in ['energia','agua','conectividad','regimen']:
 check(technology.find(id=section_id), 'technology anchor '+section_id)
check(technology.select_one('script[src="js/assistant.js"]'), 'technology assistant loaded')
check(technology.select_one('script[src="js/site.js"]'), 'technology translations loaded')
check(any(n['href']=='tecnologia.html' for n in home.select('main a[data-language-link]')), 'home technology CTA')
expected_regions={'us':29500,'au':18500,'ar':14000,'colonia':9707,'property':8000,'uruguay':4178}
tabs=hub.select('#land-chart-tabs [role="tab"]')
check(len(tabs)==2,'two land views')
for tab in tabs:
 check(tab.get('type')=='button','native tab button')
 check(hub.find(id=tab['aria-controls']),'tab target exists')
 check(hub.find(id=tab['aria-controls']).get('aria-labelledby')==tab['id'],'tabpanel named by tab')
check(hub.select_one('#land-chart-tabs').has_attr('hidden'),'tabs progressive enhancement')
for panel_id in ['land-panel-history','land-panel-international']:
 check(not hub.find(id=panel_id).has_attr('hidden'),'content available without JavaScript '+panel_id)
bars=hub.select('.intl-bar[data-intl-region]')
check(len(bars)==6,'six international references')
check({n['data-intl-region']:int(n['data-price']) for n in bars}==expected_regions,'exact requested reference prices')
for n in bars:
 check(n.name=='button' and n.get('type')=='button','native keyboard region selector')
 check(n.has_attr('aria-pressed'),'region selection announced')
check(hub.select_one('#intl-price-readout').get('role')=='status','international readout live status')
table=hub.select_one('.intl-table')
check(table is not None,'accessible detailed table')
check(table.select_one('caption'),'international table caption')
check(len(table.select('tbody tr'))==6,'six detail rows')
for n in table.select('thead th'):check(n.get('scope')=='col','table column headers scoped')
for n in table.select('tbody tr'):check(n.select_one('th[scope="row"]'),'table row header scoped')
check(any('nass.usda.gov' in n['href'] for n in hub.select('#land-panel-international a[href]')),'USDA primary citation')
check(any('ruralbank' in n['href'] or 'bendigobank' in n['href'] or 'agriculture.gov.au' in n['href'] for n in hub.select('#land-panel-international a[href]')),'Australian primary citation')
check(any('cair' in n['href'].lower() for n in hub.select('#land-panel-international a[href]')),'CAIR primary citation')
check(any('gub.uy' in n['href'] for n in hub.select('#land-panel-international a[href]')),'Uruguay primary citation')
for ref, expected in [(29500,72.9),(18500,56.8),(14000,42.9),(9707,17.6)]:check(round((1-8000/ref)*100,1)==expected,'discount formula '+str(ref))

langs=['es','en','pt','zh','ja','ko']
check(list(dicts)==langs,'six complete dictionaries in expected order')
for lang in langs:
 baseline=json.loads(Path('scripts/verification/fixtures/colonia_original_translation_keys.json').read_text())
 check(len(baseline)==469,lang+' original baseline includes 469 distinct keys')
 retired={'report_meta_description','report_page_title'}
 retained=[k for k in baseline if not k.startswith('mining_') and k not in retired]  # mining page and unused report metadata were retired
 check(set(retained)<=set(dicts[lang]),lang+' all non-mining original keys retained')
 check(len(dicts[lang])>len(retained),lang+' new keys extend original catalog')
 check('15.921' in dicts[lang]['fz_intro'] and '19.566' in dicts[lang]['fz_intro'],lang+' both statutes explicit')
 for key in ['fz_land_text','fz_scope','fz_application_text','fz_ecosystem_note']:
  check(len(dicts[lang][key])>20,lang+' substantive qualified free-zone explanation '+key)
 check('116' in dicts[lang]['fz_land_text'],lang+' near 116 hectare scale')
 check('Nueva Helvecia' in dicts[lang]['fz_helvecia_title'] or lang in ['zh','ja','ko'],lang+' regional name')
for name,soup in pages.items():
 buttons=soup.select('.lang-selector .lang-btn')
 check([n.get('data-lang') for n in buttons]==langs,name+' six data-lang buttons')
 check([n.get_text(strip=True) for n in buttons]==[s.upper() for s in langs],name+' six visible language codes')
 for n,lang in zip(buttons,langs):
  check(n.get('onclick')=="setLanguage('"+lang+"')",name+' native click binding '+lang)
  check(n.get('aria-pressed')==str(lang=='es').lower(),name+' accessible initial language '+lang)
  check(n.get('type')=='button',name+' no accidental form submit '+lang)
 if name in ['index.html','inversores.html','tecnologia.html']:
  section=soup.select_one('#zonas-francas')
  check(section is not None,name+' visible free-zone section')
  check(len(section.select('[data-i18n]'))==22,name+' all free-zone keys bound')
  check(len(section.select('a[href]'))==6,name+' six primary sources')
  for a in section.select('a[href]'):
   check(urlsplit(a['href']).netloc in ['www.impo.com.uy','www.gub.uy'],name+' primary legal/regional sources')
   check(a.get('target')=='_blank' and set(a.get('rel',[]))>={'noopener','noreferrer'},name+' safe external source')
css=(root/'css/style.css').read_text()
check('grid-template-columns: repeat(6, minmax(0, 1fr))' in css,'six-column language control')
check('@media (max-width: 720px)' in css,'single-column mobile free-zone cards')
check('word-break: keep-all' in css,'Korean word preservation')

result={'status':'passed','assertions':count,'pages':list(pages),'translation_keys':{l:len(d) for l,d in dicts.items()},'duration_seconds':round(time.perf_counter()-started,4)}
(tmp/'structure-result.json').write_text(json.dumps(result,indent=2));print(json.dumps(result))
