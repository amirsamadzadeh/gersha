export type ContentSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="max-w-3xl space-y-8">
      {sections.map((section) => (
        <section key={section.title} className="space-y-3">
          <h2 className="text-headline-sm text-text-primary">
            {section.title}
          </h2>

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="text-body-md text-text-secondary">
              {paragraph}
            </p>
          ))}

          {section.list ? (
            <ul className="list-disc space-y-1.5 ps-5 text-body-md text-text-secondary marker:text-primary">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}