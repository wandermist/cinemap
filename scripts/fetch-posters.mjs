// Fills poster_path in data/productions.json from TMDB. Needs TMDB_API_KEY (v3 key) in env. Run: TMDB_API_KEY=... npm run posters
import fs from "node:fs";
const key=process.env.TMDB_API_KEY; if(!key){console.error("Set TMDB_API_KEY");process.exit(1);}
const file="data/productions.json"; const data=JSON.parse(fs.readFileSync(file,"utf8"));
for(const p of data){ if(p.poster_path)continue;
  const tv=p.production_type!=="film"; const yr=tv?"first_air_date_year":"year";
  const r=await fetch(`https://api.themoviedb.org/3/search/${tv?"tv":"movie"}?api_key=${key}&query=${encodeURIComponent(p.tmdb_query)}&${yr}=${p.release_year}`).then(r=>r.json());
  const hit=r.results?.find(x=>x.poster_path); if(hit){p.poster_path=hit.poster_path;p.tmdb_id=hit.id;console.log("ok",p.title,hit.poster_path);} else console.warn("no match",p.title); }
fs.writeFileSync(file,JSON.stringify(data,null,1));
