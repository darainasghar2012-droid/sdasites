import Link from "next/link";

export const metadata={title:"Website Design & Development Services",description:"Explore SDASites website design, development, AI-powered website solutions, redesign, and SEO services."};

const services=[
 {id:"design",n:"01",title:"Website Design & Development",copy:"Custom websites combine clear communication with a visual system made specifically for your business. We consider layout, navigation, content hierarchy, and conversion paths from the beginning.",features:["Custom page layouts","Professional visual design","Responsive development","Modern user experiences","Navigation and functionality","Contact forms","Business-focused structure"]},
 {id:"ai",n:"02",title:"AI-Powered Websites",copy:"Where practical, AI-assisted features can create more useful digital experiences. Every integration is considered for the visitor and the business, with automation and privacy in mind.",features:["Intelligent interactions","AI-assisted tools","Workflow automation","Modern integrations","Improved customer support","Implementation planning"]},
 {id:"redesign",n:"03",title:"Website Redesign",copy:"A redesign gives an existing website a clear visual and functional direction. The focus is on improving usability, mobile behavior, speed, content organization, and visual consistency.",features:["Modern visual identity","Improved navigation","Better mobile experience","Updated layouts","Performance improvements","Clearer content hierarchy"]},
 {id:"seo",n:"04",title:"Search Engine Optimization",copy:"SEO begins with a technically sound, understandable website. We build search-conscious pages with clean structure, useful metadata, accessible content, and indexable fundamentals.",features:["Search-friendly structure","Metadata optimization","Technical SEO foundations","Image optimization","Semantic headings","Local SEO foundations"]},
];

export default function Services(){
 return <main className="page">
  <section className="page-hero"><div className="container"><p className="eyebrow">Services</p><h1>Digital Solutions Designed Around Your Business.</h1><p className="body-copy">Professional website design and web development shaped around how your organization works and how people use your digital experience.</p></div></section>
  {services.map((service,index)=><section id={service.id} className={`service-detail ${index%2?"alt":""}`} key={service.id}><div className="container service-detail-grid">
   <div><span className="service-number">{service.n}</span><h2>{service.title}</h2><Link href="/contact" className="text-link">Discuss this service <span>↗</span></Link></div>
   <div><p className="body-copy">{service.copy}</p><div className="feature-list">{service.features.map((feature)=><div className="feature" key={feature}>{feature}</div>)}</div></div>
  </div></section>)}
  <section className="section"><div className="container faq-grid"><div><p className="eyebrow">Frequently Asked</p><h2>Common Questions.</h2></div><div className="faq">
   <details open><summary>What does a website design project include?</summary><p>Scope varies by project, but typically includes visual direction, page layouts, responsive development, content structure, testing, and launch preparation.</p></details>
   <details><summary>How is pricing determined?</summary><p>Project pricing depends on scope, pages, content, integrations, and technical requirements. We provide a clear proposal after discovery.</p></details>
   <details><summary>How long does a website take?</summary><p>Timelines depend on project scope and content readiness. Timing is agreed clearly before work begins.</p></details>
   <details><summary>Can revisions be included?</summary><p>Yes. Revision stages and feedback rounds are established in the project proposal so decisions stay organized.</p></details>
   <details><summary>Do you provide hosting and maintenance?</summary><p>Hosting, deployment, and ongoing maintenance can be discussed as separate requirements based on the needs of the project.</p></details>
   <details><summary>Can you guarantee SEO rankings?</summary><p>No responsible provider can guarantee rankings. SEO work creates a stronger technical and content foundation for search engines and potential customers.</p></details>
  </div></div></section>
 </main>
}
