import type { Metadata } from "next";
import { ContactView } from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the China and Kigali teams by WeChat, WhatsApp or email.",
};

export default function Page() {
  return <ContactView />;
}
