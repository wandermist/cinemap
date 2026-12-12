"use client";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { pins, applyFilters, emptyFilters, productions } from "@/lib/data";
import TopBar from "@/components/TopBar";
import Card from "@/components/Card";
import type { Filters } from "@/lib/types";
import type { Bounds } from "@/components/Map";
const MapView = dynamic(()=>import("@/components/Map"),{ssr:false});
export default function Home(){
  const [q,setQ]=useState(""); const [f,setF]=useState<Filters>(emptyFilters);
  const [sel,setSel]=useState<string|null>(null); const [about,setAbout]=useState(false);
  const [bounds,setBounds]=useState<Bounds|null>(null);
  const filtered=useMemo(()=>applyFilters(pins,f,q),[f,q]);
  const inView=useMemo(()=>bounds?filtered.filter(p=>(p.setting.latitude>=bounds.south&&p.setting.latitude<=bounds.north&&(bounds.west<=bounds.east?p.setting.longitude>=bounds.west&&p.setting.longitude<=bounds.east:p.setting.longitude>=bounds.west||p.setting.longitude<=bounds.east))):filtered,[filtered,bounds]);
  const selected=pins.find(p=>p.key===sel)??null;
  const onSelect=useCallback((k:string)=>setSel(k),[]);
  const onBounds=useCallback((b:Bounds)=>setBounds(b),[]);
  const first=q&&filtered.length?filtered[0]:null;
  return (<main className="relative h-screen w-screen overflow-hidden">
    <MapView pins={filtered} selected={sel} onSelect={onSelect} onBounds={onBounds} focus={selected??first}/>
    <TopBar q={q} setQ={setQ} f={f} setF={setF} count={inView.length} onAbout={()=>setAbout(true)} onExplore={()=>{setSel(null);setAbout(false);setQ("");setF(emptyFilters);}}/>
    {filtered.length===0&&<div className="absolute z-10 left-1/2 top-1/2 -translate-x-1/2 paper p-5 font-serif text-xl">No productions match. Try clearing a filter.</div>}
    {selected&&<Card pin={selected} onClose={()=>setSel(null)}/>}
    {about&&<div className="absolute inset-0 z-40 grid place-items-center bg-espresso/55 backdrop-blur-sm p-4" onClick={()=>setAbout(false)}>
      <div className="paper grain rise relative max-w-lg p-7 rounded-2xl" onClick={e=>e.stopPropagation()}>
        <h2 className="font-serif text-4xl font-bold">About CineMap</h2>
        <p className="mt-3 leading-relaxed">CineMap charts where stories take place, not where cameras stood. Each production has one primary setting, plus a second only when the narrative genuinely needs one. Fictional towns are drawn with a dashed pin and placed in their real-world region; those pins are approximate.</p>
        <p className="mt-3 text-sm text-coffee">{productions.length} productions in this first volume. Posters appear once a TMDB key is configured; this product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        <button onClick={()=>setAbout(false)} className="mt-4 underline text-forest">Close</button></div></div>}
    <div className="glass-soft absolute z-20 bottom-3 left-3 hidden md:flex gap-4 px-4 py-2 rounded-md text-[11px] uppercase tracking-widest text-beige/90 mb-6">
      <span className="flex items-center gap-2"><i className="inline-block w-3 h-3 rounded-full bg-forest border-2 border-cream"/>Real</span>
      <span className="flex items-center gap-2"><i className="inline-block w-3 h-3 rounded-full bg-beige border-[3px] border-forest"/>Fictional</span>
      <span className="flex items-center gap-2"><i className="inline-block w-3 h-3 rounded-full bg-olive border-2 border-cream"/>Second setting</span></div>
  </main>);
}
