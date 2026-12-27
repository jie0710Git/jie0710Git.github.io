/* 讀取雲端清單和檔案（首頁和工具頁共用） */
(()=>{const C=window.PORTAL,DB=C.db||`https://firestore.googleapis.com/v1/projects/${C.project}/databases/(default)/documents`;
const get=async(p,ms=9000)=>{const r=await fetch(DB+'/'+p,{signal:AbortSignal.timeout(ms),cache:'no-store'});if(!r.ok)throw Object.assign(Error('HTTP '+r.status),{status:r.status});return(await r.json()).fields};
const bytes=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
window.STORE={
 async site(){try{return JSON.parse((await get('data/site')).j.stringValue)}catch(e){if(e.status===404)return{};throw e}},
 async list(){return JSON.parse((await get('data/pub')).j.stringValue)},
 async file(id,step){const m=await get('files/'+id),n=+m.n.integerValue,out=Array(n);let i=0,ok=0;
  await Promise.all([0,1,2,3].map(async()=>{while(i<n){const k=i++;out[k]=bytes((await get(`files/${id}/c/${k}`,60000)).d.bytesValue);step&&step(++ok/n)}}));
  return new Blob(out,{type:m.type.stringValue})}};
})();
