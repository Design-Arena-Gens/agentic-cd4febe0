import type { JSX } from "react";
import type { Section } from "@/lib/reportSections";

interface SectionProps {
  section: Section;
  level?: number;
}

export function SectionRenderer({ section, level = 2 }: SectionProps) {
  const HeadingTag = `h${Math.min(level, 6)}` as keyof JSX.IntrinsicElements;

  return (
    <section id={section.id} className="scroll-mt-28 space-y-4">
      <HeadingTag className="text-2xl font-semibold text-primary-700">
        {section.title}
      </HeadingTag>
      {section.content?.map((paragraph, idx) => (
        <p key={`${section.id}-p-${idx}`} className="leading-8 text-lg text-slate-800">
          {paragraph}
        </p>
      ))}
      {section.bullets && (
        <ul className="list-disc space-y-2 pr-6 text-lg text-slate-800">
          {section.bullets.map((item, idx) => (
            <li key={`${section.id}-b-${idx}`}>{item}</li>
          ))}
        </ul>
      )}
      {section.subSections && (
        <div className="space-y-8 border-r-2 border-primary-100 pr-6">
          {section.subSections.map((subSection) => (
            <SectionRenderer
              key={subSection.id}
              section={subSection}
              level={Math.min(level + 1, 6)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
