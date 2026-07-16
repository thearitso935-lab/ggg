const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/your-profile" },
  { label: "Twitter / X", href: "https://x.com/your-handle" },
  { label: "Instagram", href: "https://instagram.com/your-handle" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-4xl border-t border-black/10 px-6 py-20 dark:border-white/10"
    >
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Get in touch
      </h2>
      <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Interested in working together? Reach out below.
      </p>
      <a
        href="mailto:you@example.com"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      >
        you@example.com
      </a>
      <ul className="mt-8 flex gap-6 text-sm font-medium">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
