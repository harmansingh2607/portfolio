import { experience } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <SectionLabel index="02" title="Experience" />
      </Reveal>

      <div>
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.05}>
            <article className="group grid gap-6 border-t border-line py-10 transition-colors md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  {job.period}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight">
                  {job.company}
                </h3>
                <p className="mt-1 text-sm text-muted">{job.role}</p>
                <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
                  {job.stack}
                </p>
              </div>

              <ul className="space-y-3 md:col-span-8">
                {job.points.map((point, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-[15px] leading-relaxed text-foreground/80"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
        <div className="border-t border-line" />
      </div>
    </section>
  );
}
