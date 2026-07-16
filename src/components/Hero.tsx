export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-6 py-24 sm:py-32"
    >
      <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        Digital Marketer
      </p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Hi, I&apos;m Your Name.
      </h1>
      <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        I help brands grow through data-driven campaigns, content strategy,
        and performance marketing. This is a short tagline you can replace
        with your own pitch.
      </p>
      <a
        href="#contact"
        className="mt-4 flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      >
        Get in touch
      </a>
    </section>
  );
}
