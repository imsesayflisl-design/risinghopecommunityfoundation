export default function SectionTitle({
  title,
  description,
  center = true,
}: {
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div
      className={
        center
          ? "mx-auto max-w-3xl text-center mb-14 lg:mb-24"
          : "mb-10 lg:mb-16"
      }
    >
      <h2 className="break-words font-heading text-[2.5rem] leading-[1.05] text-brand-navy tracking-tight sm:text-[3rem] lg:text-[4.5rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-base text-brand-navy/80 leading-relaxed sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}