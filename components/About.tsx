export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
      <div className="grid sm:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
            About
          </p>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Hi, I&apos;m Avery Hubert.
          </h2>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
            I&apos;m a creator, software developer, and entrepreneur. Through Hubly LLC, I
            work with brands on partnerships and sponsorships, create content on TikTok
            and Instagram, and build software products that people actually use.
          </p>
          <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
            Hubly LLC is my entity — the business behind everything I create and ship.
          </p>
        </div>
        <div className="space-y-6">
          {[
            { label: "Brand Deals & Sponsorships", desc: "Partnering with brands that align with my audience and values." },
            { label: "Content Creation", desc: "TikTok and Instagram — authentic, consistent, and growing." },
            { label: "Software Development", desc: "Building apps and tools from idea to launch, solo." },
          ].map(({ label, desc }) => (
            <div key={label} className="border-l-2 border-gray-200 dark:border-gray-800 pl-4">
              <p className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{label}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
