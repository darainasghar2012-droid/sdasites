import Image from "next/image";
import Link from "next/link";

export const metadata={title:"About SDASites",description:"Learn about the vision and thoughtful approach behind SDASites, an independent digital design and development studio."};

export default function About(){
 return <main className="page">
  <section className="page-hero"><div className="container"><p className="eyebrow">About</p><h1>Behind Every Great Digital Experience Is A Thoughtful Approach.</h1></div></section>
  <section className="section"><div className="container portrait-grid">
   <div className="portrait-placeholder">
    <Image src="/darain-portrait.png" alt="Portrait of the SDASites founder" width={768} height={768} sizes="(max-width: 900px) 100vw, 40vw" className="portrait-photo" priority />
    <div className="portrait-caption"><span className="portrait-caption-mark">S</span><span><b>FOUNDER</b><small>SDASITES · DIGITAL STUDIO</small></span></div>
   </div>
   <div><p className="eyebrow">The Vision</p><h2>Purpose over unnecessary complexity.</h2><p className="body-copy">SDASites was created with a simple vision: to help businesses establish a stronger digital presence through thoughtful design, modern development, and innovative technology.</p><p className="body-copy">The approach begins with listening. Each project considers the people behind the business, the audience it serves, and the role the website needs to play. The result is a digital experience with a clear purpose rather than a generic collection of screens.</p><Link href="/contact" className="text-link">Start a conversation <span>↗</span></Link></div>
  </div></section>
  <section className="section" style={{background:"var(--off)"}}><div className="container"><p className="eyebrow">Our Approach</p><div className="values-grid">
   {[
    ["01","Creativity","Visual direction that remains connected to the brand and its message."],
    ["02","Functionality","Clear navigation and considered interactions across every device."],
    ["03","Quality","Careful implementation, responsive testing, and attention to detail."]
   ].map(([n,t,d])=><div className="value" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
  </div></div></section>
 </main>
}
