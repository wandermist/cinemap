import raw from "@/data/productions.json";
import type { Production, Pin, Filters } from "./types";
export const productions = raw as Production[];
export const pins: Pin[] = productions.flatMap(p => p.settings.map((s,i)=>({key:`${p.id}:${i}`,production:p,setting:s,primary:i===0})));
const uniq = (a:string[]) => Array.from(new Set(a)).sort();
export const options = {
  decades: uniq(productions.map(p=>`${Math.floor(p.release_year/10)*10}s`)),
  genres: uniq(productions.flatMap(p=>p.genres)),
  types: ["film","series","miniseries"],
  countries: uniq(pins.map(p=>p.setting.country)),
};
export const emptyFilters: Filters = {decade:"",genre:"",type:"",country:""};
export function applyFilters(list:Pin[], f:Filters, q:string){
  const s=q.trim().toLowerCase();
  return list.filter(({production:p,setting:st})=>
    (!f.decade||`${Math.floor(p.release_year/10)*10}s`===f.decade)&&(!f.genre||p.genres.includes(f.genre))&&
    (!f.type||p.production_type===f.type)&&(!f.country||st.country===f.country)&&
    (!s||[p.title,st.place_name,st.region,st.country,...p.genres].some(x=>x.toLowerCase().includes(s))));
}
export const posterUrl=(p:Production)=>p.poster_path?`https://image.tmdb.org/t/p/w500${p.poster_path}`:null;
