import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen w-full max-w-6xl xl:max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-14 xl:gap-20 items-center justify-center px-6 pt-24 pb-16 lg:py-0 lg:min-h-screen"
    >
      <div className="flex-1 w-full max-w-xl text-center lg:text-left">
        <h1 className="text-6xl sm:text-8xl font-semibold tracking-tight text-white mb-6">
          Avery Hubert
        </h1>
        <p className="max-w-xl mx-auto lg:mx-0 text-lg sm:text-xl text-white/65 leading-relaxed mb-4">
          I break down manipulation, mixed signals, and toxic patterns so you can stop
          overthinking and start seeing things clearly.
        </p>
        <p className="max-w-xl mx-auto lg:mx-0 text-sm text-white/40 mb-10">
          Trusted by 100,000+ people learning how to spot red flags and protect their peace
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
          <a
            href="/quiz"
            className="px-8 py-3.5 bg-[#E8FF8D] text-[#1A1A2E] text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            Take the free quiz
          </a>
          <a
            href="#resources"
            className="px-8 py-3.5 border border-white/20 text-white text-sm font-medium rounded-full hover:border-white/60 transition-colors"
          >
            Explore resources
          </a>
        </div>
      </div>

      <div className="shrink-0 w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[380px]">
        <Image
          src="/avery-portrait.jpg"
          alt="Avery Hubert"
          width={760}
          height={950}
          priority
          sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 380px"
          className="w-full h-auto rounded-2xl object-cover ring-1 ring-white/10 shadow-[0_28px_90px_-24px_rgba(0,0,0,0.85)]"
        />
      </div>
    </section>
  );
}
