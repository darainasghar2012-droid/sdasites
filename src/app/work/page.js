"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  { name:"YourLimo.ca", category:"Luxury Websites", kind:"Luxury transportation", url:"https://yourlimo.ca", dark:false },
  { name:"Niagara Black Limousine", category:"Luxury Websites", kind:"Limousine booking experience", image:"/niagara-limousine-preview.png", dark:true },
  { name:"1954 Bourbon & Smoke", category:"Business Websites", kind:"Hospitality", url:"https://1954-bourbon-smoke.base44.app", dark:true },
];

export default function Work() {
  const [filter,setFilter] = useState("All Projects");
  const filters=["All Projects","Business Websites","Luxury Websites","Service Businesses","Other Projects"];
  const visible=projects.filter((p)=>filter==="All Projects"||p.category===filter);
  return (
    <main className="page">
      <section className="page-hero"><div className="container"><p className="eyebrow">Our Work</p><h1>Designed With Purpose. Built To Perform.</h1><p className="body-copy">Explore a selection of websites and digital experiences created by SDASites.</p></div></section>
      <section className="section"><div className="container">
        <div className="filter-bar" aria-label="Portfolio categories">{filters.map((item)=><button key={item} type="button" className={filter===item?"active":""} onClick={()=>setFilter(item)}>{item}</button>)}</div>
        {visible.length ? <div className="portfolio-grid">{visible.map((project)=><article className="portfolio-item" key={project.name}>
          <div className={`portfolio-media ${project.image ? "screenshot-media" : ""}`}>
            {project.image ? (
              <Image src={project.image} alt={`${project.name} website booking page preview`} fill sizes="(max-width: 900px) 100vw, 60vw" className="portfolio-screenshot" />
            ) : (
              <div className={`preview-window ${project.dark?"dark":""}`}><div className="preview-logo">{project.name}</div><div className="preview-title">{project.name==="YourLimo.ca"?"Arrive with distinction.":"Bourbon & Smoke"}</div></div>
            )}
          </div>
          <div className="portfolio-meta"><div><p>{project.kind}</p><h2>{project.name}</h2></div>{project.url&&<a href={project.url} target="_blank" rel="noreferrer">Visit Website ↗</a>}</div>
        </article>)}</div> : <div className="empty-state"><p className="eyebrow" style={{justifyContent:"center"}}>Portfolio</p><h2>No projects in this category yet.</h2><p className="body-copy">More work will appear here as the portfolio grows.</p></div>}
      </div></section>
    </main>
  );
}
