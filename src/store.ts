export type Disc={id:string;name:string;ts:number;bookmarked:boolean}
export type Prefs={quality:'low'|'med'|'high';flat:boolean}
const open=():Promise<IDBDatabase>=>new Promise((res,rej)=>{const r=indexedDB.open('cosmoverse',1);r.onupgradeneeded=()=>{r.result.createObjectStore('discoveries',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})
const run=async<T,>(mode:IDBTransactionMode,f:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>=>{const d=await open();return new Promise((res,rej)=>{const q=f(d.transaction('discoveries',mode).objectStore('discoveries'));q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
export const getAll=()=>run<Disc[]>('readonly',s=>s.getAll())
export const put=(d:Disc)=>run('readwrite',s=>s.put(d))
export const remove=(id:string)=>run('readwrite',s=>s.delete(id))
export const prefs={get():Prefs{try{return {quality:'med',flat:false,...JSON.parse(localStorage.getItem('cv_prefs')||'{}')}}catch{return {quality:'med',flat:false}}},set(p:Prefs){try{localStorage.setItem('cv_prefs',JSON.stringify(p))}catch{}}}
export const best={get:()=>Number(localStorage.getItem('cv_best')||0),set:(n:number)=>{try{localStorage.setItem('cv_best',String(n))}catch{}}}
