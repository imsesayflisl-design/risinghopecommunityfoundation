import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import Button from "@/components/Button";
import { CAMPAIGNS } from "@/lib/content";

export default function FeaturedCampaigns() {
  return (
    <section id="campaigns" className="px-6 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title="Featured Campaigns"
          description="Current campaigns supporting vulnerable families across Sierra Leone."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {CAMPAIGNS.map((campaign) => (
            <article
              key={campaign.id}
              className="bg-white card-soft rounded-[2rem_1rem_1rem_2rem] overflow-hidden border border-white/60 transition-transform duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  src={campaign.image}
                  alt={campaign.alt}
                  className="object-cover"
                  loading="lazy"
                />
                <Button
                  variant="orange"
                  size="md"
                  className="absolute top-3 right-3 w-9 h-9 p-0 text-navy font-bold leading-none"
                  aria-label={`Support ${campaign.title}`}
                >
                  +
                </Button>
              </div>
              <div className="p-6 lg:p-8 flex flex-col flex-1">
                <h3 className="font-heading text-xl text-brand-navy">{campaign.title}</h3>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between text-brand-navy/80">
                    <dt>Amount raised</dt>
                    <dd className="font-heading text-brand-navy">
                      {campaign.raised}
                    </dd>
                  </div>
                  <div className="flex justify-between text-brand-navy/80">
                    <dt>Target</dt>
                    <dd className="font-heading text-brand-navy">{campaign.target}</dd>
                  </div>
                </dl>
                <p className="mt-5 text-brand-navy/90 leading-relaxed">
                  {campaign.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}