export default function Services() {
  return (
    <main className="flex-1 py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
          <span className="w-6 h-px bg-gold inline-block" />
          What I Do
        </p>
        <h1 className="font-display text-5xl mb-6 max-w-xl">
          Everything you need to go from idea to a fully functional,
          high-performing website.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: "🖥️",
              title: "Web Design",
              desc: "Beautiful, modern designs that make an impact and convert visitors into customers.",
            },
            {
              icon: "⚙️",
              title: "Development",
              desc: "Clean, fast, and scalable websites built with best practices from the ground up.",
            },
            {
              icon: "✨",
              title: "Brand Experience",
              desc: "More than just a website — it's your digital identity, designed to be remembered.",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="bg-card border border-border rounded-2xl p-8 hover:border-gold transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-2xl mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl mb-3">{service.title}</h3>
              <p className="text-gray text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-16 border-t border-border text-center">
          <h2 className="font-display text-3xl mb-6">
            Not sure what you need?
          </h2>
          <p className="text-gray mb-8 max-w-md mx-auto">
            Let's talk through your project and figure out the right
            approach together.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gold text-background px-8 py-3.5 rounded-full text-sm hover:bg-gold-light transition-all duration-300"
          >
            Get In Touch →
          </a>
        </div>
      </div>
    </main>
  );
}