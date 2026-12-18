import type { Metadata } from "next";
import { ShowroomView } from "@/components/views/ShowroomView";

export const metadata: Metadata = {
  title: "Showroom & Warehouse",
  description: "Visit the product showroom and distribution warehouse in Kigali, Rwanda.",
};

export default function Page() {
  return <ShowroomView />;
}
