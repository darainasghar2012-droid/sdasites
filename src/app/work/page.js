"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    name: "Niagara Black Limousine",
    category: "Luxury Websites",
    kind: "Limousine booking experience",
    summary: "A composed, conversion-focused booking experience for premium travel.",
    image: "/niagara-limousine-preview-4k.png",
    art: "niagara",
    tags: ["Luxury", "Booking experience", "Responsive"],
  },
  {
    name: "YourLimo.ca",
    category: "Luxury Websites",
    kind: "Luxury transportation",
    summary: "A refined digital presence designed to make every arrival feel considered.",
    url: "https://yourlimo.ca",
    art: "yourlimo",
    tags: ["Transportation", "Lead generation", "Live website"],
  },
  {
    name: "1954 Bourbon & Smoke",
    category: "Business Websites",
    kind: "Hospitality",
    summary: "A bold, atmospheric brand experience for a destination dining concept.",
    url: "https://1954-bourbon-smoke.base44.app",
    art: "bourbon",
    tags: ["Hospitality", "Brand experience", "Live website"],
  },
];

const filters = ["All Projects", "Business Websites", "Luxury Websites", "Service Businesses", "Other Projects"];

function ProjectArtwork({ project, priority }) {
  if (project.image) {
    return (
      <>
        <Image
          src={project.image}
          alt={`${project.name} website booking page`}
          fill
          sizes="(max-width: 900px) 100vw, 75vw"
          priority={priority}
          className="portfolio-screenshot"
        />
        <span className="portfolio-image-label">Booking experience <b>↗</b></span>
      </>
    );
  }

  const isBourbon = project.art === "bourbon";
  return (
    <div className={`project-art project-art-${project.art}`} aria-hidden="true">
      <div className="project-art-window">
        <div className="project-art-bar"><span /><span /><span /><i>{isBourbon ? "1954 BOURBON & SMOKE" : "YOUR LIMO · TORONTO"}</i></div>
        <div className="project-art-body">
          <div className="project-art-brand">{isBourbon ? "1954" : "YourLimo.ca"}</div>
          <p>{isBourbon ? "A NEW KIND OF NIGHT OUT" : "ARRIVE WITH DISTINCTION"}</p>
          <strong>{isBourbon ? <>Made for<br /><em>good evenings.</em></> : <>Travel<br /><em>beautifully.</em></>}</strong>
          <span className="project-art-action">{isBourbon ? "DISCOVER THE EXPERIENCE  ↗" : "PLAN YOUR JOURNEY  ↗"}</span>
        </div>
      </div>
      <span className="project-art-index">{isBourbon ? "HOSPITALITY EXPERIENCE" : "LUXURY TRANSPORT"}</span>
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("All Projects");
  const visible = projects.filter((project) => filter === "All Projects" || project.category === filter);

  return (
    <main className="page">
      <section className="page-hero work-hero">
        <div className="container">
          <p className="eyebrow">Selected work · 2026</p>
          <h1>Digital work<br /><em>with a point of view.</em></h1>
          <div className="work-hero-bottom">
            <p className="body-copy">A closer look at the brands, experiences, and small details built to make a lasting impression.</p>
            <span className="work-count"><b>03</b> PROJECTS &nbsp;·&nbsp; AND GROWING</span>
          </div>
        </div>
      </section>
      <section className="section portfolio-section">
        <div className="container">
          <div className="portfolio-toolbar">
            <div className="filter-bar" aria-label="Portfolio categories">
              {filters.map((item) => (
                <button key={item} type="button" className={filter === item ? "active" : ""} onClick={() => setFilter(item)} aria-pressed={filter === item}>
                  {item}
                </button>
              ))}
            </div>
            <span className="portfolio-result-count">{String(visible.length).padStart(2, "0")} selected projects</span>
          </div>
          {visible.length ? (
            <div className="portfolio-grid">
              {visible.map((project, index) => (
                <article className={`portfolio-item${index === 0 && filter === "All Projects" ? " portfolio-item-featured" : ""}`} key={project.name}>
                  <div className={`portfolio-media portfolio-media-${project.art}`}>
                    <ProjectArtwork project={project} priority={project.image === "/niagara-limousine-preview-4k.png"} />
                    <span className="portfolio-number">0{projects.indexOf(project) + 1}</span>
                  </div>
                  <div className="portfolio-meta">
                    <div className="portfolio-meta-main">
                      <p>{project.kind}</p>
                      <h2>{project.name}</h2>
                      <span className="portfolio-summary">{project.summary}</span>
                      <div className="portfolio-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    </div>
                    {project.url ? (
                      <a className="portfolio-visit" href={project.url} target="_blank" rel="noreferrer">Visit live site <span aria-hidden="true">↗</span></a>
                    ) : (
                      <span className="portfolio-concept">Featured experience</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><p className="eyebrow">Portfolio</p><h2>More projects are on the way.</h2><p className="body-copy">There isn&apos;t a project in this category just yet. Check back soon.</p></div>
          )}
        </div>
      </section>
    </main>
  );
}
