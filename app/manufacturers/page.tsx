import type { Metadata } from "next";
import { ManufacturersView } from "@/components/views/ManufacturersView";

export const metadata: Metadata = {
  title: "For Manufacturers",
  description: "Partnership models, settlement and logistics for Chinese manufacturers selling in East Africa.",
};

export default function Page() {
  return <ManufacturersView />;
}
