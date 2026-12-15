import {lazy,Suspense,useEffect,useMemo,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {BODIES,QUIZ,TERMS,Body} from './data'
import {Disc,getAll,put,remove,prefs,Prefs,best} from './store'
const Scene=lazy(()=>import('./Scene'))
type PanelId=null|'quiz'|'lib'|'learn'
function Quiz(){
 const [i,setI]=useState(0),[s,setS]=useState(0),[pick,setPick]=useState<number|null>(null)
 const q=QUIZ[i]
 if(i>=QUIZ.length)return <div><p className="text-2xl">Score: {s} / {QUIZ.length}</p><p className="opacity-70 mt-1">Best: {Math.max(best.get(),s)}</p><button className="mt-4 px-4 py-2 rounded-lg bg-sky-500/30" onClick={()=>{setI(0);setS(0);setPick(null)}}>Try again</button></div>
 const ans=(n:number)=>{if(pick!==null)return;setPick(n);const ns=s+(n===q.a?1:0);setS(ns);setTimeout(()=>{if(i+1>=QUIZ.length)best.set(Math.max(best.get(),ns));setI(i+1);setPick(null)},900)}
 return <div><p className="text-sm opacity-60">Question {i+1} of {QUIZ.length}</p><p className="text-lg my-3">{q.q}</p>
  <div className="grid gap-2">{q.o.map((o,n)=><button key={o} onClick={()=>ans(n)} className={`text-left px-4 py-2 rounded-lg border ${pick===null?'border-white/20 hover:bg-white/10':n===q.a?'border-emerald-400 bg-emerald-500/20':n===pick?'border-rose-400 bg-rose-500/20':'border-white/10 opacity-50'}`}>{o}</button>)}</div></div>}
export default function App(){
 const [view,setView]=useState<'landing'|'explore'>('landing'),[sel,setSel]=useState<Body|null>(null),[panel,setPanel]=useState<PanelId>(null)
 const [discs,setDiscs]=useState<Disc[]>([]),[pf,setPf]=useState<Prefs>(prefs.get()),[rk,setRk]=useState(0)
 const reduced=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[])
 const gl=useMemo(()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}},[])
 const flat=pf.flat||!gl
 const refresh=()=>getAll().then(setDiscs).catch(()=>{})
 useEffect(()=>{refresh()},[])
 const upd=(p:Partial<Prefs>)=>{const n={...pf,...p};setPf(n);prefs.set(n)}
 const select=(b:Body)=>{setSel(b);setView('explore');const o=discs.find(d=>d.id===b.id);put({id:b.id,name:b.name,ts:Date.now(),bookmarked:!!o?.bookmarked}).then(refresh).catch(()=>{})}
 const bm=(b:Body)=>{const o=discs.find(d=>d.id===b.id);put({id:b.id,name:b.name,ts:o?.ts??Date.now(),bookmarked:!o?.bookmarked}).then(refresh).catch(()=>{})}
 const marked=(b:Body)=>!!discs.find(d=>d.id===b.id)?.bookmarked
 const ach=[['Grand Tour','Visit all 9 bodies',discs.length>=9],['Collector','Bookmark a discovery',discs.some(d=>d.bookmarked)],['Astronomer','Score 4+ on the quiz',best.get()>=4]] as const
 const btn='px-3 py-1.5 rounded-full text-sm border border-white/15 hover:bg-white/10'
 return <div className="relative h-full w-full">
  {flat?<div className="absolute inset-0 overflow-auto pt-20 pb-24 px-6 grid gap-4 grid-cols-[repeat(auto-fill,minmax(160px,1fr))] content-start">{BODIES.map(b=><button key={b.id} onClick={()=>select(b)} className="glass p-4 text-left"><div className="w-10 h-10 rounded-full mb-2" style={{background:b.color}}/>{b.name}</button>)}</div>
   :<Suspense fallback={null}><Scene sel={sel} onSelect={select} quality={pf.quality} reduced={reduced} auto={view==='landing'} resetKey={rk}/></Suspense>}
  <header className="absolute top-0 inset-x-0 p-4 flex flex-wrap items-center gap-2 justify-between pointer-events-none">
   <span className="logo text-lg pointer-events-auto">COSMOVERSE</span>
   <nav className="flex flex-wrap gap-2 pointer-events-auto glass px-3 py-2" style={{borderRadius:999}}>
    <button className={btn} onClick={()=>{setView('explore')}}>Solar System</button>
    <button className={btn} onClick={()=>setPanel('learn')}>Learn</button><button className={btn} onClick={()=>setPanel('quiz')}>Quiz</button><button className={btn} onClick={()=>{refresh();setPanel('lib')}}>Library</button>
    <select aria-label="Quality" className={btn+' bg-transparent'} value={pf.quality} onChange={e=>upd({quality:e.target.value as Prefs['quality']})}>{(['low','med','high'] as const).map(q=><option key={q} value={q} className="text-black">Quality: {q}</option>)}</select>
    {gl&&<button className={btn} onClick={()=>upd({flat:!pf.flat})}>{pf.flat?'3D view':'2D view'}</button>}
   </nav></header>
  <AnimatePresence>{view==='landing'&&<motion.div key="l" exit={{opacity:0}} className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
   <motion.h1 initial={{opacity:0,letterSpacing:'.8em'}} animate={{opacity:1,letterSpacing:'.2em'}} transition={{duration:reduced?0:2.2}} className="logo text-4xl md:text-7xl" style={{textShadow:'0 0 40px #4f7cff'}}>COSMOVERSE</motion.h1>
   <p className="mt-4 max-w-md opacity-80">Fly through the Solar System, open a world, and keep what you discover.</p>
   <div className="mt-6 flex flex-wrap gap-2 justify-center pointer-events-auto"><button onClick={()=>setView('explore')} className="px-6 py-3 rounded-full bg-sky-500/30 border border-sky-300/50 hover:bg-sky-500/50">Begin exploring</button>
    {['earth','jupiter','saturn'].map(id=>{const b=BODIES.find(x=>x.id===id)!;return <button key={id} className={btn} onClick={()=>select(b)}>Visit {b.name}</button>})}</div></motion.div>}</AnimatePresence>
  {view==='explore'&&<div className="absolute bottom-3 inset-x-0 flex justify-center px-2"><div className="glass px-2 py-2 flex gap-1 overflow-x-auto max-w-full">
   {BODIES.map(b=><button key={b.id} onClick={()=>select(b)} className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${sel?.id===b.id?'bg-sky-500/40':'hover:bg-white/10'}`}>{b.name}</button>)}
   <button className="px-3 py-1 rounded-full text-sm hover:bg-white/10" onClick={()=>{setSel(null);setRk(k=>k+1)}}>Reset</button></div></div>}
  <AnimatePresence>{sel&&<motion.aside key={sel.id} initial={{x:60,opacity:0}} animate={{x:0,opacity:1}} exit={{x:60,opacity:0}} className="glass absolute right-3 top-20 w-[min(22rem,calc(100%-1.5rem))] max-h-[65%] overflow-auto p-5">
   <div className="flex justify-between items-start"><h2 className="logo text-xl">{sel.name}</h2><button aria-label="Close" onClick={()=>setSel(null)}>✕</button></div>
   <p className="mt-3 text-sm leading-relaxed opacity-90">{sel.fact}</p>
   <dl className="grid grid-cols-2 gap-2 mt-4 text-sm">{([['Diameter',sel.diam],['Distance from Sun',sel.dist],['Year length',sel.year],['Moons',sel.moons]] as const).map(([k,v])=><div key={k} className="rounded-lg bg-white/5 p-2"><dt className="text-xs opacity-60">{k}</dt><dd>{v}</dd></div>)}</dl>
   <button onClick={()=>bm(sel)} className={btn+' mt-4'}>{marked(sel)?'Remove bookmark':'Save to library'}</button>
   <p className="mt-3 text-xs opacity-50">Sizes and orbits are illustrative, not to scale. Planet surfaces are generated textures.</p></motion.aside>}</AnimatePresence>
  <AnimatePresence>{panel&&<motion.div key="p" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="absolute inset-0 bg-black/50 flex items-center justify-center p-4" onClick={()=>setPanel(null)}>
   <div className="glass p-6 w-full max-w-lg max-h-[85%] overflow-auto" onClick={e=>e.stopPropagation()}>
    <div className="flex justify-between mb-4"><h2 className="logo">{panel==='quiz'?'ASTRONOMY QUIZ':panel==='learn'?'LEARNING CENTRE':'DISCOVERY LIBRARY'}</h2><button aria-label="Close" onClick={()=>setPanel(null)}>✕</button></div>
    {panel==='quiz'&&<Quiz/>}
    {panel==='learn'&&<dl className="grid gap-3">{TERMS.map(([t,d])=><div key={t}><dt className="font-semibold">{t}</dt><dd className="text-sm opacity-80">{d}</dd></div>)}</dl>}
    {panel==='lib'&&<div><h3 className="text-sm opacity-60 mb-1">Achievements</h3><ul className="mb-4 text-sm">{ach.map(([n,d,ok])=><li key={n}>{ok?'🏆':'🔒'} {n}: {d}</li>)}</ul>
     <h3 className="text-sm opacity-60 mb-1">History and bookmarks</h3>{discs.length===0?<p className="text-sm opacity-70">Nothing yet. Select a planet to start your history.</p>:<ul className="grid gap-1">{[...discs].sort((a,b)=>b.ts-a.ts).map(d=><li key={d.id} className="flex justify-between text-sm"><button onClick={()=>{select(BODIES.find(b=>b.id===d.id)!);setPanel(null)}}>{d.bookmarked?'★ ':''}{d.name}</button><span className="opacity-50">{new Date(d.ts).toLocaleDateString()} <button aria-label="Delete" onClick={()=>remove(d.id).then(refresh)}>✕</button></span></li>)}</ul>}</div>}
   </div></motion.div>}</AnimatePresence>
 </div>}
