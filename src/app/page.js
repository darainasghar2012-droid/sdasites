import Link from "next/link";
import Image from "next/image";

const services = [
  ["01", "Web Design & Development", "Custom-designed websites built around your business, audience, and goals."],
  ["02", "AI-Powered Websites", "Modern experiences enhanced by intelligent features and practical automation."],
  ["03", "Website Redesign", "A clearer, faster, and more responsive experience for an outdated website."],
  ["04", "Search Engine Optimization", "Search-conscious structure, metadata, content, and technical foundations."],
];

export const metadata = {
  title: "Professional Website Design & Development",
  description: "SDASites creates modern business websites, responsive web experiences, website redesigns, AI-powered solutions, and SEO foundations.",
};

export default function Home() {
  return (
    <main id="top" className="page">
      <section className="hero">
        <div className="hero-orbit" aria-hidden="true" />
        <div className="hero-inner">
          <p className="eyebrow reveal">Independent digital design & development studio</p>
          <h1 className="reveal reveal-delay">Digital Experiences.<br />Built To Move<br /><em>Businesses Forward.</em></h1>
          <p className="hero-copy reveal reveal-delay">We design and develop modern websites that help businesses establish their presence, connect with customers, and grow online.</p>
          <div className="hero-actions reveal reveal-delay">
            <Link href="/work" className="button button-dark">Explore Our Work <span>↗</span></Link>
            <Link href="/contact" className="button button-light">Start A Project <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="showcase" aria-label="Featured website showcase">
        <div className="showcase-inner">
          <div className="showcase-heading">
            <div>
              <p className="eyebrow">Featured Digital Experience</p>
              <h2>Niagara Black Limousine</h2>
            </div>
            <p className="showcase-caption">A refined booking experience, shaped for the journey.</p>
          </div>
          <div className="browser-stage">
          <div className="browser">
            <div className="browser-bar">
              <div className="browser-dots"><i /><i /><i /></div>
              <span>NIAGARA BLACK LIMOUSINE&nbsp; / &nbsp;BOOKING EXPERIENCE</span>
            </div>
            <div className="mock-site">
              <Image
                src="/niagara-limousine-preview.png"
                alt="Niagara Black Limousine website booking screen"
                fill
                sizes="(max-width: 900px) 100vw, 1180px"
                className="showcase-image"
              />
            </div>
          </div>
          <div className="showcase-note">
            <span className="showcase-note-mark">N</span>
            <div><strong>Made to make an impression.</strong><p>Clear booking flow. Confident luxury. A distinctive first look.</p></div>
          </div>
        </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <p className="eyebrow">01 / Introduction</p>
          <div>
            <h2>More Than Just A Website.</h2>
            <p className="body-copy">Your website is often the first interaction customers have with your business. We create thoughtful digital experiences that combine design, functionality, and modern technology to help businesses stand out.</p>
            <Link href="/about" className="text-link">Discover SDASites <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">02 / Services</p>
          <div className="services-grid">
            {services.map(([number, title, text]) => (
              <Link key={title} href="/services" className="service-card">
                <span className="service-icon">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="service-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section work-section">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">03 / Selected Work</p><h2>Selected Work.</h2></div>
            <Link href="/work" className="text-link">View All Projects <span>↗</span></Link>
          </div>
          <div className="project-grid">
            <a href="https://yourlimo.ca" target="_blank" rel="noreferrer" className="project-card">
              <div className="project-preview">
                <div className="preview-window">
                  <div className="preview-logo">YourLimo.ca</div>
                  <div className="preview-title">Arrive<br />with distinction.</div>
                </div>
              </div>
              <div className="project-info"><div><p>Luxury Transportation</p><h3>YourLimo.ca</h3></div><span>↗</span></div>
            </a>
            <a href="https://1954-bourbon-smoke.base44.app" target="_blank" rel="noreferrer" className="project-card">
              <div className="project-preview">
                <div className="preview-window dark">
                  <div className="preview-logo">1954</div>
                  <div className="preview-title">Bourbon & Smoke</div>
                </div>
              </div>
              <div className="project-info"><div><p>Hospitality</p><h3>1954 Bourbon & Smoke</h3></div><span>↗</span></div>
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container advantages">
          <div><p className="eyebrow">04 / Why SDASites</p><h2>Thoughtful Design.<br />Smarter Development.</h2></div>
          <div className="advantage-list">
            {["Custom-designed websites","Responsive across all devices","Modern development techniques","Performance-focused implementation","SEO-conscious structure","Attention to detail","Professional communication"].map((item, index) => (
              <div className="advantage" key={item}><span>0{index + 1}</span><p>{item}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">05 / Process</p><h2>A clear path forward.</h2></div><Link href="/process" className="text-link">Full Process <span>↗</span></Link></div>
          <div className="process-preview">
            {[["01","Discover","Understand the business, goals, audience, and requirements."],["02","Design","Develop the visual direction and website experience."],["03","Develop","Build, optimize, and refine the approved website."],["04","Launch","Test, finalize, and publish the finished website."]].map(([n,t,d]) => <div className="process-step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div><p className="eyebrow" style={{justifyContent:"center"}}>Start a Conversation</p><h2>Let&apos;s Build Something Exceptional.</h2><p>Have an idea, a business, or a website that needs a new direction?</p><Link href="/contact" className="button button-dark">Start Your Project <span>↗</span></Link></div>
      </section>
    </main>
  );
}
