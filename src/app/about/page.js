export default function About() {
  return (
    <main className="flex-1 py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative h-[420px] rounded-2xl overflow-hidden bg-card border border-border flex items-center justify-center">
            <p className="text-gray text-sm">Your photo goes here</p>
          </div>

          <div>
            <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-6 h-px bg-gold inline-block" />
              About Me
            </p>
            <h1 className="font-display text-5xl mb-2">I'm SDA.</h1>
            <p className="text-gold text-xs tracking-widest uppercase mb-6">
              Designer / Developer / Creative
            </p>
            <p className="text-gray mb-6 leading-relaxed">
              I'm a web designer and developer who turns ideas into modern,
              high-performing websites. I work with businesses and brands
              that want to stand out, build trust, and create a lasting
              impression online.
            </p>
            <p className="text-gray leading-relaxed">
              Every project starts with understanding what makes a brand
              different — then building a website that actually reflects
              that, instead of a generic template.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-border">
          {[
            { title: "Clean Design", desc: "Modern, tailored, and on-brand." },
            { title: "Fast Performance", desc: "Optimized for speed and results." },
            { title: "Full Support", desc: "I'm with you beyond launch." },
          ].map((item) => (
            <div key={item.title}>
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center text-gold mb-4">
                ✓
              </div>
              <h3 className="text-lg mb-1">{item.title}</h3>
              <p className="text-gray text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}