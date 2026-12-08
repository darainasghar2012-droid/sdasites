export const metadata={title:"Our Process",description:"Discover the clear six-stage process SDASites uses for discovery, strategy, design, development, testing, and launch."};

const stages=[
 ["01","Initial Discovery","Understand the client's business, goals, audience, brand identity, and website requirements."],
 ["02","Planning & Strategy","Establish the website structure, pages, content requirements, and design direction."],
 ["03","Visual Design","Develop layouts, visual identity, typography, colours, and the overall user experience."],
 ["04","Development","Turn the approved design into a functioning, responsive website."],
 ["05","Testing & Optimization","Check responsive layouts, navigation, functionality, accessibility, and performance."],
 ["06","Launch","Prepare the completed website and publish it in a controlled final step."],
];

export default function Process(){
 return <main className="page">
  <section className="page-hero"><div className="container"><p className="eyebrow">Our Process</p><h1>A Clear Process. A Better Experience.</h1><p className="body-copy">A structured approach keeps each website project understandable, organized, and aligned from first conversation to launch.</p></div></section>
  <section className="section"><div className="container timeline">{stages.map(([n,title,copy])=><article className="timeline-item" key={n}><div className="timeline-number">{n}</div><div className="timeline-content"><h2>{title}</h2><p>{copy}</p></div></article>)}</div></section>
 </main>
}