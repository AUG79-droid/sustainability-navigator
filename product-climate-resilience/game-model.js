(function(root,factory){const d=typeof module==="object"&&module.exports?require("./game-data.js"):root.SNClimateGameData;const api=factory(d);if(typeof module==="object"&&module.exports)module.exports=api;else root.SNClimateGameModel=api;})(typeof globalThis!=="undefined"?globalThis:this,function(data){
"use strict";
const initial=4,reserve=3,total=7;
function fresh(){return {round:1,first:[],second:[],draft:[],role:"",gap:"",claim:"",action:"",metric:"",attempt:1};}
function mission(i){const m=data.missions[i];if(!m)throw Error("Unknown mission");return m;}
function selected(m,ids){if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!m.actions.some(a=>a.id===id)))throw Error("Invalid actions");return m.actions.filter(a=>ids.includes(a.id));}
function cost(m,ids){return selected(m,ids).reduce((n,a)=>n+a.cost,0);}
function available(i,g){const m=mission(i);return m.actions.filter((a,j)=>g.round===1?j!==4:!g.first.includes(a.id));}
function capacity(i,g){const m=mission(i);return g.round===1?initial:total-cost(m,g.first);}
function validateDraft(i,g,ids){const m=mission(i);return Array.isArray(ids)&&ids.every(id=>available(i,g).some(a=>a.id===id))&&new Set(ids).size===ids.length&&cost(m,ids)<=capacity(i,g);}
function commit(i,g){if(![1,2].includes(g.round)||!validateDraft(i,g,g.draft)||(g.round===1&&!g.draft.length))throw Error("Invalid allocation");return g.round===1?{...g,first:[...g.draft],draft:[],round:2}:{...g,second:[...g.draft],draft:[],round:3};}
function outcome(i,g){const m=mission(i),acts=selected(m,[...g.first,...g.second]),covered=new Set(acts.flatMap(a=>a.covers)),gaps=m.targets.filter(t=>!covered.has(t.id)),event=m.targets.at(-1);return {spent:acts.reduce((n,a)=>n+a.cost,0),covered:m.targets.filter(t=>covered.has(t.id)),gaps,eventAddressed:covered.has(event.id),unhelpful:acts.filter(a=>a.covers.length===0)};}
function finalize(i,g){const m=mission(i);if(g.round!==3||!data.roles.some(r=>r.id===g.role)||!m.targets.some(t=>t.id===g.gap)||!["bounded","claim","ignore"].includes(g.claim)||typeof g.action!=="string"||g.action.trim().length<25||typeof g.metric!=="string"||g.metric.trim().length<10)throw Error("Incomplete transfer");const o=outcome(i,g);return {...g,round:4,score:o.covered.length+(g.claim==="bounded"?1:0)};}
function retry(g){return {...fresh(),role:g.role,attempt:g.attempt+1};}
function valid(i,g){try{if(!g||![1,2,3,4].includes(g.round)||!Number.isInteger(g.attempt)||g.attempt<1)return false;const m=mission(i);if(!Array.isArray(g.first)||!Array.isArray(g.second)||!Array.isArray(g.draft))return false;if(g.first.includes(m.actions[4].id)||cost(m,g.first)>initial||cost(m,[...g.first,...g.second])>total)return false;if(g.round===1&&(g.first.length||g.second.length)||g.round>=2&&!g.first.length||g.round===2&&g.second.length||g.round>=3&&g.draft.length)return false;if(g.round<=2&&!validateDraft(i,g,g.draft))return false;if(g.round===4){const check=finalize(i,{...g,round:3});if(check.score!==g.score)return false;}return true;}catch{return false;}}
return {data,initial,reserve,total,fresh,available,capacity,cost,commit,outcome,finalize,retry,valid,validateDraft};
});