import Link from "next/link";

const nav = [
  ["Home", "/"],
  ["Work", "/work"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Process", "/process"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="wordmark">SDA<span>Sites</span></Link>
          <p>Modern websites.<br />Thoughtful digital experiences.</p>
        </div>
        <div>
          <p className="footer-label">Navigation</p>
          <div className="footer-links">
            {nav.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
          </div>
        </div>
        <div>
          <p className="footer-label">Services</p>
          <div className="footer-links">
            <Link href="/services#design">Website Design</Link>
            <Link href="/services#development">Web Development</Link>
            <Link href="/services#ai">AI-Powered Websites</Link>
            <Link href="/services#redesign">Website Redesign</Link>
            <Link href="/services#seo">SEO</Link>
          </div>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <div className="footer-links">
            <a href="mailto:SDASites@gmail.com">SDASites@gmail.com</a>
            <a href="https://wa.me/14373141010" target="_blank" rel="noreferrer">+1 437 314 1010</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 SDASites. All rights reserved.</p>
        <a href="#top" aria-label="Back to top">Back to top ↑</a>
      </div>
    </footer>
  );
}