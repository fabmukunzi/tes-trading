import Link from "next/link";
import type { Product } from "@/data/products";
import { productImage } from "@/data/images";
import { Photo } from "./Photo";

export function ShowroomBadge({ inShowroom }: { inShowroom: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-700">
      <span className={`h-2 w-2 rounded-full ${inShowroom ? "bg-brand-500" : "bg-ink-300"}`} aria-hidden="true" />
      {inShowroom ? "Available in Kigali showroom" : "Ships to order"}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/buyers/${product.id}`} className="group block">
      <Photo image={productImage(product)} tag={product.inShowroom ? "In showroom" : undefined} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-square" />
      <h3 className="mt-4 text-[17px] font-semibold leading-snug text-ink-950 transition group-hover:text-brand-600">{product.name}</h3>
      <p className="mt-1 text-sm text-ink-500">{product.category}</p>
    </Link>
  );
}
