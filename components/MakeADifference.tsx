import SectionTitle from "@/components/SectionTitle";
import { DIFFERENCE_CARDS } from "@/lib/content";

const ICONS: Record<string, React.ReactElement> = {
  relief: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M3 12h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8z" />
      <path d="M9 6L12 3l3 3" />
      <rect x="10" y="14" width="4" height="6" />
    </svg>
  ),
  care: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M4.4 19.8c0-2.4 1.8-4.5 4.3-5.6 1.7-0.8 2.7-1.8 2.7-1.8s1.2 1.1 2.7 1.8c2.5 1.1 4.3 3.2 4.3 5.6 0 3.9-4.9 7.1-9.3 7.1S4.4 23.7 4.4 19.8z" />
    </svg>
  ),
  empowerment: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  community: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <circle cx="8" cy="9" r="3" />
      <circle cx="16" cy="9" r="3" />
      <path d="M4 15c0-2.2 1.8-4 4-4h8c2.2 0 4 4 4 4v3H4z" />
    </svg>
  ),
} as const;

export default function MakeADifference() {
  return (
    <section id="make-a-difference" className="px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title="Make a Difference"
          description="We work across four pillars: relief, care, empowerment, and community."
        />
        <div className="grid gap-8 lg:grid-cols-4">
          {DIFFERENCE_CARDS.map((card) => (
            <article
              key={card.id}
              className="bg-white card-soft rounded-[2rem_1rem_1rem_2rem] p-8 lg:p-10 border border-white/60 transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center text-brand-orange mb-6">
                {ICONS[card.icon]}
              </div>
              <h3 className="font-heading text-xl text-brand-navy mb-3">{card.title}</h3>
              <p className="text-brand-navy/80 leading-relaxed">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}