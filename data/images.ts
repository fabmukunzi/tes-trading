import type { Product } from "./products";

/**
 * Stock placeholder photos (Wikimedia Commons and Unsplash, see CREDITS.md).
 * They do not show the real Kigali site or real products.
 * To replace one, drop a new file in /public/images and update its entry here.
 */
export type Img = { src: string; alt: string; position?: string };

export const images = {
  hero: { src: "/images/hero-yard.jpg", alt: "Truck carrying a container through a port container yard at sunset", position: "60% 60%" },
  cranes: { src: "/images/cranes.jpg", alt: "Port cranes above stacked shipping containers" },
  shipSea: { src: "/images/ship-sea.jpg", alt: "Loaded container ship at sea, seen from the air", position: "60% 50%" },
  port: { src: "/images/port.jpg", alt: "Container terminal seen from above, with stacked containers and cranes" },
  shipPort: { src: "/images/ship-port.jpg", alt: "Container ship being loaded at a port" },
  receiving: { src: "/images/containers.jpg", alt: "Container cranes and stacked containers at a terminal" },
  warehouse: { src: "/images/warehouse-hall.jpg", alt: "Warehouse hall with pallet racking and storage crates" },
  factory: { src: "/images/factory.jpg", alt: "Workers on an electronics assembly line" },
  kigali: { src: "/images/kigali-aerial.jpg", alt: "Aerial view of the Kigali Convention Centre and the city beyond", position: "50% 40%" },
  showroom: { src: "/images/showroom.jpg", alt: "Rows of flat-screen televisions on display in a shop" },
  products: { src: "/images/appliances.jpg", alt: "Refrigerators and freezers lined up for sale" },
} satisfies Record<string, Img>;

const productImages: Record<string, Img> = {
  "solar-home-kit-40w": { src: "/images/solar-home.jpg", alt: "House with solar panels on the roof" },
  "solar-street-light-100w": { src: "/images/street-light.jpg", alt: "Street light with solar panels" },
  "chest-freezer-200l": images.products,
  "cordless-drill-20v": { src: "/images/drill.jpg", alt: "Cordless drill with battery" },
  "led-floodlight-50w": { src: "/images/floodlight.jpg", alt: "LED floodlights on a pole" },
  "knapsack-sprayer-16l": { src: "/images/sprayer.jpg", alt: "Farmer with a crop sprayer" },
  "solar-water-pump-750w": { src: "/images/pump.jpg", alt: "Solar-powered water pump beside a field" },
  "smart-tv-43": images.showroom,
  "power-bank-20000": { src: "/images/power-bank.jpg", alt: "Power bank with charging cable" },
  "commercial-blender-2l": { src: "/images/blender.jpg", alt: "Blender on a kitchen counter" },
};

/** Returns undefined when there is no photo yet; the UI then shows a neutral tile. */
export function productImage(product: Product): Img | undefined {
  return productImages[product.id];
}
