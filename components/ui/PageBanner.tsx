export function PageBanner({
  title,
  description,
  image,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="relative flex min-h-[340px] items-end overflow-hidden bg-charcoal pt-20 pb-14 text-white sm:min-h-[400px] sm:pb-16">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1450px] flex-col gap-6 px-6 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-16">
        <h1
          style={{ fontFamily: '"Forum", Georgia, serif' }}
          className="font-display text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {title}
        </h1>
        <p className="max-w-md text-sm leading-7 text-white/80 sm:text-base md:text-right">
          {description}
        </p>
      </div>
    </section>
  );
}
