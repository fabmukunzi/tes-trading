import type { Metadata } from "next";
import { ApplyView } from "@/components/views/ApplyView";

export const metadata: Metadata = {
  title: "Manufacturer Application",
  description: "Apply to sell your products through our Kigali warehouse and showroom.",
};

export default function Page() {
  return <ApplyView />;
}
