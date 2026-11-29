(()=>{"use strict";
const lang=new URLSearchParams(location.search).get("lang")==="en"?"en":"es",t=(es,en)=>lang==="es"?es:en,roles=window.SN_CONTRIBUTION_ROLES,catalogue=window.SN_CATALOGUE.resources;
document.documentElement.lang=lang;
const $=id=>document.getElementById(id),el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;};
$("back").href="../?lang="+lang;
$("kicker").textContent=t("APRENDIZAJE APLICADO","APPLIED LEARNING");
$("intro").textContent=t("Conecta una actividad profesional con una vulnerabilidad, una decisión y una contribución potencial a la continuidad. Elige tu área y una actividad, y practica con un caso ficticio.","Connect a professional activity with a vulnerability, a decision and a potential contribution to continuity. Choose your area and activity, and practise with a fictional case.");
$("boundary").textContent=t("Ejercicio formativo independiente. No solicita datos de trabajo, no guarda respuestas y no certifica competencias ni resultados operativos.","Independent learning exercise. No work data requested, no answers stored, and no certification of competence or operational outcomes.");
$("role-title").textContent=t("1. ¿En qué área trabajas?","1. Which area do you work in?");
const buttons=[];
const activities=role=>[role,...role.activities];
function selectActivity(role){const s=$("scenario"),r=$("result");s.hidden=false;r.hidden=true;r.replaceChildren();s.replaceChildren(el("h2",t("2. Elige una actividad profesional","2. Choose a professional activity")));const c=el("div",null,"choices");s.append(c);activities(role).forEach((a,i)=>{const b=el("button",a[lang][1]);b.type="button";b.dataset.activity=String(i);b.onclick=()=>show(role,a,i);c.append(b);});s.scrollIntoView({block:"nearest",behavior:"smooth"});}
function show(role,activity,index){
 const a=activity[lang],s=$("scenario"),r=$("result");r.hidden=true;r.replaceChildren();s.hidden=false;s.replaceChildren(el("h2",t("2. Tu actividad","2. Your activity")),el("p",a[1]),el("h3",t("Vulnerabilidad del caso","Case vulnerability")),el("p",a[2]),el("h3",t("¿Qué decisión tomarías?","Which decision would you take?")));
 const c=el("div",null,"choices");const change=el("button",t("Cambiar actividad","Change activity"));change.type="button";change.onclick=()=>selectActivity(role);s.append(c,change);
 const shift=(roles.indexOf(role)+index)%3;
 [0,1,2].map(i=>(i+shift)%3).forEach(i=>{const b=el("button",a[3+i]);b.type="button";b.setAttribute("aria-pressed","false");b.onclick=()=>{[...c.children].forEach(x=>x.setAttribute("aria-pressed",String(x===b)));result(activity,i,role.id,index);};c.append(b);});
}
const practice={
 procurement:["material-sovereignty","material-sovereignty"],engineering:["material-sovereignty","eco-design-lifecycle-decision-assessment"],maintenance:["tass-readiness-resilience-simulator","airbus-strategic-resilience-intelligence"],operations:["mission-energy","fuel-sovereignty"],quality:["tass-readiness-resilience-simulator","supply-chain-compliance-decision-review"],programme:["airbus-strategic-resilience-intelligence","airbus-strategic-resilience-intelligence"],digital:[null,null],environment:[null,"airbus-strategic-resilience-intelligence"],general:[null,null]};
function result(activity,i,area,index){
 const a=activity[lang],r=$("result");r.hidden=false;
 const message=(i===0?t("Decisión mejor fundamentada. ","Better-supported decision. "):t("Esta opción no es la mejor fundamentada. ","This is not the best-supported option. "))+a[6];
 r.replaceChildren(el("h2",t("3. Qué has aprendido","3. What you learned")),el("p",message,"feedback"));
 if(i!==0)r.append(el("p",t("Alternativa mejor fundamentada: ","Better-supported alternative: ")+a[3]));
 const chain=el("div",null,"chain");
 [[t("Contribución potencial","Potential contribution"),a[7]],[t("Evidencia necesaria","Evidence needed"),a[8]],[t("Quién debe validar","Who must validate"),a[9]]].forEach(([label,p])=>{const card=el("article");card.append(el("h3",label),el("p",p));chain.append(card);});r.append(chain);
 const id=practice[area]?.[index],resource=id?catalogue.find(x=>x.id===id):null;
 if(resource?.launches?.[lang]){r.append(el("h3",t("Recurso opcional para profundizar","Optional resource for further learning")));const link=el("a",resource.title[lang],"action");link.href=new URL(resource.launches[lang],new URL("../",location.href)).href;link.target="_blank";link.rel="noopener noreferrer";r.append(el("p",resource.description[lang]),link);}
 r.append(el("p",t("Ejercicio terminado. No es necesario completar otra actividad. Las respuestas de este reto no se guardan ni acreditan competencias.","Exercise complete. You do not need to complete another activity. Challenge answers are not stored or used to certify competence."),"fine"));
}
roles.forEach(role=>{const b=el("button",role[lang][0]);b.type="button";b.setAttribute("aria-pressed","false");b.onclick=()=>{buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));selectActivity(role);};buttons.push(b);$("roles").append(b);});
})();