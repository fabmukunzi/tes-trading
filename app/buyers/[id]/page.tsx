import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { ProductDetailView } from "@/components/views/ProductDetailView";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProduct(params.id);
  return product ? { title: product.name, description: product.summary } : { title: "Product not found" };
}

export default function Page({ params }: Props) {
  const product = getProduct(params.id);
  if (!product) notFound();
  return <ProductDetailView product={product} />;
}
