function patchNative(source,routes=null){
 if(source.includes("function chooseAssessmentLanguage("))return source;
 const R=(a,b)=>{if(!source.includes(a))throw Error("Missing native marker: "+a.slice(0,90));source=source.replace(a,b);};
 R('let language=config.fixedLanguage||((params.get("hubLang")||params.get("lang")||document.documentElement.lang||"en").toLowerCase().startsWith("es")?"es":"en");','const requestedLanguage=[params.get("hubLang"),params.get("lang")].find(v=>v==="es"||v==="en")||null;\nconst languageRoutes='+JSON.stringify(routes)+';\nlet language=(languageRoutes?config.fixedLanguage:null)||requestedLanguage||config.fixedLanguage||(document.documentElement.lang==="es"?"es":"en");\nfunction assessmentLanguageURL(next){const target=new URL(languageRoutes?.[next]||location.href,location.href);if(languageRoutes){for(const [k,v] of params)if(k!=="hubLang"&&k!=="lang")target.searchParams.set(k,v);}target.searchParams.set("hubLang",next);target.searchParams.set("lang",next);return target.href;}\nif(languageRoutes&&requestedLanguage&&requestedLanguage!==language){location.replace(assessmentLanguageURL(requestedLanguage));return;}');
 R('!config.fixedLanguage||s.language===config.fixedLanguage','s.language===language');
 R('function show(mode,outcome){','function chooseAssessmentLanguage(next){if(next!==language||!requestedLanguage){location.assign(assessmentLanguageURL(next));return;}if(dialogMode==="language")show("pre");}\nfunction languageControls(){const row=el("div",undefined,"actions assessment-languages");row.setAttribute("aria-label","Idioma / Language");for(const [code,label] of [["es","Español"],["en","English"]]){const b=button(label,()=>chooseAssessmentLanguage(code),"secondary");b.lang=code;b.dataset.assessmentLanguage=code;b.setAttribute("aria-pressed",String(code===language&&dialogMode!=="language"));row.append(b);}return row;}\nfunction show(mode,outcome){\n if(mode==="language"){dialogMode=mode;dialog.lang="en";dialog.replaceChildren(el("h2","Selecciona el idioma / Choose your language"));dialog.firstChild.id="sn-evidence-title";const es=el("p","Elige el idioma de la formación y de sus evaluaciones.");es.lang="es";const en=el("p","Choose the language of the learning activity and its assessments.");en.lang="en";dialog.append(es,en,languageControls());if(!dialog.open)dialog.showModal();dialog.scrollTop=0;return;}');
 const old=/\s*if\(!config\.fixedLanguage\)\{const a=el\("div",undefined,"actions"\);a\.append\(button\("Español",\(\)=>\{language="es";session=m\.newSession\(id,language,uid\(\)\);show\("pre"\);\},"secondary"\),button\("English",\(\)=>\{language="en";session=m\.newSession\(id,language,uid\(\)\);show\("pre"\);\},"secondary"\)\);dialog\.append\(a\);\}/;
 if(!old.test(source))throw Error("Missing old language controls");source=source.replace(old,"");
 R('title.id="sn-evidence-title";dialog.append(title);','title.id="sn-evidence-title";dialog.append(title);if(mode==="pre")dialog.append(languageControls());');
 R('if(dialogMode==="pre"||dialogMode==="pre-review")','if(dialogMode==="language"||dialogMode==="pre"||dialogMode==="pre-review")');
 const initial=/if\(!session\|\|session\.pre===null&&measured&&!session\.opened\)\{startFresh\((false)?\);\}/;
 if(!initial.test(source))throw Error("Missing initial session");
 source=source.replace(initial,(_all,arg)=>'if(!session||session.pre===null&&measured&&!session.opened){if(!requestedLanguage){show("language");}else startFresh('+(arg||"")+');}');
 // Language selector is before questions and before any save. Keep all subsequent modes on the chosen session language.
 source=source.replace('LEARNING EVIDENCE · EVALUACIÓN','EVIDENCIA DE APRENDIZAJE · EVALUACIÓN'); 
 return source;
}

module.exports=patchNative;
