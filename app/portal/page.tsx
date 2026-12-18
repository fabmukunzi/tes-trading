import type { Metadata } from "next";
import { PortalView } from "@/components/views/PortalView";

export const metadata: Metadata = {
  title: "Manufacturer Portal",
  description: "Inventory, sales and payouts for partner manufacturers.",
};

export default function Page() {
  return <PortalView />;
}
