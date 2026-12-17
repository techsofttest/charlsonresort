export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  split = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  split?: boolean;
}) {
  if (split) {
    return (
      <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        <div className="md:col-span-7">
          <h2
            style={{ fontFamily: '"Forum", Georgia, serif' }}
            className={`font-display text-3xl font-medium leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl ${
              light ? "text-white" : "text-charcoal"
            }`}
          >
            {title}
          </h2>
        </div>
        {description && (
          <p
            className={`text-base leading-8 md:col-span-5 ${
              light ? "text-white/75" : "text-muted"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h2
        style={{ fontFamily: '"Forum", Georgia, serif' }}
        className={`font-display text-3xl font-medium leading-[1.02] tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 max-w-lg text-base leading-8 ${
            light ? "text-white/75" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
