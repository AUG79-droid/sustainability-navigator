/* My Contribution v4 — curated, deterministic learning navigation; no AI, network or raw-query storage. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.SN_WORKBENCH=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const normalize=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const stop=new Set("como que cual cuales para por con sin una uno los las del necesito puedo quiero tengo debo hago hacer mi mis el la de en un es se al me nos y o a how can what should would the for and with from need want my our is are to of a an i do it in on we or".split(" "));
const stem=w=>w.length>5&&w.endsWith("es")?w.slice(0,-2):w.length>4&&w.endsWith("s")?w.slice(0,-1):w;
const tokens=s=>[...new Set(normalize(s).split(" ").filter(w=>w.length>2&&!stop.has(w)).map(stem))];
const aliases={
supplier:"proveedor proveedores supplier vendors sourcing subcontractor ecovadis dependencia comun subproveedores traceability trazabilidad",
materials:"titanio titanium material materias primas mineral rare earth fuente unica single source",
design:"reparabilidad ecodiseno ecodesign modularidad modularity diseno design",
obsolescence:"obsolescencia obsolescence interfaces architecture upgrade",
repair:"reparar reparar reparacion repair replace replacement sustituir sustitucion spare repuesto turnaround",
queue:"aog cola taller workshop backlog bottleneck mantenimiento maintenance",
energy:"electricidad energia energy power outage apagon critical loads cargas criticas",
facilities:"instalaciones infraestructura facilities infrastructure heat flood inundacion calor",
capacity:"capacidad capacity manufacturing production produccion equipo maquina",
process:"industrializacion industrialisation proceso tooling cambio proceso lean",
nc:"no conformidad recurring nonconformity defect calidad quality auditoria audit",
qualification:"cualificacion qualification homologacion approval compliance cambio control",
schedule:"hito milestone schedule planning plazo proyecto planificacion",
tradeoff:"tradeoff tradeoffs coste cost plazo deadline business case",
stock:"stock inventario inventory warehouse buffer cobertura almacen",
fuel:"combustible fuel saf kerosene suministro combustible reserva",
investment:"inversion investment capex finance finanzas roi",
budget:"presupuesto budget controlling priorizacion ahorro",
terms:"contrato contract obligations contractual clausula legal",
compliance:"reach sustancias chemicals regulation normativa compliance",
system:"digital it sistema system cybersecurity ciber backup availability disponibilidad",
data:"datos data ai inteligencia artificial quality data evidence",
skills:"skills competencias people rrhh formacion training personal",
knowledge:"conocimiento knowledge onboarding rotacion succession",
safety:"hse safety seguridad laboral occupational health prevencion",
incident:"emergencia emergency incident accidente respuesta",
environment:"biodiversidad biodiversity environmental medio ambiente agua water recursos",
claims:"greenwashing narrativa narrative claim comunicacion evidence evidencias sostenibilidad",
bottleneck:"processzen mejora improvement proceso bottleneck cuello botella",
handoff:"handoff coordinacion colaboracion coordination departamentos",
customerpromise:"cliente customer commercial sales contractual commitment compromiso",
service:"servicio service customer support asistencia continuidad",
riskmap:"risk riesgo riesgos vulnerability vulnerabilidad criticidad criticality",
exercise:"simulacro exercise contingencia contingency bcp continuity prueba",
technology:"biomimesis biomimicry innovation innovacion tecnologia technology",
climatedesign:"clima climate adaptacion adaptation producto product aeronave aircraft calor heat polvo dust abrasion densidad density tormenta storm requisitos requirements"
};
function rank(entries,q,role=""){
 const ts=tokens(q);if(!ts.length)return [];
 const scored=entries.map(e=>{const i=e.item;
 const primary=tokens([i.es.title,i.en.title,i.keywords,aliases[i.id]||""].join(" "));
 const secondary=tokens([i.es.question,i.en.question,e.g.es,e.g.en].join(" "));
 const matches=ts.filter(w=>primary.includes(w)||secondary.includes(w));
 const points=matches.reduce((sum,w)=>sum+(primary.includes(w)?5:2),0);
 return {entry:e,points:points+(points&&role===e.g.id?1:0),matches:matches.length};
 }).filter(x=>x.points>=5).sort((a,b)=>b.points-a.points||b.matches-a.matches||a.entry.item.id.localeCompare(b.entry.item.id));
 return scored;
}
function resolution(entries,q,role=""){const rows=rank(entries,q,role);return {rows,selected:rows.length&&(!rows[1]||rows[0].points>=rows[1].points+4)?rows[0].entry:null};}
const ASRI="airbus-strategic-resilience-intelligence",MAT="material-sovereignty",ENERGY="mission-energy",READY="tass-readiness-resilience-simulator",CLIMATE="product-climate-resilience";
const fragments={
 materials:{resource:MAT,es:"Misión 1 · Mapa de materiales críticos",en:"Mission 1 · Critical materials map",repo:"material-sovereignty",path:"index.html",sha:"ec40ee708f8516f5efdc00dac65d707485c7b6d6"},
 energy:{resource:ENERGY,es:"Interrupción del suministro",en:"Supply interruption",repo:"mission-energy",path:"content.js",sha:"298677a87fb2eded19fa2f0576044648175a553e"},
 supply:{resource:READY,es:"Incidente 03 · Alerta de suministro (restricción de materiales)",en:"INC-03 · Supply alert — Material sourcing restriction extends lead time",repo:READY,path:"js/incident-03.js",sha:"23e6829df77492d658206622dac24e6e43b16fec"},
 aog:{resource:READY,es:"Incidente 01 · AOG — actuador crítico no disponible localmente",en:"INC-01 · AOG — Critical actuator unavailable locally",repo:READY,path:"js/incident-01.js",sha:"3a833e4c2b1801292a71a48acad62c1da82ab639"},
 climate:{resource:CLIMATE,es:"Módulo 1 · 1. El cambio climático como problema de diseño",en:"Module 1 · 1. Climate change as a design problem",repo:"sustainability-navigator",path:"product-climate-resilience/academy.js",sha:"e06abe31a47dc5f609e2a8a90cd3aa7a99b2a178"},
 heat:{resource:CLIMATE,es:"Módulo 2 · 1. Por qué el calor exterior no es la temperatura del equipo",en:"Module 2 · 1. Why ambient heat is not equipment temperature",repo:"sustainability-navigator",path:"product-climate-resilience/academy.js",sha:"e06abe31a47dc5f609e2a8a90cd3aa7a99b2a178"},
 requirements:{resource:CLIMATE,es:"Módulo 6 · 1. Construir una referencia trazable",en:"Module 6 · 1. Build a traceable baseline",repo:"sustainability-navigator",path:"product-climate-resilience/academy.js",sha:"e06abe31a47dc5f609e2a8a90cd3aa7a99b2a178"},
 challenge:{resource:ASRI,es:"02 · Cuestionar",en:"02 · Challenge",repo:ASRI,path:"app/src/app/App.tsx",sha:"7aa8fee653953a6c61da24328948365320e72362",hash:"#/challenge"},
 check:{resource:ASRI,es:"03 · Comprobar",en:"03 · Check",repo:ASRI,path:"app/src/app/App.tsx",sha:"7aa8fee653953a6c61da24328948365320e72362",hash:"#/validate"},
 translate:{resource:ASRI,es:"04 · Traducir",en:"04 · Translate",repo:ASRI,path:"app/src/app/App.tsx",sha:"7aa8fee653953a6c61da24328948365320e72362",hash:"#/translate"},
 investigate:{resource:ASRI,es:"01 · Investigar",en:"01 · Investigate",repo:ASRI,path:"app/src/app/App.tsx",sha:"7aa8fee653953a6c61da24328948365320e72362",hash:"#/investigate"}
};
const routes={supplier:["materials","supply","investigate"],materials:["materials","supply","challenge"],design:["requirements","challenge"],obsolescence:["requirements","challenge"],repair:["aog","challenge"],queue:["aog","challenge"],energy:["energy","investigate"],facilities:["heat","energy"],capacity:["aog","challenge"],process:["requirements","check"],nc:["aog","check"],qualification:["supply","check"],schedule:["supply","challenge"],tradeoff:["challenge","translate"],stock:["materials","supply"],fuel:["investigate"],investment:["challenge","translate"],budget:["challenge","translate"],data:["check"],environment:["climate"],claims:["check","translate"],bottleneck:["challenge"],customerpromise:["translate"],service:["aog","challenge"],riskmap:["investigate","check"],technology:["requirements"],climatedesign:["climate","requirements","challenge"]};
function recommendations(item,catalogue,lang,base){
 const ids=routes[item.id]||[];const out=[];
 const byId=id=>catalogue.find(x=>x.id===id);
 function append(resource,frag){
 const c=byId(resource);if(!c||!c.launches?.[lang])return;
 const url=new URL(c.launches[lang],base);if(!["https:","http:"].includes(url.protocol))return;
 if(frag?.hash)url.hash=frag.hash;
 out.push({resource,title:c.title[lang],unit:frag?frag[lang]:c.title[lang],url:url.href,source:frag||null,direct:!!frag?.hash,description:c.description[lang]});
 }
 for(const id of ids){const f=fragments[id];if(f)append(f.resource,f);}
 if(item.resource&&!out.some(r=>r.resource===item.resource))append(item.resource,null);
 return out.slice(0,3);
}
const owners={"procurement":["Compras, Ingeniería y Calidad","Procurement, Engineering and Quality"],"engineering":["Ingeniería, Calidad y responsable de configuración","Engineering, Quality and configuration owner"],"inservice":["In-Service, Mantenimiento e Ingeniería","In-Service, Maintenance and Engineering"],"operations":["Operaciones, Facilities y HSE","Operations, Facilities and HSE"],"manufacturing":["Industrialización, Producción y Calidad","Industrialisation, Manufacturing and Quality"],"quality":["Calidad, Ingeniería y responsable del proceso","Quality, Engineering and process owner"],"programme":["Programa y responsables de las dependencias","Programme and dependency owners"],"logistics":["Logística, Compras y Calidad","Logistics, Procurement and Quality"],"finance":["Finance y responsable de la inversión","Finance and investment owner"],"contracts":["Legal, Contracts y responsable autorizado","Legal, Contracts and authorised owner"],"digital":["IT, Data y Security","IT, Data and Security"],"people":["People, Learning y responsable del proceso","People, Learning and process owner"],"hse":["HSE y responsable de la operación","HSE and operations owner"],"sustainability":["Sostenibilidad y responsable del proceso","Sustainability and process owner"],"improvement":["Process Owner y equipos afectados","Process Owner and affected teams"],"customer":["Customer Support, Programa y Contracts","Customer Support, Programme and Contracts"],"risk":["Risk, continuidad y dueño de la capacidad","Risk, continuity and capability owner"],"innovation":["Innovación, Ingeniería y Calidad","Innovation, Engineering and Quality"]};
function owner(role,lang){return owners[role]?.[lang==="es"?0:1]|| (lang==="es"?"Responsable del proceso":"Process owner");}
return {tokens,rank,resolution,recommendations,fragments,owner};
});