export default function Process() {
  const steps = [
    { num: "01", title: "Discover", desc: "We talk about your goals, vision, and needs." },
    { num: "02", title: "Design", desc: "I create a custom design for your approval." },
    { num: "03", title: "Build", desc: "I turn the design into a fast, modern website." },
    { num: "04", title: "Launch", desc: "Your website goes live and starts working for you." },
  ];

  return (
    <main className="flex-1 py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
          <span className="w-6 h-px bg-gold inline-block" />
          The Process
        </p>
        <h1 className="font-display text-5xl mb-6 max-w-xl">How It Works</h1>
        <p className="text-gray mb-16 max-w-md">
          A simple, focused process to bring your vision to life — with
          clarity and results.
        </p>

        <div className="relative">
          <div className="hidden md:block absolute top-7 left-0 w-full h-px bg-border" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 relative">
            {steps.map((step) => (
              <div key={step.num} className="text-center md:text-left">
                <div className="w-14 h-14 mx-auto md:mx-0 mb-4 rounded-full border border-gold/40 bg-background flex items-center justify-center text-sm relative z-10">
                  {step.num}
                </div>
                <h3 className="text-lg mb-2">{step.title}</h3>
                <p className="text-gray text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}