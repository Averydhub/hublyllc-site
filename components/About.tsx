export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
      <div className="grid sm:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-semibold tracking-widest text-white/50 uppercase mb-4">
            About
          </p>
          <h2 className="text-4xl font-semibold text-white mb-6">
            Hi, I&apos;m Avery Hubert.
          </h2>
          <p className="text-white/65 leading-relaxed mb-4">
            I&apos;m a creator, software developer, and entrepreneur. I work with brands on
            partnerships and sponsorships, create content on TikTok and Instagram, and build
            software products that people actually use, all through Hubly LLC.
          </p>
          <p className="text-white/65 leading-relaxed">
            Hubly LLC is the business entity behind the work: contracts, filings, and the
            email you&apos;ll see in the footer.
          </p>
        </div>
        <div className="space-y-4">
          {[
            { label: "Brand Deals & Sponsorships", desc: "Partnering with brands that align with my audience and values." },
            { label: "Content Creation", desc: "TikTok and Instagram: authentic, consistent, and growing." },
            { label: "Software Development", desc: "Building apps and tools from idea to launch, solo." },
          ].map(({ label, desc }) => (
            <div
              key={label}
              className="bg-gradient-to-br from-[#E8E0F0] to-[#D4E5F7] rounded-[20px] p-4"
            >
              <p className="font-semibold text-[#1A1A1A] text-sm mb-1">{label}</p>
              <p className="text-[#1A1A1A]/70 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
