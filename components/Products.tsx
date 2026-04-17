import Image from "next/image";

function CourseIcon({ className }: { className?: string }) {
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

function ResourceIcon() {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 8v4l3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Products() {
  return (
    <section id="resources" className="py-24 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-12 text-center">
          Others have loved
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
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">Converso</h3>
            <p className="text-[#1A1A1A]/70 leading-relaxed text-sm flex-1">
              Analyze your conversations and uncover hidden intent, red flags, and patterns
              in seconds.
            </p>
            <a
              href="https://tryconverso.com/download"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 px-5 py-2.5 bg-[#1A1A1A] text-white text-sm font-semibold rounded-full hover:bg-[#1A1A1A]/80 transition-colors self-start"
            >
              Try the app
            </a>
          </div>

          <div className="bg-gradient-to-br from-[#E8E0F0] to-[#D4E5F7] rounded-[24px] p-8 flex flex-col">
            <div className="w-16 h-16 rounded-2xl bg-[#1A1A1A]/10 flex items-center justify-center mb-6 text-[#1A1A1A]">
              <CourseIcon />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">Mini course</h3>
            <p className="text-[#1A1A1A]/70 leading-relaxed text-sm flex-1">
              Understand manipulation, rebuild your clarity, and stop repeating the same
              patterns.
            </p>
            <button
              disabled
              className="mt-6 px-5 py-2.5 bg-[#1A1A1A]/20 text-[#1A1A1A]/50 text-sm font-semibold rounded-full cursor-not-allowed self-start"
            >
              Join waitlist
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#E8E0F0]/85 to-[#D4E5F7]/85 rounded-[24px] p-8 flex flex-col border border-dashed border-[#1A1A1A]/20 sm:col-span-2 xl:col-span-1">
            <div className="w-16 h-16 rounded-2xl bg-[#1A1A1A]/10 flex items-center justify-center mb-6 text-[#1A1A1A]/50">
              <ResourceIcon />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A]/80 mb-3">Free resources</h3>
            <p className="text-[#1A1A1A]/60 leading-relaxed text-sm flex-1">
              Simple guides to help you break specific patterns and regain control.
            </p>
            <button
              disabled
              className="mt-6 px-5 py-2.5 bg-[#1A1A1A]/15 text-[#1A1A1A]/40 text-sm font-semibold rounded-full cursor-not-allowed self-start"
            >
              Coming soon
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
