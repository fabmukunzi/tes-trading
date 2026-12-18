import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "The local business partner and distribution arm of Chinese manufacturers in Africa.",
};

export default function Page() {
  return <AboutView />;
}
