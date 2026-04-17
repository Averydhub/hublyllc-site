import Image from "next/image";

function MiniCourseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={28}
      height={28}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 7h8M8 11h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-24 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-white/50 uppercase mb-4">
          Products
        </p>
        <h2 className="text-4xl font-semibold text-white mb-12">
          What we&apos;re building
        </h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-[#E8E0F0] to-[#D4E5F7] rounded-[24px] p-8 flex flex-col">
            <div className="w-16 h-16 rounded-2xl overflow-hidden mb-6 shadow-md">
              <Image
                src="/converso-appstore.png"
                alt="Converso"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">
              Converso
            </h3>
            <p className="text-[#1A1A1A]/70 leading-relaxed text-sm flex-1">
              Converso analyzes your conversations to reveal intent, spot red flags,
              and help you respond with confidence.
            </p>
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-sm font-medium text-[#1A1A1A]/65 hover:text-[#1A1A1A] underline underline-offset-4 transition-colors self-start"
            >
              Get it on the App Store
            </a>
          </div>
          <div className="bg-gradient-to-br from-[#E8E0F0] to-[#D4E5F7] rounded-[24px] p-8 flex flex-col relative overflow-hidden">
            <p className="text-[10px] font-semibold tracking-widest text-[#1A1A1A]/45 uppercase mb-3">
              Mini course
            </p>
            <div className="w-16 h-16 rounded-2xl bg-[#1A1A1A]/10 flex items-center justify-center mb-6 text-[#1A1A1A]">
              <MiniCourseIcon />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">
              Healing from Abuse
            </h3>
            <p className="text-[#1A1A1A]/70 leading-relaxed text-sm flex-1">
              Short, structured lessons on boundaries, safety, and steady recovery, built
              to be clear and respectful of how heavy this work can feel.
            </p>
          </div>
          <div className="rounded-[24px] p-8 flex flex-col border border-dashed border-[#1A1A1A]/20 bg-gradient-to-br from-[#E8E0F0]/85 to-[#D4E5F7]/85 backdrop-blur-sm sm:col-span-2 xl:col-span-1">
            <p className="text-[10px] font-semibold tracking-widest text-[#1A1A1A]/45 uppercase mb-3">
              Mini course
            </p>
            <div className="w-16 h-16 rounded-2xl bg-[#1A1A1A]/10 flex items-center justify-center text-[#1A1A1A]/50 mb-6">
              <MiniCourseIcon className="opacity-50" />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A]/80 mb-3">
              Coming soon
            </h3>
            <p className="text-[#1A1A1A]/60 leading-relaxed text-sm flex-1">
              Another focused track is in the works, same format: compact modules you can
              take at your own pace.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
