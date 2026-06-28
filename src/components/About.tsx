import { about, education } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <SectionLabel index="01" title="About" />
      </Reveal>

      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-8">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="mb-6 text-2xl font-medium leading-snug tracking-tight text-foreground/90 md:text-[1.7rem]">
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="md:col-span-4 md:pt-2">
          <Reveal delay={0.15}>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Education
            </p>
            <p className="font-medium leading-snug">{education.school}</p>
            <p className="mt-1 text-sm text-muted">{education.degree}</p>
            <p className="mt-3 font-mono text-xs text-muted">
              {education.period} · {education.detail}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
