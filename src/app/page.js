export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 md:px-16 py-20 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
          <div>
            <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              Web Design & Development
            </p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.1] mb-6">
              I turn ideas into
              <br />
              digital <span className="italic text-gold">experiences.</span>
            </h1>
            <p className="text-gray max-w-md mb-10">
              Modern, high-performance websites that help businesses look
              premium, build trust, and turn visitors into customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/contact"
                className="bg-gold text-background px-7 py-3.5 rounded-full text-sm hover:bg-gold-light transition-all duration-300"
              >
                Start a Project →
              </a>
              <a
                href="/work"
                className="border border-border text-foreground px-7 py-3.5 rounded-full text-sm hover:border-gold hover:text-gold transition-all duration-300"
              >
                View My Work →
              </a>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[560px] rounded-2xl overflow-hidden bg-card border border-border flex items-center justify-center">
            <p className="text-gray text-sm">Your photo goes here</p>
            <p className="font-display italic text-gold text-2xl absolute bottom-6 right-6">
              SDA
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 px-6 md:px-16 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              Featured Work
            </p>
            <h2 className="font-display text-4xl mb-4">YourLimo.ca</h2>
            <p className="text-gray mb-8 max-w-sm">
              A premium limousine service website designed for a luxury,
              seamless, and high-converting experience.
            </p>
            <a
              href="https://yourlimo.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold text-sm hover:underline"
            >
              View Project →
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-border bg-black h-72 flex items-center justify-center">
            <p className="font-display italic text-3xl text-white text-center px-4">
              Your<span className="text-gold">Limo</span>
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 rounded-2xl overflow-hidden bg-card border border-border flex items-center justify-center order-2 md:order-1">
            <p className="text-gray text-sm">Your photo goes here</p>
          </div>

          <div className="order-1 md:order-2">
            <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              About Me
            </p>
            <h2 className="font-display text-4xl mb-2">I'm SDA.</h2>
            <p className="text-gold text-xs tracking-widest uppercase mb-6">
              Designer / Developer / Creative
            </p>
            <p className="text-gray mb-8 max-w-sm">
              I'm a web designer and developer who turns ideas into modern,
              high-performing websites. I work with businesses and brands
              that want to stand out, build trust, and create a lasting
              impression online.
            </p>
            <a href="/about" className="text-gold text-sm hover:underline">
              More About Me →
            </a>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-24 px-6 md:px-16 bg-card border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-xs tracking-widest uppercase mb-4">
            Let's Work Together
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Ready to build something great?
          </h2>
          <p className="text-gray mb-10 max-w-lg mx-auto">
            Have a project in mind or just want to talk? I'd love to hear
            about it. Let's create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-gold text-background px-8 py-3.5 rounded-full text-sm hover:bg-gold-light transition-all duration-300"
            >
              Start a Project →
            </a>
            <a
              href="/contact"
              className="border border-border text-foreground px-8 py-3.5 rounded-full text-sm hover:border-gold hover:text-gold transition-all duration-300"
            >
              Contact Me →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}