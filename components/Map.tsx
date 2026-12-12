"use client";
import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { buildStyle } from "@/lib/mapStyle";
import type { Pin } from "@/lib/types";
export interface Bounds { west:number; south:number; east:number; north:number }

const toGeo=(pins:Pin[]):GeoJSON.FeatureCollection=>({type:"FeatureCollection",features:pins.map(p=>({type:"Feature",
  geometry:{type:"Point",coordinates:[p.setting.longitude,p.setting.latitude]},
  properties:{key:p.key,title:p.production.title,fictional:p.setting.is_fictional,primary:p.primary}}))});

export default function MapView({pins,selected,onSelect,onBounds,focus}:{pins:Pin[];selected:string|null;onSelect:(k:string)=>void;onBounds:(b:Bounds)=>void;focus:Pin|null}){
  const el=useRef<HTMLDivElement>(null); const map=useRef<maplibregl.Map|null>(null);
  const cb=useRef({onSelect,onBounds}); cb.current={onSelect,onBounds};
  const latest=useRef(pins); latest.current=pins;
  const [state,setState]=useState<"loading"|"ready"|"nokey"|"error">("loading");
  const key=process.env.NEXT_PUBLIC_MAPTILER_API_KEY;

  useEffect(()=>{
    if(!key){setState("nokey");return;}
    if(!el.current)return;
    const m=new maplibregl.Map({container:el.current,style:buildStyle(key),center:[-40,35],zoom:2,minZoom:1.5,maxZoom:14,attributionControl:false,dragRotate:false});
    map.current=m;
    m.addControl(new maplibregl.NavigationControl({showCompass:false}),"bottom-right");
    m.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:'© MapTiler © OpenStreetMap contributors'}),"bottom-left");
    m.touchZoomRotate.disableRotation();
    m.on("load",()=>{
      m.addSource("pins",{type:"geojson",data:toGeo(latest.current),cluster:true,clusterRadius:48,clusterMaxZoom:9});
      m.addLayer({id:"clusters",type:"circle",source:"pins",filter:["has","point_count"],paint:{"circle-color":"#4a3426","circle-opacity":.92,"circle-stroke-color":"#efe4cf","circle-stroke-width":2,
        "circle-radius":["step",["get","point_count"],16,5,20,10,25]}});
      m.addLayer({id:"cluster-count",type:"symbol",source:"pins",filter:["has","point_count"],layout:{"text-field":["get","point_count_abbreviated"],"text-font":["Noto Sans Bold"],"text-size":13,"text-allow-overlap":true},paint:{"text-color":"#efe4cf"}});
      m.addLayer({id:"pin-halo",type:"circle",source:"pins",filter:["==",["get","key"],""],paint:{"circle-radius":17,"circle-color":"#efe4cf","circle-opacity":.35,"circle-blur":.6}});
      m.addLayer({id:"pin",type:"circle",source:"pins",filter:["!",["has","point_count"]],paint:{
        "circle-radius":["case",["get","primary"],9,7],
        "circle-color":["case",["get","fictional"],"#d8ccae",["get","primary"],"#3d4a37","#7a7a4f"],
        "circle-stroke-width":["case",["get","fictional"],3,2],
        "circle-stroke-color":["case",["get","fictional"],"#3d4a37","#efe4cf"]}});
      m.on("click","clusters",async e=>{
        const f=m.queryRenderedFeatures(e.point,{layers:["clusters"]})[0]; if(!f)return;
        const src=m.getSource("pins") as maplibregl.GeoJSONSource;
        const z=await src.getClusterExpansionZoom(f.properties!.cluster_id);
        m.easeTo({center:(f.geometry as GeoJSON.Point).coordinates as [number,number],zoom:z+.5,duration:700});});
      m.on("click","pin",e=>{const k=e.features?.[0]?.properties?.key; if(k)cb.current.onSelect(k);});
      for(const l of ["clusters","pin"]){m.on("mouseenter",l,()=>m.getCanvas().style.cursor="pointer");m.on("mouseleave",l,()=>m.getCanvas().style.cursor="");}
      setState("ready"); emit();
    });
    const emit=()=>{const b=m.getBounds();cb.current.onBounds({west:b.getWest(),south:b.getSouth(),east:b.getEast(),north:b.getNorth()});};
    m.on("moveend",emit);
    m.on("error",e=>{const s=(e as any).error?.status; if(s===401||s===403)setState("error");});
    return ()=>{m.remove();map.current=null;};
  },[key]);

  useEffect(()=>{const m=map.current; if(state!=="ready"||!m)return;
    (m.getSource("pins") as maplibregl.GeoJSONSource)?.setData(toGeo(pins));},[pins,state]);
  useEffect(()=>{const m=map.current; if(state!=="ready"||!m)return; m.setFilter("pin-halo",["==",["get","key"],selected??""]);},[selected,state]);
  useEffect(()=>{const m=map.current; if(!focus||!m||state!=="ready")return;
    m.flyTo({center:[focus.setting.longitude,focus.setting.latitude],zoom:Math.max(m.getZoom(),5.5),duration:1400,essential:true});},[focus,state]);

  return (<div className="absolute inset-0">
    <div ref={el} className="absolute inset-0"/>
    {state==="ready"&&<><div className="vignette"/><div className="fog"/></>}
    {state!=="ready"&&<div className="absolute inset-0 grid place-items-center p-6 z-10"><div className="paper max-w-md p-6 font-serif text-xl leading-snug">
      {state==="loading"&&"Unrolling the atlas…"}
      {state==="nokey"&&<>The map needs a MapTiler key. Copy <code className="font-sans text-sm">.env.example</code> to <code className="font-sans text-sm">.env.local</code>, set <code className="font-sans text-sm">NEXT_PUBLIC_MAPTILER_API_KEY</code>, and restart the dev server.</>}
      {state==="error"&&"MapTiler rejected the key. Check it and its allowed origins (include http://localhost:3000)."}</div></div>}
  </div>);
}
