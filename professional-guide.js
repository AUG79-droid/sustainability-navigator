(function(root,factory){const api=factory(typeof module==="object"&&module.exports?require("./professional-activities.js"):root.SNProfessionalActivities,typeof module==="object"&&module.exports?require("./professional-practice.js"):root.SNProfessionalPractice);if(typeof module==="object"&&module.exports)module.exports=api;else root.SNProfessionalGuide=api;})(typeof globalThis!=="undefined"?globalThis:this,function(activities,practice){
"use strict";
const terms={supplier:["proveedores","suppliers"],materials:["materiales críticos","critical materials"],design:["ecodiseño","eco-design"],climatedesign:["adaptación climática","climate adaptation"]};
const extra={supplier:[["EcoVadis · Metodología","https://support.ecovadis.com/hc/es-es/articles/115002531507--Cu%C3%A1l-es-la-metodolog%C3%ADa-EcoVadis","EcoVadis · Methodology","https://support.ecovadis.com/hc/en-us/articles/115002531507-What-is-the-EcoVadis-methodology"],["OCDE · Diligencia debida","https://www.oecd.org/en/topics/due-diligence-for-responsible-business-conduct.html","OECD · Due diligence","https://www.oecd.org/en/topics/due-diligence-for-responsible-business-conduct.html"]],design:[["Comisión Europea · Economía circular","https://environment.ec.europa.eu/strategy/circular-economy_en","European Commission · Circular economy","https://environment.ec.europa.eu/strategy/circular-economy_en"]]};
function getTasks(data,role){const g=data.groups.find(g=>g.id===role);return g?[...g.items,...activities.filter(i=>i.group===role)]:[];}
function getCard(data,wb,catalogue,role,activity,lang,base,sourceMap={}){
 const i=getTasks(data,role).find(i=>i.id===activity);if(!i)return null;
 const p=practice[activity];if(!p)throw Error("Missing workplace guidance for "+activity);
 const a=i[lang],l=lang==="en"?1:0;
 const resources=p.apps.flatMap(entry=>{
  const resource=catalogue.find(x=>x.id===entry.id);
  if(!resource||!["application","simulator","game"].includes(resource.kind)||!resource.launches?.[lang])return [];
  return [{resource:resource.id,title:resource.title[lang],url:new URL(resource.launches[lang],base).href,description:entry[lang],kind:resource.kind,general:entry.general===true}];
 });
 const extended=activity.startsWith("activity-");
 const r=extended?sourceMap[i.ref]:data.refs[i.ref];
 const sources=[...(extra[activity]||[]).map(v=>({title:v[l*2],url:v[l*2+1]})),...(r?[{title:r.title||r.name,url:r.url}]:[])];
 return {...a,work:p[lang],resources,sources,query:extended?a.query:terms[activity]?.[l]||a.title,extended};
}
function render(root,opts){
 if(!root)return;const {data,wb,catalogue,sourceMap,lang,base}=opts,t=(a,b)=>lang==="es"?a:b,role=root.querySelector("#rg-area"),activity=root.querySelector("#rg-task"),out=root.querySelector("#rg-output"),oldRole=role.value,oldTask=activity.value;
 const el=(tag,value,cls)=>{const n=document.createElement(tag);if(value)n.textContent=value;if(cls)n.className=cls;return n;};
 const opt=(value,label)=>{const n=el("option",label);n.value=value;return n;};
 const link=(title,url)=>{const n=el("a",title);n.href=url;n.target="_blank";n.rel="noopener noreferrer";return n;};
 root.querySelector("#rg-area-label").textContent=t("1. ¿En qué área trabajas?","1. Which area do you work in?");
 root.querySelector("#rg-task-label").textContent=t("2. ¿Qué necesitas hacer?","2. What do you need to do?");
 const coverage=root.querySelector("#rg-coverage");const total=data.groups.reduce((n,g)=>n+getTasks(data,g.id).length,0);coverage.replaceChildren(document.createTextNode(t(`${total} actividades en ${data.groups.length} áreas. ¿No encuentras la tuya? `,`${total} activities across ${data.groups.length} areas. Cannot find yours? `)));const fallback=el("a",t("Busca en el Knowledge Navigator.","Search the Knowledge Navigator."));fallback.href="#search-form";coverage.append(fallback);
 role.replaceChildren(opt("",t("Selecciona tu área","Select your area")),...data.groups.map(g=>opt(g.id,g[lang]+" ("+getTasks(data,g.id).length+")")));if(data.groups.some(g=>g.id===oldRole))role.value=oldRole;
 function paint(){
 const card=getCard(data,wb,catalogue,role.value,activity.value,lang,base,sourceMap);out.replaceChildren();out.hidden=!card;if(!card)return;
 const top=el("div",null,"rg-argument");top.append(el("h3",t("Tu argumento de resiliencia","Your resilience argument")),el("p",card.argument));
 const copy=el("button",t("Copiar argumento","Copy argument"),"text-button");copy.type="button";copy.onclick=async()=>{try{await navigator.clipboard.writeText(card.argument);copy.textContent=t("Copiado","Copied");}catch{const field=el("textarea");field.value=card.argument;field.setAttribute("aria-label",t("Argumento para copiar","Argument to copy"));top.append(field);field.select();}};top.append(copy);out.append(top);
 const grid=el("div",null,"rg-grid");function section(title,body){const s=el("section",null,"rg-card");s.append(el("h3",title));if(Array.isArray(body)){const l=el("ol");for(const x of body)l.append(el("li",x));s.append(l);}else s.append(el("p",body));grid.append(s);return s;}
 const apps=el("section",null,"rg-card rg-apps");
 apps.append(el("h3",t("Ponlo en práctica con nuestras aplicaciones","Put it into practice with our applications")));
 apps.append(el("p",t("Elige la experiencia que corresponda a tu situación. Cada recomendación explica qué practicar y cómo aprovecharlo en tu trabajo.","Choose the experience matching your situation. Each recommendation explains what to practise and how it relates to your work.")));
 if(card.resources.length&&card.resources.every(item=>item.general))apps.append(el("p",t("Aplicaciones transversales para reforzar capacidades de resiliencia relacionadas con tu actividad.","Cross-functional applications to strengthen resilience skills related to your activity."),"rg-note"));
 const appGrid=el("div",null,"rg-app-grid");
 for(const item of card.resources){const p=el("article",null,"rg-resource");p.dataset.resource=item.resource;p.dataset.kind=item.kind;p.dataset.relevance=item.general?"general":"specific";p.append(el("h4",item.title));if(item.general)p.append(el("small",t("Aplicación transversal","Cross-functional application"),"rg-unit"));p.append(el("p",item.description));const launch=link(t("Abrir aplicación","Open application")+" ↗",item.url);launch.className="application-launch";launch.setAttribute("aria-label",t("Abrir aplicación: ","Open application: ")+item.title);p.append(launch);appGrid.append(p);}
 apps.append(appGrid);out.append(apps);
 const workplace=section(t("Qué hacer en tu trabajo","What to do in your work"),card.work);
 workplace.classList.add("rg-work");
 section(t("Qué evidencias utilizar","What evidence to use"),card.evidence);
 section(t("Cómo comprobar la contribución","How to check the contribution"),card.metric);
 const ref=section(t("Fuentes y conocimiento del Navigator","Sources and Navigator knowledge"),t("Referencias públicas; verifica su aplicabilidad y usa los procedimientos corporativos autorizados.","Public references; check applicability and use authorised corporate procedures."));
 for(const s of card.sources){const p=el("div");p.append(link(s.title,s.url));ref.append(p);}
 const search=new URL(base);search.searchParams.set("lang",lang);search.searchParams.set("q",card.query);search.hash="catalog-title";ref.append(link(t("Consultar fichas y fuentes del Navigator","View Navigator knowledge and sources"),search.href));out.append(grid);
 if(card.extended){out.append(el("p",t("Orientación preparada; adapta el argumento a tus evidencias y procedimientos autorizados.","Curated guidance; adapt the argument to your evidence and authorised procedures."),"rg-note"));return;}
 const detail=el("details",null,"rg-card");detail.append(el("summary",t("Ver ejemplo y criterios de comparación (opcional)","See example and comparison criteria (optional)")));for(const [a,z] of [[t("Ejemplo ficticio","Fictional example"),card.example],[t("Riesgo","Risk"),card.risk],[t("Alternativas","Options"),card.options],[t("Siguiente paso","Next step"),card.next]])detail.append(el("h4",a),el("p",z));out.append(detail,el("p",t("Orientación preparada, no una evaluación del caso real. Adapta el argumento a tus evidencias; no constituye aprobación técnica.","Curated guidance, not an assessment of your actual case. Adapt the argument to your evidence; this is not technical approval."),"rg-note"));
 }
 function tasks(keep){const g=data.groups.find(g=>g.id===role.value);activity.replaceChildren(opt("",t("Selecciona una actividad","Select an activity")),...getTasks(data,role.value).map(i=>opt(i.id,i[lang].title)));activity.disabled=!g;if(keep&&getTasks(data,role.value).some(i=>i.id===oldTask))activity.value=oldTask;paint();}
 role.onchange=()=>tasks(false);activity.onchange=paint;tasks(true);role.disabled=false;
}
return {getCard,getTasks,render};});