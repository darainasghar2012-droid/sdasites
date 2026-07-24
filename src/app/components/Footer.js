export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div>
          <p className="font-display text-2xl mb-3">
            SDA<span className="text-gold">SITES</span>
          </p>
          <p className="text-cream/50 text-sm">
            Designing digital experiences that inspire and convert.
          </p>
        </div>

        <div>
          <h4 className="text-sm mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-cream/60 text-sm">
            <a href="#" className="hover:text-gold transition-colors">Home</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#work" className="hover:text-gold transition-colors">Work</a>
            <a href="#process" className="hover:text-gold transition-colors">Process</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>
        </div>

        <div>
          <h4 className="text-sm mb-4">Services</h4>
          <div className="flex flex-col gap-2 text-cream/60 text-sm">
            <p>Website Design</p>
            <p>Web Development</p>
            <p>E-Commerce</p>
            <p>SEO & Performance</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm mb-4">Contact</h4>
          <div className="flex flex-col gap-2 text-cream/60 text-sm">
            <a href="mailto:Darainasghar2012@gmail.com" className="hover:text-gold transition-colors">
              Darainasghar2012@gmail.com
            </a>
            <p>Ontario, Canada</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-border text-center text-cream/40 text-xs">
        © {new Date().getFullYear()} SDA Sites. All Rights Reserved.
      </div>
    </footer>
  );
}