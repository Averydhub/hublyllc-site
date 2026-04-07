export default function Products() {
  return (
    <section id="products" className="py-24 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
          Products
        </p>
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12">
          What we&apos;re building
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-gray-900 dark:bg-white flex items-center justify-center mb-6">
              <span className="text-white dark:text-gray-900 text-sm font-bold">C</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Converso
            </h3>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm flex-1">
              Converso analyzes your conversations to reveal intent, spot red flags,
              and help you respond with confidence.
            </p>
            <p className="mt-6 text-xs font-semibold tracking-widest text-gray-400 uppercase">
              Coming Soon
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center text-center">
            <p className="text-gray-400 dark:text-gray-600 text-sm font-medium">
              More coming soon
            </p>
            <p className="text-gray-400 dark:text-gray-700 text-xs mt-1">
              Always building.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
