import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeading } from "./Shared";
export function PolicyPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
}) {
  return (
    <>
      <PageHeading
        eyebrow="WEBSITE INFORMATION"
        title={title}
        description={intro}
      />
      <section className="section">
        <div className="container policy-layout">
          <aside>
            <div className="micro-label">ON THIS PAGE</div>
            {sections.map((s, i) => (
              <a key={s.title} href={`#section-${i + 1}`}>
                {String(i + 1).padStart(2, "0")}
                <span>{s.title}</span>
              </a>
            ))}
          </aside>
          <div className="policy-content">
            {sections.map((s, i) => (
              <section id={`section-${i + 1}`} key={s.title}>
                <span className="micro-label">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </section>
            ))}
            <Link className="text-link" href="/contact">
              Contact Yogesh Computers
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
