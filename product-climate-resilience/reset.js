(function(root){ "use strict";
const assessmentKey="sn.pilot.sessions.v1.native.product-climate-resilience";
function isOwnedKey(key){return typeof key==="string"&&(key.startsWith("sn.product-climate.")||key===assessmentKey);}
function clear(storage){const keys=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(isOwnedKey(key))keys.push(key);}for(const key of keys)storage.removeItem(key);for(const key of keys)if(storage.getItem(key)!==null)throw Error("Reset not completed");return keys.length;}
const api={isOwnedKey,clear,assessmentKey};
if(typeof module==="object"&&module.exports)module.exports=api;else root.SNClimateFullReset=api;
})(typeof globalThis!=="undefined"?globalThis:this);
