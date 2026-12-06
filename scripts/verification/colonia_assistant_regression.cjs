const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const evidenceDir=process.env.COLONIA_VERIFICATION_DIR||require('node:path').join(require('node:os').tmpdir(),'colonia-languages');
fs.mkdirSync(evidenceDir,{recursive:true});
const start=performance.now();let assertions=0;
const ok=(v,m)=>{assert.ok(v,m);assertions++;};const eq=(v,x,m)=>{assert.equal(v,x,m);assertions++;};
const path='web/js/assistant.js';const source=fs.readFileSync(path,'utf8');
const ctx=vm.createContext({document:{addEventListener(){}}});vm.runInContext(source,ctx,{filename:path});
const cases={
 es:{us:['Estados Unidos','EE.UU.','EEUU','Corn Belt','Iowa','Illinois','precio de la tierra en USA'],au:['Australia','Riverina','Western Districts','precio de las tierras australianas'],ar:['Argentina','Pampa Húmeda','Pergamino','Venado Tuerto','Zona Núcleo'],uy:['precio en Colonia','comparación Uruguay','comparativa internacional','riesgo soberano','retenciones']},
 en:{us:['United States','USA','US farmland prices','Corn Belt','Iowa','Illinois'],au:['Australia','Riverina','Western Districts','Australian land prices'],ar:['Argentina','Humid Pampas','Pergamino','Venado Tuerto','Core Zone'],uy:['Colonia prices','Uruguay comparison','international comparison','sovereign risk','export duties']},
 pt:{us:['Estados Unidos','EUA','Corn Belt','Iowa','Illinois'],au:['Austrália','Riverina','Western Districts','preço das terras australianas'],ar:['Argentina','Pampa Úmida','Pergamino','Venado Tuerto','Zona Núcleo'],uy:['preço em Colonia','comparação Uruguai','comparação internacional','risco soberano','direitos de exportação']}
};
for(const [lang,regions]of Object.entries(cases))for(const [region,questions]of Object.entries(regions))for(const q of questions){
 const entry=ctx.getAssistantEntry(q,lang);eq(entry.link,'international',lang+' '+q+' targets comparison');
 const numbers={us:{es:'29.500',en:'29,500',pt:'29.500'},au:{es:'18.500',en:'18,500',pt:'18.500'},ar:{es:'14.000',en:'14,000',pt:'14.000'},uy:{es:'9.707',en:'9,707',pt:'9.707'}};
 ok(entry.response.includes(numbers[region][lang]),lang+' '+q+' correct region amount');
 ok(!entry.response.includes('undefined'),lang+' reply complete');
 const href=ctx.getAssistantLinkHref(entry.link,lang);const u=new URL(href,'https://local.invalid');eq(u.pathname,'/inversores.html','safe hub destination');eq(u.hash,'#land-panel-international','comparison panel');eq(u.searchParams.get('lang'),lang,'language retained');
}
for(const lang of ['es','en','pt']){
 const faq=vm.runInContext('FAQS',ctx)[lang];const added=faq.filter(n=>n.link==='international');ok(added.length>=5,lang+' country and comparison responses');
 for(const row of added){ok(row.wholeWords,lang+' full word matching');ok(/illustrativ|ilustrativ/.test(row.response),lang+' benchmark boundary stated');}
 const history={es:'historia de la tierra',en:'historical land prices',pt:'história da terra'}[lang];ok(ctx.getAssistantEntry(history,lang).link!=='international','history intent preserved');
 const location={es:'dónde está Colonia',en:'where is Colonia',pt:'onde fica Colonia'}[lang];ok(ctx.getAssistantEntry(location,lang).link!=='international','location intent preserved');
 const mining={es:'minería',en:'mining',pt:'mineração'}[lang];ok(ctx.getAssistantEntry(mining,lang).link!=='international','mining intent preserved');
}
ok(ctx.getAssistantEntry('Can you tell us the price?','en').link!=='international','English pronoun us is not a country');
const result={status:'passed',assertions,duration_ms:+(performance.now()-start).toFixed(3),source_sha256:crypto.createHash('sha256').update(source).digest('hex')};
fs.writeFileSync(require('node:path').join(evidenceDir,'assistant-regression-result.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
