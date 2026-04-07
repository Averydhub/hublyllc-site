export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20"
    >
      <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
        Official Site
      </p>
      <h1 className="text-6xl sm:text-8xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
        Hubly LLC
      </h1>
      <p className="text-2xl sm:text-3xl font-light text-gray-500 dark:text-gray-400 mb-4 tracking-wide">
        Creator.&nbsp; Builder.&nbsp; Founder.
      </p>
      <p className="max-w-xl text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-10">
        Hubly LLC is Avery Hubert&apos;s creative and software entity — home to brand
        partnerships, digital content, and apps built from the ground up.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <a
          href="#contact"
          className="px-8 py-3 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200 transition-colors"
        >
          Get in touch
        </a>
        <a
          href="#products"
          className="px-8 py-3 border border-gray-300 text-gray-700 text-sm font-medium rounded-full hover:border-gray-900 hover:text-gray-900 dark:border-gray-700 dark:text-gray-300 dark:hover:border-white dark:hover:text-white transition-colors"
        >
          See what we build
        </a>
      </div>
    </section>
  );
}
