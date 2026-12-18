"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, products, type Category } from "@/data/products";
import { PageHero, SectionHeading } from "@/components/ui/Bits";
import { ProductCard } from "@/components/ui/ProductCard";
import { SimpleForm } from "@/components/ui/SimpleForm";

/** Buyer pages are English-only for now (French planned), so copy lives here rather than in the dictionaries. */
const BUSINESS_TYPES = ["Wholesaler / distributor", "Retail shop", "Contractor / installer", "Hotel / restaurant", "Institution / NGO", "Individual"];

export function BuyersView() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const [showroomOnly, setShowroomOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!showroomOnly || p.inShowroom) &&
        (!q || `${p.name} ${p.manufacturer} ${p.summary} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [category, query, showroomOnly]);

  const count = (c: Category | "All") => (c === "All" ? products.length : products.filter((p) => p.category === c).length);

  return (
    <>
      <PageHero eyebrow="For wholesale & retail buyers" title="See it before you buy it" sub="Factory-direct products on the floor in Kigali. Visit the showroom or send a wholesale enquiry.">
        <a href="#catalogue" className="btn btn-primary">
          Browse the catalogue
        </a>
        <a href="#visit" className="btn btn-outline">
          Book a showroom visit
        </a>
      </PageHero>

      {/* Three promises */}
      <section className="pt-16 sm:pt-20">
        <div className="container-page grid gap-8 border-t border-ink-200 pt-10 sm:grid-cols-3">
          {[
            { title: "See, touch and test", body: "Every showroom product is unboxed and powered on." },
            { title: "Stock held in Kigali", body: "Take goods the same day." },
            { title: "Local warranty", body: "After-sales service from our own team." },
          ].map(({ title, body }, i) => (
            <div key={title}>
              <span className="font-mono text-sm text-brand-600">0{i + 1}</span>
              <h2 className="mt-3 text-lg font-semibold text-ink-950">{title}</h2>
              <p className="mt-1 text-[15px] text-ink-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="section">
        <div className="container-page">
          <SectionHeading title="In the showroom" />
          <p className="mt-3 text-xs text-ink-400">Wholesale prices on request. Sample catalogue: products are illustrative.</p>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {(["All", ...categories] as const).map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`chip ${category === c ? "chip-active" : ""}`}>
                  {c}
                  <span className={`text-[11px] tabular-nums ${category === c ? "text-ink-300" : "text-ink-400"}`}>{count(c)}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products"
                  className="field-input w-full py-2 pl-9 sm:w-56"
                />
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-ink-700">
                <input type="checkbox" checked={showroomOnly} onChange={(e) => setShowroomOnly(e.target.checked)} className="h-4 w-4 accent-ink-900" />
                In showroom only
              </label>
            </div>
          </div>

          <p className="mt-6 text-sm text-ink-500" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>

          {filtered.length ? (
            <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="tile mt-4 p-12 text-center">
              <p className="text-base font-semibold text-ink-950">No products match your filters</p>
              <p className="mt-1 text-sm text-ink-600">Try another category, or tell us what you are looking for.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                    setShowroomOnly(false);
                  }}
                >
                  Clear filters
                </button>
                <a href="#enquiry" className="btn btn-sm btn-dark">
                  Send an enquiry
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Forms */}
      <section className="section bg-sand-100">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div id="visit" className="rounded-[1.75rem] bg-white p-6 sm:p-9">
            <h2 className="text-2xl font-semibold text-ink-950">Book a showroom visit</h2>
            <p className="mt-2 text-[15px] text-ink-600">We will have the products set up and an adviser ready.</p>
            <div className="mt-7">
              <SimpleForm
                id="visit"
                kind="visit"
                submitLabel="Request visit"
                successTitle="Visit requested"
                successBody="Thank you. We will confirm your visit by phone or WhatsApp within one working day."
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, placeholder: "+250" },
                  { name: "email", label: "Email", type: "email" },
                  { name: "company", label: "Business name" },
                  { name: "date", label: "Preferred date", type: "date", required: true },
                  { name: "visitors", label: "Number of visitors", type: "select", options: ["1", "2–3", "4–6", "More than 6"] },
                  { name: "interest", label: "What would you like to see?", type: "select", required: true, options: [...categories, "Everything"], full: true },
                  { name: "notes", label: "Notes", type: "textarea", placeholder: "Specific products, quantities, questions…" },
                ]}
              />
            </div>
          </div>

          <div id="enquiry" className="rounded-[1.75rem] bg-white p-6 sm:p-9">
            <h2 className="text-2xl font-semibold text-ink-950">Wholesale enquiry</h2>
            <p className="mt-2 text-[15px] text-ink-600">Send products and quantities. We quote within one working day.</p>
            <div className="mt-7">
              <SimpleForm
                id="enquiry"
                kind="wholesale"
                submitLabel="Send enquiry"
                successTitle="Enquiry received"
                successBody="Thank you. Our Kigali sales team will send you a quotation within one working day."
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "company", label: "Business name", required: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "phone", label: "Phone / WhatsApp", type: "tel", placeholder: "+250" },
                  { name: "type", label: "Type of business", type: "select", required: true, options: BUSINESS_TYPES },
                  { name: "country", label: "Country", type: "select", required: true, options: ["Rwanda", "Uganda", "Kenya", "Tanzania", "Burundi", "DR Congo", "Other"] },
                  { name: "products", label: "Products and quantities", type: "textarea", required: true, placeholder: "e.g. 40 × Solar Home Lighting Kit 40W, 20 × Rechargeable Standing Fan" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
