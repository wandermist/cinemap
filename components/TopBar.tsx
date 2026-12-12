"use client";
import { options } from "@/lib/data";
import type { Filters } from "@/lib/types";
const Sel=({label,value,list,on}:{label:string;value:string;list:string[];on:(v:string)=>void})=>(
  <select aria-label={label} value={value} onChange={e=>on(e.target.value)} className="field text-sm px-3 py-1.5 cursor-pointer">
    <option value="">{label}</option>{list.map(o=><option key={o} value={o}>{o}</option>)}</select>);
export default function TopBar({q,setQ,f,setF,count,onAbout,onExplore}:{q:string;setQ:(s:string)=>void;f:Filters;setF:(f:Filters)=>void;count:number;onAbout:()=>void;onExplore:()=>void}){
  const set=(k:keyof Filters)=>(v:string)=>setF({...f,[k]:v});
  return (<header className="glass rise absolute z-30 top-3 left-3 right-3 rounded-2xl px-5 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-3">
    <div className="font-serif text-3xl font-bold tracking-wide leading-none"><span className="text-amber">◉</span> CineMap<span className="block text-[10px] font-sans font-normal uppercase tracking-[.25em] text-beige/80 mt-1">An atlas of cinematic worlds</span></div>
    <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, place or genre…" aria-label="Search" className="field flex-1 min-w-[180px] px-4 py-2 text-sm placeholder:text-warm"/>
    <nav className="flex gap-4 text-sm uppercase tracking-widest"><button className="navlink" onClick={onExplore}>Explore</button><button className="navlink" onClick={onAbout}>About</button></nav>
    <div className="w-full flex flex-wrap items-center gap-2">
      <Sel label="Decade" value={f.decade} list={options.decades} on={set("decade")}/><Sel label="Genre" value={f.genre} list={options.genres} on={set("genre")}/>
      <Sel label="Type" value={f.type} list={options.types} on={set("type")}/><Sel label="Country" value={f.country} list={options.countries} on={set("country")}/>
      {(f.decade||f.genre||f.type||f.country||q)&&<button onClick={()=>{setF({decade:"",genre:"",type:"",country:""});setQ("");}} className="text-xs underline text-amber hover:text-cream transition-colors">Clear</button>}
      <span className="ml-auto text-xs text-beige/80">{count} in view</span></div></header>);
}
