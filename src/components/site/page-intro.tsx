interface PageIntroProps {
  title: string;
  description: string;
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <section className="bg-[#F6F7F6] px-6 py-14 md:px-12 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-[1280px]">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#142B3B] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4d5b64]">{description}</p>
      </div>
    </section>
  );
}
