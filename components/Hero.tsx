export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20"
    >
      <p className="text-xs font-semibold tracking-widest text-white/50 uppercase mb-4">
        Official Site
      </p>
      <h1 className="text-6xl sm:text-8xl font-semibold tracking-tight text-white mb-6">
        Avery Hubert
      </h1>
      <p className="font-display text-2xl sm:text-3xl font-light text-white/65 mb-4 tracking-wide">
        Creator.&nbsp; Builder.&nbsp; Founder.
      </p>
      <p className="max-w-xl text-base sm:text-lg text-white/65 leading-relaxed mb-10">
        Brand partnerships, digital content, and apps built from the ground up, through
        Hubly LLC, my creative and software business.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <a
          href="#contact"
          className="px-8 py-3 bg-[#E8FF8D] text-[#1A1A2E] text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
        >
          Get in touch
        </a>
        <a
          href="#products"
          className="px-8 py-3 border border-white/20 text-white text-sm font-medium rounded-full hover:border-white/60 transition-colors"
        >
          See what we build
        </a>
      </div>
    </section>
  );
}
