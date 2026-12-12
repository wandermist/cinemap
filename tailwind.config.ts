import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{extend:{colors:{espresso:"#1f1712",coffee:"#4a3426",parchment:"#efe4cf",cream:"#f6eedc",forest:"#3d4a37",olive:"#7a7a4f",warm:"#8c8174",beige:"#d9c8a6"},
 fontFamily:{serif:["'Cormorant Garamond'","Georgia","serif"],sans:["'Work Sans'","system-ui","sans-serif"]}}},plugins:[]} satisfies Config;
