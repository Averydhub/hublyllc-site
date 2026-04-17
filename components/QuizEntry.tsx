export default function QuizEntry() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="border border-[#E8FF8D]/20 rounded-[28px] p-10 sm:p-14 text-center bg-white/[0.03]">
          <p className="text-xs font-semibold tracking-widest text-[#E8FF8D]/60 uppercase mb-5">
            2-Minute Clarity Quiz
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-6 leading-tight">
            What is actually keeping you stuck?
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-10">
            This quiz will show you exactly what pattern you are dealing with and what to do next.
          </p>
          <a
            href="/quiz"
            className="inline-block px-10 py-4 bg-[#E8FF8D] text-[#1A1A2E] text-base font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            Start the free quiz
          </a>
        </div>
      </div>
    </section>
  );
}
