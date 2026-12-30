const PageHeader = ({ eyebrow, title, description }) => {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-12 sm:px-10">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#bf61ff]">
        {eyebrow}
      </p>

      <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl">
        {title}
      </h1>

      <p className="mt-6 max-w-3xl text-base leading-8 text-secondary sm:text-lg">
        {description}
      </p>
    </section>
  );
};

export default PageHeader;
