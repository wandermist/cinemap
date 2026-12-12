export type ProductionType = "film" | "series" | "miniseries";
export interface Setting { place_name:string; region:string; country:string; latitude:number; longitude:number; is_fictional:boolean; setting_description:string; source_url:string }
export interface Production { id:string; title:string; release_year:number; production_type:ProductionType; genres:string[]; description:string; poster_path:string|null; tmdb_query:string; settings:Setting[] }
export interface Pin { key:string; production:Production; setting:Setting; primary:boolean }
export interface Filters { decade:string; genre:string; type:string; country:string }
