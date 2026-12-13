import {rm} from "node:fs/promises";
for(const path of ["dist",".astro",".vercel/output","public/pagefind"]) await rm(path,{recursive:true,force:true});
console.log("Removed project build caches.");
