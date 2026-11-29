const {chromium}=require("playwright"),assert=require("node:assert/strict"),fs=require("node:fs"),m=require("../../pilot-assessment/model.js");
(async()=>{const browser=await chromium.launch({headless:true});for(const lang of ["es","en"]){const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("http://127.0.0.1:8080/?lang="+lang);assert.equal(await page.locator("#rg-area option").count(),19);assert.equal(await page.locator("#rg-area").isEnabled(),true);assert.equal(await page.locator("#rg-task").isDisabled(),true);assert.equal(await page.locator("#rg-status").isVisible(),false);assert.doesNotMatch(await page.locator("#professional-guide").innerText(),/sin cursos ni evaluaciones obligatorios|without mandatory courses or assessments/);let taskCount=0,generalCount=0;for(const area of (await page.locator("#rg-area option").all()).slice(1)){await page.locator("#rg-area").selectOption(await area.getAttribute("value"));assert.ok(await page.locator("#rg-task option").count()>=7);for(const task of (await page.locator("#rg-task option").all()).slice(1)){await page.locator("#rg-task").selectOption(await task.getAttribute("value"));taskCount++;assert.ok(await page.locator("#rg-output").isVisible());assert.ok((await page.locator(".rg-argument p").innerText()).length>35);assert.ok((await page.locator(".rg-work p").innerText()).length>=120);assert.ok((await page.locator(".rg-apps").innerText()).length>40);assert.ok(await page.locator(".rg-resource").count()>0);if(await page.locator(".rg-resource[data-relevance=general]").count()){generalCount++;assert.equal(await page.locator(".rg-resource[data-relevance=general]").count(),2);}for(const a of await page.locator(".rg-resource").all()){assert.ok(["application","simulator","game"].includes(await a.getAttribute("data-kind")));assert.ok(await a.locator("a.application-launch").isVisible());}}}assert.equal(taskCount,120);assert.equal(generalCount,30);console.log("PACKAGED GUIDE PASS",lang,"18 areas / 120 activities");await page.locator("#rg-area").selectOption("engineering");await page.locator("#rg-task").selectOption("design");assert.ok(await page.locator("#rg-output").isVisible());assert.match(await page.locator(".rg-argument p").innerText(),lang==="es"?/ciclo de vida/:/lifecycle/);assert.ok(await page.locator(".rg-resource").count()>0);await page.locator("#rg-task").selectOption("activity-materialchoice");assert.deepEqual(await page.locator(".rg-resource").evaluateAll(nodes=>nodes.map(n=>n.dataset.resource)),["material-sovereignty","airbus-strategic-resilience-intelligence"]);assert.match(await page.locator(".rg-work p").innerText(),lang==="es"?/matriz de decisión/:/decision matrix/);await page.locator("#rg-area").selectOption("procurement");await page.locator("#rg-task").selectOption("supplier");assert.match(await page.locator("#rg-output").innerText(),/EcoVadis/);await page.locator("#rg-area").selectOption("people");await page.locator("#rg-task").selectOption("skills");assert.equal(await page.locator(".rg-resource[data-relevance=general]").count(),2);await page.goto("http://127.0.0.1:8080/my-contribution/?lang="+lang);assert.equal(await page.locator("#areaGrid .area").count(),18);
assert.equal(await page.locator("#browsePane").isVisible(),true);
assert.equal(await page.locator("#areaCount").textContent(),"18");
assert.equal(await page.locator("#questionCount").textContent(),"36");
for(let i=0;i<18;i++){
 await page.locator("#areaGrid .area").nth(i).click();
 assert.equal(await page.locator("#cards .result-card").count(),2);
 for(let j=0;j<2;j++){
  await page.locator("#cards .result-card").nth(j).click();
  assert.equal(await page.locator("#detail").isVisible(),true);
  assert.equal(await page.locator("#detail .chain-work article").count(),5);
  assert.ok((await page.locator("#detail .chain-work article p").allTextContents()).every(x=>x.length>18));
  assert.equal(await page.locator("#detail .evidence-work").count(),1);
  assert.ok((await page.locator("#detail .evidence-work p").innerText()).length>18);
  assert.equal(await page.locator("#detail .hybrid-actions > *").count(),3);
  await page.locator("#detail > button").first().click();
 }
}
await page.locator("#modeSearch").click();
await page.locator("#query").fill(lang==="es"?"proveedores":"supplier");
assert.ok(await page.locator("#cards .result-card").count()>0);
await page.locator("#cards .result-card").first().click();
const downloadLink=page.locator("#detail .hybrid-actions a[download]");
assert.ok((await downloadLink.getAttribute("href")).startsWith("data:text/plain"));
await downloadLink.scrollIntoViewIfNeeded();
await downloadLink.evaluate(a=>{window.__resilienceDownloadClick=false;a.addEventListener("click",()=>{window.__resilienceDownloadClick=true;},{once:true});});
const [card]=await Promise.all([page.waitForEvent("download",{timeout:10000}).catch(async e=>{console.error("DOWNLOAD DIAGNOSTICS",await page.evaluate(()=>({clicked:window.__resilienceDownloadClick,status:document.getElementById("status")?.textContent,focused:document.activeElement?.outerHTML?.slice(0,180)})),errors);throw e;}),downloadLink.click()]);
assert.equal(await page.evaluate(()=>window.__resilienceDownloadClick),true);
const exported=fs.readFileSync(await card.path(),"utf8");assert.ok(exported.length>350);assert.ok(exported.includes(lang==="es"?"Ejemplo ficticio:":"Fictional example:"));assert.ok(exported.includes(lang==="es"?"Próximo paso útil:":"Useful next step:"));
await page.locator("#detail .hybrid-actions button").last().click();
await page.locator("#modeSaved").click();
assert.equal(await page.locator("#cards .result-card").count(),1);
await page.reload();
await page.locator("#modeSaved").click();
assert.equal(await page.locator("#cards .result-card").count(),1);
await page.locator("#practiceButton").click();
assert.equal(await page.locator("#legacyDetails").evaluate(e=>e.open),true);
assert.deepEqual(errors,[]);
console.log("HYBRID PASS",lang,"18 areas, 36 cards, search, card download, saved cards persistence, legacy access");
assert.equal(await page.locator("#roles button").count(),9);for(let i=0;i<9;i++)for(let a=0;a<2;a++){await page.locator("#roles button").nth(i).click();assert.equal(await page.locator("[data-activity]").count(),2);await page.locator("[data-activity]").nth(a).click();assert.equal(await page.locator("#scenario .choices button").count(),3);for(let j=0;j<3;j++){await page.locator("#scenario .choices button").nth(j).click();assert.equal(await page.locator("#result .chain article").count(),3);assert.equal(await page.locator("#result .feedback").count(),1);const links=page.locator("#result a.action");const expectedLinks=([6,8].includes(i)||i===7&&a===0)?0:1;assert.equal(await links.count(),expectedLinks);if(expectedLinks)assert.match(await links.first().getAttribute("href"),/^https?:\/\//);}}await page.goto("http://127.0.0.1:8080/product-climate-resilience/?hubLang="+lang);
await page.locator("#aircraft-photo").evaluate(async img=>{await img.decode();if(img.naturalWidth<1000)throw Error("Hero photograph failed");});
const d=page.locator("#sn-native-learning-evidence dialog");
await d.waitFor({state:"visible"});
assert.ok((await d.innerText()).includes(lang==="es"?"¿Qué mide y para qué sirve?":"What does it measure and why?"));
for(const f of await d.locator("fieldset").all())await f.locator("input[value='0']").check();
await d.locator("button[type='submit']").click();
await d.getByRole("button",{name:lang==="es"?"Comenzar actividad":"Start activity",exact:true}).click();
assert.equal(await page.locator("#landing").isVisible(),true);
await page.locator("#objectives-link").click();assert.equal(await page.locator("#objectives").isVisible(),true);
assert.equal(await page.locator(".lesson-preview").count(),8);
assert.equal(await page.locator("#objectives .activity-entry").count(),16);
await page.locator(".lesson-preview").nth(7).click();assert.equal(await page.locator(".lecture-chapter").count(),4);
await page.locator("#home-return").click();assert.equal(await page.locator("#objectives").isVisible(),true);
await page.locator("#objectives-return").click();assert.equal(await page.locator("#landing").isVisible(),true);
await page.locator("#brief-start").click();
assert.equal(await page.locator(".activity-mission").count(),8);assert.equal(await page.locator(".activity-exercise").count(),8);
assert.equal(await page.locator(".practice-note,.review-navigation").count(),0);
const model=require("../../product-climate-resilience/game-model.js");
const answers=[[23,1,2],[-2,3,1],[6.4,11.1,0],[40,1,2],[66.7,91.7,1],[-3,2,2,1],[1,2,0],[220,210,2]];
const saved=()=>page.evaluate(l=>JSON.parse(localStorage.getItem("sn.product-climate.v6."+l)),lang);
const countProgress=()=>page.locator("#progress").evaluate(e=>e.value);
const order=[7,2,0,5,1,6,3,4];
async function solveLab(i,checkWrong=false){
 await page.locator(".activity-exercise").nth(i).click();
 assert.equal(await page.locator(".lab-form").count(),1);
 assert.equal(await page.locator("#stage .activity-guide").count(),1);
 assert.equal(await page.locator(".data-table").count(),1);
 const fields=page.locator(".lab-form input,.lab-form select");
 assert.equal(await fields.count(),answers[i].length);
 for(let j=0;j<answers[i].length;j++){const f=fields.nth(j);if(await f.evaluate(e=>e.tagName)==="SELECT")await f.selectOption(String(answers[i][j]));else await f.fill(lang==="es"?String(answers[i][j]).replace(".",","):String(answers[i][j]));}
 const text="Fictional professional recommendation: request representative evidence, define uncertainty and review scope with authorised Engineering.";
 await page.locator(".lab-form textarea").fill(text);
 if(checkWrong){const first=fields.first();await first.fill(lang==="es"?"6.4":"6,4");await page.locator(".lab-form button[type=submit]").click();assert.equal(await page.locator(".lab-form").count(),1);assert.ok((await page.locator(".lab-error").innerText()).length>10);await first.fill(lang==="es"?"6,4":"6.4");await page.reload();assert.equal(await page.locator(".lab-form textarea").inputValue(),text);assert.equal(await page.locator(".lab-form input").first().inputValue(),lang==="es"?"6,4":"6.4");}
 await page.locator(".lab-form button[type=submit]").click();
 assert.equal(await page.locator(".lab-feedback.good").count(),answers[i].length);assert.equal(await page.locator(".lab-form").count(),0);
 assert.equal(await page.locator("[data-sn-pilot-complete]").count(),0);
}
async function play(i,checkReplay=false){
 await page.locator(".activity-mission").nth(i).click();
 assert.equal(await page.locator(".game-step-status progress").evaluate(e=>e.value),1);
 assert.equal(await page.locator(".game-phases").count(),0);
 assert.equal(await page.locator(".game-action").count(),5);assert.equal(await page.locator(".game-finding").count(),0);
 assert.ok((await page.locator(".activity-guide").innerText()).includes(lang==="es"?"Cómo se juega":"How to play"));
 const mission=model.data.missions[i];
 if(checkReplay){await page.locator(".game-action").first().click();assert.equal(await page.locator(".game-action.selected").count(),1);await page.locator(".game-action.selected").click();assert.equal(await page.locator(".game-action.selected").count(),0);}
 await page.locator('.game-action[data-action="'+mission.actions[5].id+'"]').click();
 await page.locator(".game-commit").click();assert.equal(await page.locator(".game-event").count(),1);
 assert.equal(await page.locator(".game-step-status progress").evaluate(e=>e.value),2);assert.equal(await page.locator(".game-finding[data-target]").count(),2);assert.equal(await page.locator(".game-finding[data-target=\""+mission.targets[3].id+"\"]").count(),0);
 const target=mission.targets.find(x=>!mission.actions[5].covers.includes(x.id)&&x.id!==mission.targets[3].id);
 const action=mission.actions.find(x=>x.covers.length===1&&x.covers.includes(target.id));
 await page.locator('.game-action[data-action="'+action.id+'"]').click();
 await page.locator('.game-action[data-action="'+mission.actions[4].id+'"]').click();
 if(checkReplay){await page.reload();assert.equal(await page.locator(".game-event").count(),1);assert.equal(await page.locator(".game-action.selected").count(),2);}
 await page.locator(".game-commit").click();
 assert.equal(await page.locator(".game-step-status progress").evaluate(e=>e.value),3);assert.equal(await page.locator(".game-finding[data-target]").count(),4);assert.ok((await page.locator(".game-finding .finding-data").allTextContents()).every(x=>x.length>35));
 await page.locator(".game-transfer select[name=role]").selectOption("proc");
 await page.locator(".game-transfer select[name=gap]").selectOption({index:1});
 await page.locator(".game-transfer textarea[name=action]").fill("Request fictional supplier evidence and review scope with authorised Engineering.");
 await page.locator(".game-transfer textarea[name=metric]").fill("Review evidence requests at the next milestone.");
 await page.locator(".game-transfer select[name=claim]").selectOption("bounded");
 await page.locator(".game-submit").click();
 assert.equal(await page.locator(".game-award").count(),1);
 assert.ok((await page.locator(".game-award").innerText()).includes("5/5"));
 assert.equal(await page.locator(".game-bridge").count(),1);
 assert.equal(await page.locator(".game-step-status progress").evaluate(e=>e.value),4);
 assert.equal(await page.locator("[data-sn-pilot-complete]").count(),0);
}
let finished=0;
for(const i of order){
 await page.locator(".activity-theory").nth(i).click();
 assert.equal(await page.locator(".lecture-chapter").count(),4);
 assert.ok(await page.locator(".lecture-chapter p").count()>=8);
 assert.equal(await page.locator(".learning-flow .flow-cell p").count(),4);
 assert.equal(await page.locator(".textbook-table").count(),1);
 assert.equal(await page.locator(".worked-example").count(),1);
 assert.ok(await page.locator(".lecture .technical-illustration img").count()>=2);
 for(const img of await page.locator(".lecture .technical-illustration img").all()){await img.scrollIntoViewIfNeeded();await img.evaluate(e=>e.decode());assert.ok(await img.evaluate(e=>e.naturalWidth>0));}
 assert.equal(await page.locator(".worked-example .data-visual svg").count(),1);
 assert.ok(await page.locator(".role-card").count()>=3);
 if(lang==="es"){const labels=await page.locator(".role-card h4").allTextContents();assert.ok(labels.every(t=>!/Procurement|Engineering|Quality|Programme|Finance|Sustainability|In-Service/.test(t)));}
 if(i===2){const overlap=await page.locator(".data-visual svg").evaluate(svg=>{const texts=[...svg.querySelectorAll("text")],unit=texts.find(x=>x.textContent.includes("referencia")||x.textContent.includes("baseline")),values=texts.filter(x=>x.textContent==="100");if(!unit||values.length<2)return true;const a=unit.getBoundingClientRect();return values.some(x=>{const b=x.getBoundingClientRect();return a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;});});assert.equal(overlap,false);}
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));await page.setViewportSize({width:1280,height:900});
 if(i===7){await solveLab(i);assert.equal(await countProgress(),1);await play(i,true);}
 else{await play(i,false);await page.locator("#home-return").click();assert.equal(await page.locator(".lecture-chapter").count(),4);await page.locator(".activity-mission").nth(i).click();assert.equal(await page.locator(".game-award").count(),1);await solveLab(i,i===2);}
 finished++;assert.equal(await countProgress(),2*finished);
 const state=await saved();assert.equal(state.labs.filter(Boolean).length,finished);assert.equal(state.games.filter(g=>g?.round===4).length,finished);
 assert.equal(await page.locator(".practice-note,.review-navigation").count(),0);
 console.log("CLIMATE PASS",lang,"module",i+1,"theory, images, mission, surprise event, transfer, exercise, feedback, progress");
}
await page.locator(".mission-nav article").last().locator("button").click();
assert.equal(await page.locator(".capstone-form textarea").count(),7);
assert.equal(await page.locator("[data-sn-pilot-complete]").count(),0);
for(const f of await page.locator(".capstone-form textarea").all())await f.fill("Fictional review evidence: scope, affected requirement, uncertainty and authorised review.");
await page.locator(".capstone-form button[type=submit]").click();assert.equal(await page.locator("#score").textContent(),"25/25");assert.equal(await page.locator(".capstone-review").count(),7);assert.equal(await page.locator(".game-recap-item").count(),8);assert.equal(await countProgress(),17);
await d.waitFor({state:"visible"});await d.getByRole("button",{name:lang==="es"?"He terminado · evaluación final":"I finished · final assessment",exact:true}).click();
for(const f of await d.locator("fieldset").all())await f.locator("input[value='0']").check();for(const x of await d.locator("select").all())await x.selectOption({index:1});
await d.locator("button[type='submit']").click();const dl=page.waitForEvent("download");await d.getByRole("button",{name:lang==="es"?"Descargar resultado JSON":"Download JSON result",exact:true}).click();const downloaded=await dl;const records=m.parse(JSON.parse(fs.readFileSync(await downloaded.path(),"utf8")));assert.equal(records[0].resourceId,"product-climate-resilience");assert.equal(records[0].outcome,"completed");assert.equal(records[0].post.length,4);await d.getByRole("button",{name:lang==="es"?"Volver a la actividad":"Return to activity",exact:true}).click();await page.evaluate(()=>{localStorage.setItem("sn.product-climate.v4.en","legacy");localStorage.setItem("sn.product-climate.practice.v1.es","practice");localStorage.setItem("sn.product-climate.v6."+(document.documentElement.lang==="es"?"en":"es"),"other language");localStorage.setItem("sn.pilot.sessions.v1.native.mission-energy","preserve");});page.once("dialog",d=>d.dismiss());await page.locator("#full-reset").click();assert.equal(await countProgress(),17);page.once("dialog",d=>d.accept());await Promise.all([page.waitForEvent("load"),page.locator("#full-reset").click()]);await d.waitFor({state:"visible"});assert.equal(await countProgress(),0);assert.equal(await page.locator("#landing").isVisible(),true);assert.equal(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith("sn.product-climate.")||k==="sn.pilot.sessions.v1.native.product-climate-resilience").length),0);assert.equal(await page.evaluate(()=>localStorage.getItem("sn.pilot.sessions.v1.native.mission-energy")),"preserve");assert.deepEqual(errors,[]);console.log("PASS",lang,"all 8 climate modules in nonsequential order, 8 missions, 8 labs, 25 objective tasks, 7-section dossier, images, responsive checks, localisation, persistence and evaluation");await page.close();}await browser.close();})().catch(e=>{console.error(e);process.exit(1)});