import FadeIn from "./components/FadeIn";

export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Decorative gold lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <FadeIn>
          <div className="relative w-16 h-16 mb-8 mx-auto">
            <div className="absolute inset-0 rounded-full border border-gold/60" />
            <div className="absolute inset-1.5 rounded-full border border-gold/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display italic text-3xl text-gold">S</span>
            </div>
          </div>

          <h1 className="font-display text-6xl md:text-8xl tracking-wide mb-6">
            SDA<span className="text-gray">SITES</span>
          </h1>

          <p className="text-cream/70 text-sm md:text-base tracking-widest uppercase mb-10 max-w-xl mx-auto">
            I create modern, minimal & high-converting websites that help
            brands stand out and grow.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#work"
              className="bg-cream text-sage-dark px-8 py-3.5 rounded-full text-sm hover:bg-gold transition-all duration-300"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 border border-cream/30 text-cream px-8 py-3.5 rounded-full text-sm hover:border-gold hover:text-gold transition-all duration-300"
            >
              Let's Work Together →
            </a>
          </div>
        </FadeIn>
      </section>

      {/* ABOUT */}
      <section id="about" className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
        <div className="bg-cream flex items-center justify-center px-10 py-20">
          <FadeIn>
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border border-sage-dark/30 flex items-center justify-center">
                <span className="font-display italic text-4xl text-sage-dark">S</span>
              </div>
              <p className="font-display text-3xl text-sage-dark mb-2">
                SDA<span className="text-gold">SITES</span>
              </p>
              <p className="text-sage-dark/60 text-xs tracking-widest uppercase">
                Designing Digital Experiences That Inspire
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="bg-background flex items-center px-10 py-20">
          <FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <p className="text-gold text-xs tracking-widest uppercase mb-4">
                  About Me
                </p>
                <h2 className="font-display text-4xl md:text-5xl mb-6">
                  Passionate About <span className="italic text-gold">Design & Code</span>
                </h2>
              <p className="text-cream/70 mb-6 leading-relaxed">
                I'm a self-taught web developer and designer who loves crafting
                beautiful, fast, and user-friendly websites. I turn ideas into
                digital reality.
              </p>
              <p className="font-display italic text-gold text-xl mb-1">
                Sayyed Darain Asghar
              </p>
              <p className="text-cream/50 text-xs tracking-widest uppercase mb-8">
                Founder of SDA Sites
              </p>
              <a
                href="#contact"
                className="inline-block border border-cream/30 text-cream px-6 py-3 rounded-full text-sm hover:border-gold hover:text-gold transition-all duration-300"
              >
                Get In Touch →
              </a>
              </div>

              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-gold/30 mx-auto sm:mx-0">
                <img
                  src="/darain-photo.png"
                  alt="Sayyed Darain Asghar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-background py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-widest uppercase mb-4">
              What I Do
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-16">
              Services I Offer
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            {[
              {
                icon: "🖥️",
                title: "Website Design",
                desc: "Beautiful, modern & responsive designs that reflect your brand.",
              },
              {
                icon: "📐",
                title: "Web Development",
                desc: "Clean, optimized code with best practices.",
              },
              {
                icon: "🛒",
                title: "E-Commerce",
                desc: "High-converting online stores that drive real sales.",
              },
              {
                icon: "⚡",
                title: "SEO & Performance",
                desc: "Faster websites, better ranking, and great user experience.",
              },
            ].map((service, i) => (
              <FadeIn key={service.title} delay={i * 100}>
                <div className="bg-border/20 border border-border rounded-2xl p-8 hover:border-gold transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-2xl mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-lg mb-2">{service.title}</h3>
                  <p className="text-cream/60 text-sm">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <a
            href="#work"
            className="inline-block mt-12 bg-cream text-sage-dark px-8 py-3.5 rounded-full text-sm hover:bg-gold transition-all duration-300"
          >
            See All Services →
          </a>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="work" className="bg-border/10 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-widest uppercase mb-4">
              My Work
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-16">
              Featured Projects
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <FadeIn>
              <a
                href="https://yourlimo.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-border rounded-2xl overflow-hidden hover:border-gold transition-all duration-300 block"
              >
                <div className="h-56 bg-black flex items-center justify-center">
                  <p className="font-display italic text-4xl tracking-wide text-white">
                    Your<span className="text-gold">Limo</span>
                  </p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2">YourLimo</h3>
                  <p className="text-cream/60 text-sm">
                    Luxury Chauffeur Service — a full booking platform with
                    real-time pricing, Stripe payments, and a custom booking
                    flow.
                  </p>
                </div>
              </a>
            </FadeIn>

            <FadeIn delay={100}>
              <a
                href="https://1954-bourbon-smoke.base44.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-border rounded-2xl overflow-hidden hover:border-gold transition-all duration-300 block"
              >
                <div className="h-56 bg-black flex items-center justify-center">
                  <p className="font-display italic text-3xl tracking-wide text-white text-center px-4">
                    1954 <span className="text-gold">Bourbon & Smoke</span>
                  </p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2">1954 Bourbon & Smoke</h3>
                  <p className="text-cream/60 text-sm">
                    A premium St. Catharines smokehouse — slow-smoked brisket,
                    bold BBQ, and handcrafted bourbon cocktails in a
                    sophisticated, industrial atmosphere.
                  </p>
                </div>
              </a>
            </FadeIn>
          </div>

          <a
            href="#contact"
            className="inline-block mt-12 bg-cream text-sage-dark px-8 py-3.5 rounded-full text-sm hover:bg-gold transition-all duration-300"
          >
            View All Projects →
          </a>
        </div>
      </section>

      {/* HOW I WORK */}
      <section id="process" className="bg-cream text-sage-dark py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <FadeIn>
            <p className="text-sage-dark/50 text-xs tracking-widest uppercase mb-4">
              My Process
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-16">
              How I Work
            </h2>
          </FadeIn>

          <div className="relative">
            {/* Connecting line, desktop only */}
            <div className="hidden md:block absolute top-7 left-0 w-full h-px bg-sage-dark/15" />

            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 relative">
              {[
                { num: "01", title: "Discover", desc: "Understanding your goals and audience." },
                { num: "02", title: "Plan", desc: "Planning structure, content & strategy." },
                { num: "03", title: "Design", desc: "Designing clean, modern and user-friendly UI." },
                { num: "04", title: "Develop", desc: "Building fast, responsive and optimized websites." },
                { num: "05", title: "Launch", desc: "Testing, deploying & making it live." },
              ].map((item, i) => (
                <FadeIn key={item.num} delay={i * 100}>
                  <div className="text-center relative">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-sage-dark/20 bg-cream flex items-center justify-center text-sm relative z-10">
                      {item.num}
                    </div>
                    <h3 className="text-base mb-2">{item.title}</h3>
                    <p className="text-sage-dark/60 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="bg-cream text-sage-dark py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-sage-dark/50 text-xs tracking-widest uppercase mb-4">
              Testimonials
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-16">
              What My Clients Say
            </h2>

            <div className="bg-white rounded-2xl p-8 shadow-sm text-left">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-sage-dark/10 flex items-center justify-center font-display text-lg">
                  A
                </div>
                <div>
                  <p className="font-medium">Ali Raza</p>
                  <p className="text-sage-dark/50 text-xs">Business Owner</p>
                </div>
              </div>
              <p className="text-sage-dark/70 mb-4">
                SDA Sites delivered a website beyond my expectations. Clean
                design, fast delivery, and excellent communication!
              </p>
              <p className="text-gold text-sm">★★★★★</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="bg-background py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-widest uppercase mb-4">
              Let's Talk
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-cream/70 mb-10">
              I'm currently available for freelance work. Let's build something
              amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:Darainasghar2012@gmail.com"
                className="bg-cream text-sage-dark px-8 py-3.5 rounded-full text-sm hover:bg-gold transition-all duration-300"
              >
                Get In Touch →
              </a>
              <a
                href="#work"
                className="border border-cream/30 text-cream px-8 py-3.5 rounded-full text-sm hover:border-gold hover:text-gold transition-all duration-300"
              >
                View My Work
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}