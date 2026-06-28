import { profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <SectionLabel index="04" title="Contact" />
      </Reveal>

      <Reveal>
        <p className="max-w-2xl text-[clamp(2rem,6vw,4rem)] font-bold leading-[1.05] tracking-tight">
          Let&rsquo;s build something{" "}
          <span className="text-muted">reliable</span> together.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-10 inline-flex items-center gap-3 font-mono text-sm tracking-tight text-muted transition-colors hover:text-foreground"
        >
          <span className="border-b border-line pb-1 group-hover:border-foreground">
            {profile.email}
          </span>
          <span className="transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
      </Reveal>

      <footer className="mt-24 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {s.label}
            </a>
          ))}
        </div>
        <p className="font-mono text-xs text-muted">
          &copy; {profile.name} · {profile.phone}
        </p>
      </footer>
    </section>
  );
}
