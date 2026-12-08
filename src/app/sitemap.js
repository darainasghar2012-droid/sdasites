export default function sitemap(){
 const base="https://www.sdasites.ca";
 return ["","/work","/services","/about","/process","/contact"].map((path)=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:path?"monthly":"weekly",priority:path?0.8:1}));
}
