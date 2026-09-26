type PageIntroProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PageIntro({ title, description, eyebrow }: PageIntroProps) {
  return (
    <header className="container-site max-w-3xl pb-10 pt-12 lg:pt-16">
      {eyebrow ? (
        <p className="text-sm font-medium text-accent">{eyebrow}</p>
      ) : null}
      <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-text-soft">{description}</p>
    </header>
  );
}
