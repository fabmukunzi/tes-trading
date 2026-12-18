"use client";

import Link from "next/link";
import { Award, CalendarDays, ChevronRight, Factory, PlayCircle, ShieldCheck, Truck } from "lucide-react";
import { products, type Product } from "@/data/products";
import { productImage } from "@/data/images";
import { Photo } from "@/components/ui/Photo";
import { SampleTag } from "@/components/ui/Bits";
import { ProductCard, ShowroomBadge } from "@/components/ui/ProductCard";
import { SimpleForm } from "@/components/ui/SimpleForm";

export function ProductDetailView({ product }: { product: Product }) {
  const related = [
    ...products.filter((p) => p.category === product.category && p.id !== product.id),
    ...products.filter((p) => p.category !== product.category && p.inShowroom),
  ].slice(0, 3);

  return (
    <>
      <div className="border-b border-ink-100 bg-white">
        <nav aria-label="Breadcrumb" className="container-page flex flex-wrap items-center gap-1.5 py-4 text-sm text-ink-500">
          <Link href="/buyers" className="hover:text-ink-900">
            Catalogue
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/buyers#catalogue" className="hover:text-ink-900">
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-ink-900" aria-current="page">
            {product.name}
          </span>
        </nav>
      </div>

      <section className="py-10 sm:py-14">
        <div className="container-page grid gap-10 lg:grid-cols-[1.05fr_1fr]">
          {/* Gallery */}
          <div>
            <Photo image={productImage(product)} tag={product.category} priority className="aspect-[4/3]" />
            {productImage(product) && <p className="mt-3 text-xs text-ink-400">Illustrative stock image, not the actual product.</p>}
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <ShowroomBadge inShowroom={product.inShowroom} />
              {product.demo && (
                <span className="badge bg-gold-300/40 text-gold-700">
                  <PlayCircle className="h-3 w-3" aria-hidden="true" />
                  Live demo available
                </span>
              )}
              <SampleTag label="Sample product" />
            </div>
            <h1 className="mt-4 text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl">{product.name}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-600">
              <Factory className="h-4 w-4 text-ink-400" aria-hidden="true" />
              {product.manufacturer}
              <span className="text-ink-300">·</span>
              {product.origin}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-700">{product.description}</p>

            <div className="mt-7 rounded-2xl border border-ink-100 bg-white p-5">
              <p className="text-sm text-ink-500">Wholesale price</p>
              <p className="mt-0.5 text-2xl font-semibold text-ink-950">On request</p>
              <p className="mt-1 text-sm text-ink-600">Tiered pricing by quantity. Minimum order: {product.moq}.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#product-enquiry" className="btn btn-primary">
                  Request wholesale price
                </a>
                <Link href="/buyers#visit" className="btn btn-outline">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Book a showroom visit
                </Link>
              </div>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { Icon: Truck, label: "Minimum order", value: product.moq },
                { Icon: ShieldCheck, label: "Warranty", value: product.warranty },
                { Icon: Award, label: "Certifications", value: product.certifications.join(" · ") },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="rounded-xl bg-sand-100 p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-900">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-14 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="card self-start p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Specifications</h2>
            <dl className="mt-5 divide-y divide-ink-100 text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[9rem_1fr] gap-4 py-3">
                  <dt className="text-ink-500">{s.label}</dt>
                  <dd className="font-medium text-ink-900">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-ink-400">Specifications are sample data for this prototype.</p>
          </div>

          <div id="product-enquiry" className="card p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink-950">Request wholesale price</h2>
            <p className="mt-1.5 text-[15px] text-ink-600">
              Enquiry for <span className="font-semibold text-ink-900">{product.name}</span>. We reply within one working day.
            </p>
            <div className="mt-6">
              <SimpleForm
                key={product.id}
                id="pe"
                kind="product-enquiry"
                extra={{ productId: product.id }}
                submitLabel="Send enquiry"
                successTitle="Enquiry received"
                successBody={`Thank you. Our Kigali sales team will send pricing for the ${product.name} within one working day.`}
                fields={[
                  { name: "name", label: "Full name", required: true },
                  { name: "company", label: "Business name" },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "phone", label: "Phone / WhatsApp", type: "tel", placeholder: "+250" },
                  { name: "quantity", label: "Quantity needed", required: true, placeholder: product.moq, full: true },
                  { name: "message", label: "Message", type: "textarea", placeholder: "Delivery location, timing, questions…" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold text-ink-950">You may also be interested in</h2>
            <Link href="/buyers#catalogue" className="text-sm font-semibold text-forest-700 hover:text-forest-600">
              All products →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
