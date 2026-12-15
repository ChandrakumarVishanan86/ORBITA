import {useEffect,useMemo,useRef} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {OrbitControls,Stars,Html} from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import {BODIES,Body} from './data'
const POS:Record<string,THREE.Vector3>=Object.fromEntries(BODIES.map(b=>[b.id,new THREE.Vector3()]))
const SEG={low:24,med:48,high:80},STARS={low:1500,med:4000,high:9000},DPR={low:[1,1],med:[1,1.5],high:[1,2]} as const
function tex(c:string){const k=document.createElement('canvas');k.width=256;k.height=128;const x=k.getContext('2d')!;x.fillStyle=c;x.fillRect(0,0,256,128)
 for(let i=0;i<160;i++){x.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${Math.random()*.14})`;x.fillRect(0,Math.random()*128,256,2+Math.random()*10)}
 const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;return t}
type P={sel:Body|null;onSelect:(b:Body)=>void;quality:'low'|'med'|'high';reduced:boolean;auto:boolean;resetKey:number}
function Planet({b,sel,onSelect,seg,k}:{b:Body;sel:boolean;onSelect:(b:Body)=>void;seg:number;k:number}){
 const g=useRef<THREE.Group>(null!),m=useRef<THREE.Mesh>(null!),ang=useRef(BODIES.indexOf(b)*1.7)
 const t=useMemo(()=>tex(b.color),[b.color])
 useFrame((_,dt)=>{ang.current+=dt*b.speed*k;g.current.position.set(Math.cos(ang.current)*b.d,0,Math.sin(ang.current)*b.d);m.current.rotation.y+=dt*.3;POS[b.id].copy(g.current.position)})
 return <>
  {b.d>0&&<mesh rotation-x={Math.PI/2}><ringGeometry args={[b.d-.02,b.d+.02,128]}/><meshBasicMaterial color="#7788bb" transparent opacity={.22} side={THREE.DoubleSide}/></mesh>}
  <group ref={g}>
   <mesh ref={m} onClick={e=>{e.stopPropagation();onSelect(b)}} onPointerOver={()=>document.body.style.cursor='pointer'} onPointerOut={()=>document.body.style.cursor=''}>
    <sphereGeometry args={[b.r,seg,seg]}/>
    {b.id==='sun'?<meshBasicMaterial map={t}/>:<meshStandardMaterial map={t} roughness={.9}/>}
   </mesh>
   {b.ring&&<mesh rotation-x={Math.PI/2.4}><ringGeometry args={[b.r*1.4,b.r*2.3,seg]}/><meshBasicMaterial color="#cdbb8a" transparent opacity={.55} side={THREE.DoubleSide}/></mesh>}
   <Html center position={[0,b.r+.7,0]} style={{pointerEvents:'none'}}><span style={{fontSize:11,color:sel?'#7dd3fc':'#cbd5ff',textShadow:'0 0 6px #000'}}>{b.name}</span></Html>
  </group></>}
function Rig({sel,ctl,rk,reduced}:{sel:Body|null;ctl:React.MutableRefObject<any>;rk:number;reduced:boolean}){
 const {camera}=useThree(),tgt=useRef(new THREE.Vector3()),fly=useRef(0)
 useEffect(()=>{fly.current=1.6},[sel])
 useEffect(()=>{if(rk>0)gsap.to(camera.position,{x:0,y:22,z:38,duration:reduced?0:2,ease:'power2.inOut'})},[rk])
 useFrame((_,dt)=>{const c=ctl.current;if(!c)return
  tgt.current.lerp(sel?POS[sel.id]:new THREE.Vector3(),.08);c.target.copy(tgt.current)
  if(sel&&fly.current>0){fly.current-=dt;const o=camera.position.clone().sub(c.target);o.setLength(THREE.MathUtils.lerp(o.length(),sel.r*4+2,.06));camera.position.copy(c.target).add(o)}
  c.update()})
 return null}
export default function Scene({sel,onSelect,quality,reduced,auto,resetKey}:P){
 const ctl=useRef<any>(null),seg=SEG[quality]
 return <Canvas dpr={[...DPR[quality]]} camera={{position:[0,22,38],fov:50}} style={{position:'absolute',inset:0}} onPointerMissed={()=>{}}>
  <color attach="background" args={['#02030a']}/>
  <ambientLight intensity={.25}/><pointLight position={[0,0,0]} intensity={900} decay={1.2} color="#fff1d6"/>
  <Stars radius={150} depth={60} count={STARS[quality]} factor={4} fade speed={reduced?0:1}/>
  {BODIES.map(b=><Planet key={b.id} b={b} sel={sel?.id===b.id} onSelect={onSelect} seg={seg} k={reduced?.15:1}/>)}
  <OrbitControls ref={ctl} enableDamping makeDefault minDistance={2} maxDistance={90} autoRotate={auto&&!sel&&!reduced} autoRotateSpeed={.5}/>
  <Rig sel={sel} ctl={ctl} rk={resetKey} reduced={reduced}/>
 </Canvas>}
