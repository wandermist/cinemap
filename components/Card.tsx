"use client";
import type { Pin } from "@/lib/types";
import { posterUrl } from "@/lib/data";
export default function Card({pin,onClose}:{pin:Pin;onClose:()=>void}){
  const {production:p,setting:s}=pin; const img=posterUrl(p);
  return (<aside className="paper grain rise absolute z-20 bottom-3 left-3 right-3 md:left-auto md:right-4 md:top-24 md:bottom-4 md:w-[380px] overflow-y-auto rounded-2xl" role="dialog" aria-label={p.title}>
    <button onClick={onClose} aria-label="Close" className="absolute right-4 top-2 z-10 text-2xl text-coffee hover:text-forest transition-colors">×</button>
    <div className="flex gap-4 p-4">
      <div className="w-28 shrink-0 aspect-[2/3] bg-coffee/90 text-parchment grid place-items-center p-2 text-center font-serif text-lg leading-tight border border-coffee">
        {img?<img src={img} alt={`${p.title} poster`} className="w-full h-full object-cover"/>:p.title}</div>
      <div className="pt-1 pr-5"><p className="text-[11px] uppercase tracking-[.18em] text-olive">{p.production_type} · {p.release_year}</p>
        <h2 className="font-serif text-3xl font-bold leading-none mt-1">{p.title}</h2>
        <p className="text-sm mt-2 text-coffee">{p.genres.join(" · ")}</p></div></div>
    <div className="px-4 pb-4 text-sm space-y-3">
      <p className="leading-relaxed">{p.description}</p>
      <div className="border-t border-coffee/30 pt-3"><p className="text-[11px] uppercase tracking-[.18em] text-olive">Setting</p>
        <p className="font-serif text-xl">{s.place_name}</p><p className="text-coffee">{s.region}, {s.country}</p>
        <span className={`inline-block mt-1 px-2 py-0.5 text-[11px] uppercase tracking-wider border ${s.is_fictional?"border-dashed border-forest text-forest":"border-coffee text-coffee"}`}>{s.is_fictional?"Fictional place":"Real place"}</span>
        <p className="mt-2 leading-relaxed">{s.setting_description}</p>
        <a href={s.source_url} target="_blank" rel="noreferrer" className="text-forest underline text-xs">Source</a></div>
    </div></aside>);
}
