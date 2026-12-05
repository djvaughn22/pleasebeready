import type { Metadata } from "next";
import Link from "next/link";
import { Mark, Wordmark } from "./components/Brand";
import JsonLd, { SITE } from "./components/JsonLd";
import ReadyCard from "./components/ready/ReadyCard";
import ListsProvider from "./components/shop/ListsProvider";
import { guides } from "./lib/shop/guides";

// Home (Dec 5 2026, owner direction: preparedness, education and everyday planning; commerce
// paused, see lib/commerce.ts). The planning tools first, then the guides. No products, prices,
// store departments or shopping links. The earlier store home is in git history
// (tag live-before-commerce-pause-20261205).
export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: "PleaseBeReady" },
  description:
    "Household emergency plans, food and water amounts, checklists and practical guidance for power outages, boil-water notices, storms, travel and everyday readiness.",
  alternates: { canonical: "/" },
};

const TOOLS: { href: string; emoji: string; title: string; text: string }[] = [
  { href: "/household-plan", emoji: "📝", title: "Household plan", text: "Who to call, where to meet and what each person does. Print it or share it." },
  { href: "/food-water", emoji: "💧", title: "Food and water", text: "How much drinking water and shelf-stable food your household needs, by people and days." },
  { href: "/checklist", emoji: "✅", title: "Emergency checklist", text: "Eleven areas from water to documents, each with an official guide link." },
  { href: "/lists", emoji: "🧾", title: "My Ready Lists", text: "Lists for any situation with amounts for your group. They stay on this device." },
  { href: "/today", emoji: "📅", title: "Daily readiness check", text: "One small task a day: count the water, find the can opener, charge the power banks." },
  { href: "/books", emoji: "📚", title: "Bookshelf", text: "Books on first aid, food storage and home skills, with library links." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b1220] text-[#e8edf5]">
      <div className="mx-auto max-w-5xl px-4 pb-10 pt-4 sm:px-6 sm:pt-6">
        <header className="mb-5">
          <h1 className="sr-only">PleaseBeReady: household plans, checklists and guidance</h1>
          <div className="flex items-center gap-2.5">
            <Mark size={40} />
            <Wordmark className="text-[1.75rem] leading-none sm:text-3xl" />
          </div>
          <p className="mt-3 max-w-2xl text-base font-semibold leading-7 text-[#94a3b8]">
            Simple plans, personalized checklists and practical guidance for everyday life and unexpected situations.
          </p>
        </header>

        <ListsProvider>
          <ReadyCard className="mb-6" />
        </ListsProvider>

        <section aria-labelledby="tools-title" className="mb-10">
          <h2 id="tools-title" className="pbr-display mb-3 text-xl font-black sm:text-2xl">Plan and prepare</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="flex h-full min-h-[5.5rem] items-start gap-3 rounded-2xl border-2 border-[#26324c] bg-[#141d2e] px-4 py-3 transition hover:border-[#F97316]">
                  <span aria-hidden className="text-2xl leading-none">{t.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-black text-[#e8edf5]">{t.title}</span>
                    <span className="mt-0.5 block text-sm font-semibold leading-5 text-[#94a3b8]">{t.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="guides-title" className="mb-10">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 id="guides-title" className="pbr-display text-xl font-black sm:text-2xl">Guides</h2>
            <Link href="/guides" className="shrink-0 text-sm font-black pbr-accent">All guides →</Link>
          </div>
          <p className="mb-3 max-w-2xl text-sm font-semibold leading-6 text-[#94a3b8]">
            Water storage, power outages, winter storms, emergency kits, the car, pets and food, from official sources.
          </p>
          <ul className="flex flex-wrap gap-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#26324c] bg-[#141d2e] px-3 text-sm font-bold text-[#e8edf5]">
                  <span aria-hidden>{g.emoji}</span>{g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="border-t border-[#26324c] pt-6 text-center">
          <p className="mx-auto max-w-xl text-xs font-semibold leading-6 text-[#94a3b8]">
            General preparedness information, not professional or medical advice. In any emergency, call your local
            emergency number and follow official guidance from local authorities.
          </p>
        </div>
      </div>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", name: "PleaseBeReady", url: SITE },
          { "@type": "Organization", name: "PleaseBeReady", url: SITE, logo: `${SITE}/icons/pbr-512.png`, parentOrganization: { "@type": "Organization", name: "Open Mirror LLC", url: "https://openmirrorllc.com" } },
        ],
      }} />
    </main>
  );
}
