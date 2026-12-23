import { africaCountries, africaPins } from "@/lib/maps";
import { VOLUNTEER } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";

function Pin({ pin }: { pin: (typeof africaPins)[number] }) {
  const left = (pin.x / 620) * 100;
  const top = (pin.y / 695) * 100;

  return (
    <div
      className="flex flex-col items-center"
      style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -100%)" }}
    >
      <div className="relative">
        <div
          className={`rounded-full ring-2 ring-white shadow-md transition-transform duration-300 ${
            pin.featured ? "bg-brand-orange w-4 h-4" : "bg-brand-navy w-3 h-3"
          }`}
        />
        {pin.featured && (
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-6 h-6 bg-brand-orange rounded-full -z-10 ring-2 ring-white animate-pulse-slow" />
        )}
      </div>
      <span className="mt-1 text-[10px] lg:text-xs font-semibold text-brand-navy bg-white px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
        {pin.label}
      </span>
    </div>
  );
}

export default function Volunteer() {
  return (
    <section id="volunteer" className="overflow-hidden px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title={VOLUNTEER.title} description={VOLUNTEER.description} />
        <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3 lg:gap-8 mb-16 lg:mb-24">
          {VOLUNTEER.counters.map((counter) => (
            <div
              key={counter.label}
              className="min-w-0 p-5 sm:p-4 lg:p-6 rounded-xl bg-white border border-white/60 shadow-sm"
            >
              <p className="break-words font-heading text-2xl sm:text-[2.1rem] lg:text-[4rem] leading-tight text-brand-navy">
                {counter.value}
              </p>
              <p className="mt-2 break-words text-sm leading-snug text-brand-navy/70">{counter.label}</p>
            </div>
          ))}
        </div>
        <div className="relative mx-auto max-w-[660px]">
          <div className="relative w-full aspect-[620/695] rounded-2xl overflow-hidden bg-white shadow-xl border border-white/60">
            <svg width="100%" height="100%" viewBox="0 0 620 695" fill="#F5A01D" className="block opacity-95">
              {africaCountries.map((country) => (
                <path key={country.id} d={country.d} />
              ))}
            </svg>
            {africaPins.map((pin) => (
              <Pin key={pin.id} pin={pin} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}