const skills = [
  "SEO & SEM",
  "Content Strategy",
  "Social Media Marketing",
  "Email Campaigns",
  "Analytics & Reporting",
  "Paid Ads (Google/Meta)",
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-4xl border-t border-black/10 px-6 py-20 dark:border-white/10"
    >
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">About</h2>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Replace this paragraph with your own bio: your background, the kind
        of marketing work you do, notable results you&apos;ve driven, and what
        makes your approach different.
      </p>
      <div className="mt-10">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Skills
        </h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-black/10 px-4 py-1.5 text-sm font-medium dark:border-white/10"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
