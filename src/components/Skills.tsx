import { skills } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <SectionLabel index="03" title="Toolkit" />
      </Reveal>

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.06}>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {s.group}
              </p>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1.5 text-sm text-foreground/85 transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
