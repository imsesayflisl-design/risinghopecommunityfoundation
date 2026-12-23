import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const POSTS = [
  {
    title: "Community food relief reaches families across Freetown",
    excerpt: "See how monthly food parcels are helping vulnerable households meet everyday needs.",
    image: "/images/food.jpeg",
    date: "Community update",
  },
  {
    title: "Building skills for stronger, independent families",
    excerpt: "Vocational training creates practical pathways to income and long-term stability.",
    image: "/images/campaign-skills.webp",
    date: "Programme news",
  },
  {
    title: "Mobility support restores independence",
    excerpt: "Wheelchairs and transport support help people move freely and participate in community life.",
    image: "/images/campaign-mobility.webp",
    date: "Impact story",
  },
];

export default function BlogPage() {
  return (
    <main id="main-content" className="flex-1">
      <Navbar />
      <header className="bg-brand-navy px-6 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
            News and stories
          </p>
          <h1 className="font-heading text-5xl lg:text-6xl">Blog</h1>
        </div>
      </header>
      <section className="px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {POSTS.map((post) => (
              <article key={post.title} className="overflow-hidden rounded-[2rem_1rem_1rem_2rem] border border-brand-navy/5 bg-white card-soft">
                <div className="relative h-56">
                  <Image src={post.image} alt="" fill sizes="(max-width: 1024px) 100vw, 360px" className="object-cover" />
                </div>
                <div className="p-6 lg:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-orange">{post.date}</p>
                  <h2 className="mt-3 font-heading text-2xl text-brand-navy">{post.title}</h2>
                  <p className="mt-4 leading-relaxed text-brand-navy/70">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
          <Link href="/campaigns" className="mt-10 inline-flex font-semibold text-brand-navy underline decoration-brand-orange decoration-2 underline-offset-8">
            View our campaigns
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
