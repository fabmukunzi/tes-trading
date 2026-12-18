import type { Metadata } from "next";
import { BuyersView } from "@/components/views/BuyersView";

export const metadata: Metadata = {
  title: "For Buyers",
  description: "Browse factory-direct products available in the Kigali showroom. Book a visit or send a wholesale enquiry.",
};

export default function Page() {
  return <BuyersView />;
}
