export default function Work() {
  const projects = [
    {
      name: "YourLimo.ca",
      desc: "A premium limousine service website — luxury, seamless, and high-converting.",
      url: "https://yourlimo.ca",
    },
    {
      name: "1954 Bourbon & Smoke",
      desc: "A premium St. Catharines smokehouse with slow-smoked BBQ and handcrafted bourbon cocktails.",
      url: "https://1954-bourbon-smoke.base44.app",
    },
  ];

  return (
    <main className="flex-1 py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
          <span className="w-6 h-px bg-gold inline-block" />
          My Work
        </p>
        <h1 className="font-display text-5xl mb-16">Featured Projects</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-border rounded-2xl overflow-hidden hover:border-gold transition-all duration-300 block"
            >
              <div className="h-56 bg-black flex items-center justify-center">
                <p className="font-display italic text-3xl text-white text-center px-4">
                  {project.name}
                </p>
              </div>
              <div className="p-6">
                <h3 className="text-xl mb-2">{project.name}</h3>
                <p className="text-gray text-sm">{project.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}