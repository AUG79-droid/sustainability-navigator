(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.SNContributionEvidence=factory();})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const VERSION="my-contribution-usage-v2",cap=1000000;
const integer=n=>Number.isSafeInteger(n)&&n>=0&&n<=cap;
const fields=["searches","explores","opened","distinctBriefs","saved","helpful","notHelpful"];
function make(state,sessionId,revision){
 const counters={searches:state.searches||0,explores:state.explores||0,opened:Object.values(state.opened||{}).reduce((n,v)=>n+v,0),distinctBriefs:Object.keys(state.opened||{}).length,saved:new Set(state.saved||[]).size,helpful:Object.values(state.feedback||{}).filter(v=>v==="yes").length,notHelpful:Object.values(state.feedback||{}).filter(v=>v==="no").length};
 return parse({instrument:VERSION,schema:2,scope:"local-browser",sessionId,revision,counters});
}
function parse(r){
 if(!r||r.instrument!==VERSION||r.schema!==2||r.scope!=="local-browser"||typeof r.sessionId!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(r.sessionId)||!integer(r.revision)||r.revision===0||!r.counters||!fields.every(k=>integer(r.counters[k])))throw Error("Invalid contribution usage snapshot");
 const c=Object.fromEntries(fields.map(k=>[k,r.counters[k]]));if(c.distinctBriefs>36||c.saved>36||c.helpful+c.notHelpful>36||c.distinctBriefs>c.opened)throw Error("Invalid contribution usage counts");
 return {instrument:VERSION,schema:2,scope:"local-browser",sessionId:r.sessionId,revision:r.revision,counters:c};
}
function aggregate(input){
 const groups=new Map();for(const raw of input){const r=parse(raw);let a=groups.get(r.sessionId)||[];a.push(r);groups.set(r.sessionId,a);}
 let conflicts=0;const records=[];for(const a of groups.values()){const latest=Math.max(...a.map(r=>r.revision)),matches=a.filter(r=>r.revision===latest);if(matches.some(r=>JSON.stringify(r.counters)!==JSON.stringify(matches[0].counters))){conflicts++;continue;}records.push(matches[0]);}
 return {snapshots:records.length,conflicts,totals:Object.fromEntries(fields.map(k=>[k,records.reduce((n,r)=>n+r.counters[k],0)]))};
}
return {VERSION,fields,make,parse,aggregate};
});