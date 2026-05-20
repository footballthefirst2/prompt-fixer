// Hero component — landing section with headline and call-to-action

export default function Hero() {
  return (
    <section className="py-16 sm:py-24 text-center">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-text-primary tracking-tight">
          Turn messy prompts into{" "}
          <span className="text-primary">powerful</span> AI prompts
        </h1>
        <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
          Paste your rough prompt below and get a clearer, stronger version —
          plus explanations and three alternative styles to choose from.
        </p>
        <a
          href="#editor"
          className="mt-8 inline-block rounded-xl bg-primary px-6 py-3 text-white font-medium hover:bg-primary-hover transition-colors"
        >
          Try it now
        </a>
      </div>
    </section>
  );
}
