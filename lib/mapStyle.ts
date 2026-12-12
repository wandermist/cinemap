import type { StyleSpecification } from "maplibre-gl";
const name=["coalesce",["get","name:en"],["get","name"]] as any;
const F=["Noto Sans Regular"], FB=["Noto Sans Bold"], FI=["Noto Sans Italic"];
// Vintage Pacific Northwest atlas style, drawn on MapTiler's OpenMapTiles vector tiles.
export function buildStyle(key:string):StyleSpecification{
  return {version:8,
  glyphs:`https://api.maptiler.com/fonts/{fontstack}/{range}.pbf?key=${key}`,
  sources:{
    omt:{type:"vector",url:`https://api.maptiler.com/tiles/v3/tiles.json?key=${key}`},
    dem:{type:"raster-dem",url:`https://api.maptiler.com/tiles/terrain-rgb-v2/tiles.json?key=${key}`,tileSize:256},
  },
  layers:[
   {id:"bg",type:"background",paint:{"background-color":"#d8ccae"}},
   {id:"wood",type:"fill",source:"omt","source-layer":"landcover",filter:["in","class","wood","forest"],paint:{"fill-color":"#9fa57c","fill-opacity":.65}},
   {id:"grass",type:"fill",source:"omt","source-layer":"landcover",filter:["in","class","grass","farmland"],paint:{"fill-color":"#c4c096","fill-opacity":.55}},
   {id:"ice",type:"fill",source:"omt","source-layer":"landcover",filter:["in","class","ice","snow"],paint:{"fill-color":"#ebe6d8"}},
   {id:"hills",type:"hillshade",source:"dem",paint:{"hillshade-exaggeration":.45,"hillshade-shadow-color":"#4a3a2c","hillshade-highlight-color":"#f3ead6","hillshade-accent-color":"#6b5a46"}},
   {id:"water",type:"fill",source:"omt","source-layer":"water",paint:{"fill-color":"#7f8e86"}},
   {id:"waterway",type:"line",source:"omt","source-layer":"waterway",minzoom:5,paint:{"line-color":"#7f8e86","line-width":.8}},
   {id:"bound-state",type:"line",source:"omt","source-layer":"boundary",minzoom:4,filter:["==","admin_level",4],paint:{"line-color":"#8c7b66","line-width":.6,"line-dasharray":[3,3],"line-opacity":.7}},
   {id:"bound-country",type:"line",source:"omt","source-layer":"boundary",filter:["all",["==","admin_level",2],["!=","maritime",1]],paint:{"line-color":"#6b5a46","line-width":1,"line-opacity":.8}},
   {id:"water-label",type:"symbol",source:"omt","source-layer":"water_name",layout:{"text-field":name,"text-font":FI,"text-size":12,"text-letter-spacing":.15},paint:{"text-color":"#eef0e6","text-halo-color":"#7f8e86","text-halo-width":1}},
   {id:"state-label",type:"symbol",source:"omt","source-layer":"place",minzoom:4,maxzoom:8,filter:["==","class","state"],layout:{"text-field":name,"text-font":F,"text-size":11,"text-transform":"uppercase","text-letter-spacing":.2},paint:{"text-color":"#7a6a58","text-halo-color":"#d8ccae","text-halo-width":1.2}},
   {id:"city-label",type:"symbol",source:"omt","source-layer":"place",minzoom:5,filter:["in","class","city","town"],layout:{"text-field":name,"text-font":F,"text-size":["interpolate",["linear"],["zoom"],5,10,10,14]},paint:{"text-color":"#4a3426","text-halo-color":"#e8dcc0","text-halo-width":1.4}},
   {id:"country-label",type:"symbol",source:"omt","source-layer":"place",maxzoom:7,filter:["==","class","country"],layout:{"text-field":name,"text-font":FB,"text-size":["interpolate",["linear"],["zoom"],1,10,5,16],"text-transform":"uppercase","text-letter-spacing":.18},paint:{"text-color":"#3a2a1f","text-halo-color":"#d8ccae","text-halo-width":1.5}},
  ]};
}
