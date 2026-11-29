"use strict";
const {chromium}=require("playwright"),assert=require("node:assert/strict"),m=require("../../pilot-assessment/model.js");
const root="https://aug79-droid.github.io/sustainability-navigator/";
const targets=[...m.resources.values()].filter(r=>r.id!=="airbus-strategic-resilience-intelligence"&&r.lifecycle==="active").flatMap(r=>["es","en"].map(lang=>({r,lang,url:m.launchURL(r.id,lang,root)})));
(async()=>{const browser=await chromium.launch({headless:true});const failed=[];let passed=0;
async function check({r,lang,url}){
const context=await browser.newContext();try{const page=await context.newPage();const other=lang==="es"?"en":"es";const source=new URL(m.launchURL(r.id,other,root));source.searchParams.delete("hubLang");source.searchParams.delete("lang");
const res=await page.goto(source.href,{waitUntil:"domcontentloaded",timeout:45000});assert.ok(res?.ok(),"HTTP "+res?.status());
if(r.id==="bio-inspired-innovation-lab"){
 await page.locator('nav[aria-label="Idioma / Language"] a[lang="'+lang+'"]').first().click({timeout:20000});await page.waitForURL(u=>u.searchParams.get("hubLang")===lang);
 await page.getByRole("button",{name:lang==="es"?"Empezar adaptación climática":"Start climate adaptation",exact:true}).click({timeout:20000});
 await page.getByRole("button",{name:lang==="es"?"Formar los equipos":"Form teams",exact:true}).click();
 await page.locator('input[type="text"]').fill("Synthetic QA team");
 await page.getByRole("button",{name:lang==="es"?"Añadir":"Add",exact:true}).click();
 await page.getByRole("button",{name:lang==="es"?"Asignar retos":"Assign challenges",exact:true}).click();
 await page.locator('button[aria-pressed].biolab-btn-ghost').filter({visible:true}).nth(2).click();
 const d=page.getByTestId("initial-assessment");await d.waitFor();assert.equal(await d.locator("fieldset").count(),4);assert.equal(await d.locator('nav[aria-label="Idioma / Language"] a[lang="'+other+'"]').count(),1);
}else{
 const d=page.locator("#sn-native-learning-evidence dialog");
 await d.waitFor({state:"visible",timeout:20000});
 assert.equal(await d.locator("fieldset").count(),0,"Neutral link must ask language before questions");
 assert.equal(await d.locator("[data-assessment-language]").count(),2);
 await d.locator('[data-assessment-language="'+lang+'"]').click();
 await page.waitForURL(u=>u.searchParams.get("hubLang")===lang);
 if(r.id==="tas-sustainability-quest"||r.id==="climate-adaptation-quest"){
   const u=new URL(page.url());if(!u.searchParams.has("track"))await page.getByTestId("mode-general").click();
   await page.locator(".start-button").click();
 }
 await d.waitFor({state:"visible",timeout:20000});
 assert.equal(await d.getAttribute("lang"),lang);assert.equal(await d.locator("fieldset").count(),m.measured(r.id)?4:0);assert.equal(await d.locator("[data-assessment-language]").count(),2);
 if(m.measured(r.id)){for(const f of await d.locator("fieldset").all())await f.locator('input[value="0"]').check();await d.getByRole("button",{name:lang==="es"?"Corregir evaluación inicial":"Correct initial assessment",exact:true}).click();assert.equal(await d.locator('[data-assessment-review="pre"] .review-item').count(),4);assert.equal(await d.getAttribute("lang"),lang);}
}
console.log("LIVE LANGUAGE PASS",r.id,lang,source.href);passed++;
}catch(e){failed.push({id:r.id,lang,url,error:String(e).slice(0,500)});console.error("LIVE LANGUAGE FAIL",r.id,lang,String(e).slice(0,250));}finally{await context.close();}}
try{
for(let i=0;i<targets.length;i+=6)await Promise.all(targets.slice(i,i+6).map(check));
const p=await browser.newPage();const res=await p.goto(root+"pilot-assessment/report.html?lang=es",{waitUntil:"domcontentloaded"});assert.ok(res?.ok());await p.getByRole("heading",{name:"Consolidación del piloto",exact:true}).waitFor();console.log("LIVE PASS results dashboard");
console.log("Public language selections:",passed+"/"+targets.length);if(failed.length)throw Error(JSON.stringify(failed));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});