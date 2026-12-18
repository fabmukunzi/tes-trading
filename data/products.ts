/**
 * SAMPLE catalogue for the buyer side of the prototype.
 * Manufacturers and products are fictional. Buyer pages are English-only for now.
 */
export type Category =
  | "Solar & Energy"
  | "Home Appliances"
  | "Building & Hardware"
  | "Agriculture"
  | "Electronics"
  | "Kitchen & Hospitality";

export const categories: Category[] = [
  "Solar & Energy",
  "Home Appliances",
  "Building & Hardware",
  "Agriculture",
  "Electronics",
  "Kitchen & Hospitality",
];

export type Product = {
  id: string;
  name: string;
  category: Category;
  manufacturer: string;
  origin: string;
  summary: string;
  description: string;
  inShowroom: boolean;
  demo: boolean;
  moq: string;
  warranty: string;
  certifications: string[];
  specs: { label: string; value: string }[];
  /** Two colours used for the placeholder photo block. */
  tone: [string, string];
};

export const products: Product[] = [
  {
    id: "solar-home-kit-40w",
    name: "Solar Home Lighting Kit 40W",
    category: "Solar & Energy",
    manufacturer: "Haoyu New Energy (sample)",
    origin: "Shenzhen, Guangdong",
    summary: "Panel, lithium battery, 4 LED lamps and USB charging in one box.",
    description:
      "A complete off-grid lighting kit for households and small shops. The 40W panel charges a 12Ah lithium battery that runs four LED lamps for up to 8 hours and charges phones over USB. Popular with rural retailers and SACCOs who resell on instalments.",
    inShowroom: true,
    demo: true,
    moq: "10 kits",
    warranty: "24 months, serviced in Kigali",
    certifications: ["CE", "RoHS", "IEC 62257"],
    specs: [
      { label: "Panel", value: "40W monocrystalline" },
      { label: "Battery", value: "12.8V 12Ah LiFePO4" },
      { label: "Lamps", value: "4 × 3W LED, 5 m cable each" },
      { label: "Outputs", value: "2 × USB 5V, 1 × DC 12V" },
      { label: "Carton", value: "1 kit / carton, 7.2 kg" },
    ],
    tone: ["#174A33", "#E3AE12"],
  },
  {
    id: "solar-street-light-100w",
    name: "All-in-One Solar Street Light 100W",
    category: "Solar & Energy",
    manufacturer: "Haoyu New Energy (sample)",
    origin: "Shenzhen, Guangdong",
    summary: "Integrated panel, battery and motion sensor. No trenching or wiring.",
    description:
      "Integrated street light for compounds, schools, estates and district roads. Dusk-to-dawn operation with a motion sensor that dims the lamp when nobody is nearby to stretch battery life through cloudy days.",
    inShowroom: true,
    demo: true,
    moq: "6 units",
    warranty: "36 months",
    certifications: ["CE", "IP65", "ISO 9001 factory"],
    specs: [
      { label: "Output", value: "100W LED, 9,000 lm" },
      { label: "Battery", value: "LiFePO4 30Ah" },
      { label: "Autonomy", value: "2–3 cloudy days" },
      { label: "Mounting height", value: "6–8 m" },
      { label: "Protection", value: "IP65" },
    ],
    tone: ["#0F3323", "#F5C83B"],
  },
  {
    id: "rechargeable-fan-16",
    name: 'Rechargeable Standing Fan 16"',
    category: "Home Appliances",
    manufacturer: "Ningbo Lifeng Electric (sample)",
    origin: "Ningbo, Zhejiang",
    summary: "AC/DC fan with built-in battery, LED light and solar input.",
    description:
      "Runs on mains power and switches to its own battery during outages. A solar input lets it charge from a small panel. A steady seller for households, salons and kiosks.",
    inShowroom: true,
    demo: true,
    moq: "20 units",
    warranty: "12 months",
    certifications: ["CE", "CB"],
    specs: [
      { label: "Blade", value: '16" / 5 blades' },
      { label: "Battery", value: "12V 7Ah, up to 9 h on low" },
      { label: "Power", value: "AC 220–240V / DC 12V / solar" },
      { label: "Extras", value: "LED night light, USB out" },
    ],
    tone: ["#2A5C45", "#AFC5B9"],
  },
  {
    id: "chest-freezer-200l",
    name: "Chest Freezer 200L",
    category: "Home Appliances",
    manufacturer: "Ningbo Lifeng Electric (sample)",
    origin: "Ningbo, Zhejiang",
    summary: "Low-voltage start compressor built for unstable grids.",
    description:
      "A 200-litre chest freezer with a wide-voltage compressor that starts reliably from 160V. Used by butcheries, fishmongers, bars and small supermarkets.",
    inShowroom: true,
    demo: false,
    moq: "5 units",
    warranty: "24 months compressor",
    certifications: ["CE", "CB", "ISO 9001 factory"],
    specs: [
      { label: "Capacity", value: "200 L" },
      { label: "Voltage range", value: "160–260V" },
      { label: "Refrigerant", value: "R600a" },
      { label: "Holdover", value: "Up to 60 h without power" },
    ],
    tone: ["#33694F", "#D5E0DA"],
  },
  {
    id: "cordless-drill-20v",
    name: "Cordless Drill Set 20V",
    category: "Building & Hardware",
    manufacturer: "Yongkang Hengtai Tools (sample)",
    origin: "Yongkang, Zhejiang",
    summary: "Brushless drill with two batteries, charger and 24-piece bit set.",
    description:
      "A contractor-grade brushless drill supplied with two 2.0Ah batteries so work does not stop while one is charging. Try it on timber, steel and masonry at the showroom test bench.",
    inShowroom: true,
    demo: true,
    moq: "12 sets",
    warranty: "12 months",
    certifications: ["CE", "GS"],
    specs: [
      { label: "Motor", value: "Brushless, 45 Nm" },
      { label: "Chuck", value: "13 mm keyless" },
      { label: "Batteries", value: "2 × 20V 2.0Ah Li-ion" },
      { label: "Case", value: "Blow-moulded carry case" },
    ],
    tone: ["#0F3323", "#D0312D"],
  },
  {
    id: "led-floodlight-50w",
    name: "LED Floodlight 50W",
    category: "Building & Hardware",
    manufacturer: "Zhongshan Mingda Lighting (sample)",
    origin: "Zhongshan, Guangdong",
    summary: "Die-cast aluminium, IP66, surge protected.",
    description:
      "A weatherproof floodlight for sites, warehouses, yards and security lighting. Built-in surge protection handles the voltage spikes that kill cheaper fittings.",
    inShowroom: true,
    demo: false,
    moq: "40 units",
    warranty: "24 months",
    certifications: ["CE", "RoHS", "IP66"],
    specs: [
      { label: "Output", value: "50W, 5,500 lm" },
      { label: "Colour temp.", value: "6500K" },
      { label: "Surge protection", value: "4 kV" },
      { label: "Carton", value: "20 units / carton" },
    ],
    tone: ["#174A33", "#FBE08A"],
  },
  {
    id: "knapsack-sprayer-16l",
    name: "Battery Knapsack Sprayer 16L",
    category: "Agriculture",
    manufacturer: "Taizhou Lvye Agri-Machinery (sample)",
    origin: "Taizhou, Zhejiang",
    summary: "Electric pump sprayer. One charge covers a full working day.",
    description:
      "Replaces manual pumping with a rechargeable diaphragm pump. Supplied with four nozzle types for coffee, tea, maize and vegetable plots. Spare pumps and batteries are stocked in Kigali.",
    inShowroom: true,
    demo: true,
    moq: "20 units",
    warranty: "12 months",
    certifications: ["CE", "ISO 9001 factory"],
    specs: [
      { label: "Tank", value: "16 L" },
      { label: "Battery", value: "12V 8Ah" },
      { label: "Working time", value: "6–8 h per charge" },
      { label: "Pressure", value: "0.2–0.45 MPa" },
    ],
    tone: ["#2A5C45", "#B88A08"],
  },
  {
    id: "solar-water-pump-750w",
    name: "Solar Submersible Pump 750W",
    category: "Agriculture",
    manufacturer: "Taizhou Lvye Agri-Machinery (sample)",
    origin: "Taizhou, Zhejiang",
    summary: "DC borehole pump with MPPT controller. Panels sold separately.",
    description:
      "A stainless-steel DC pump for boreholes and irrigation. The MPPT controller starts the pump early in the morning and protects against dry running.",
    inShowroom: false,
    demo: false,
    moq: "4 units",
    warranty: "18 months",
    certifications: ["CE", "IEC 62253"],
    specs: [
      { label: "Max head", value: "80 m" },
      { label: "Max flow", value: "3.5 m³/h" },
      { label: "Outlet", value: '1.25"' },
      { label: "Controller", value: "MPPT with dry-run protection" },
    ],
    tone: ["#0F3323", "#7FA391"],
  },
  {
    id: "smart-tv-43",
    name: '43" Smart LED TV',
    category: "Electronics",
    manufacturer: "Guangzhou Xinrui Display (sample)",
    origin: "Guangzhou, Guangdong",
    summary: "Android TV, tempered-glass screen, free-to-air decoder built in.",
    description:
      "A full-HD smart TV with a toughened front glass and a built-in DVB-T2/S2 tuner, so buyers do not need a separate decoder for free-to-air channels.",
    inShowroom: true,
    demo: true,
    moq: "10 units",
    warranty: "12 months, panel included",
    certifications: ["CE", "CB"],
    specs: [
      { label: "Panel", value: '43" FHD 1920×1080' },
      { label: "System", value: "Android TV 11" },
      { label: "Tuner", value: "DVB-T2 / S2" },
      { label: "Voltage", value: "100–240V" },
    ],
    tone: ["#06170F", "#557A69"],
  },
  {
    id: "power-bank-20000",
    name: "Power Bank 20,000 mAh",
    category: "Electronics",
    manufacturer: "Guangzhou Xinrui Display (sample)",
    origin: "Guangzhou, Guangdong",
    summary: "22.5W fast charge, LED display, retail blister pack.",
    description:
      "Tested true-capacity power bank in retail-ready packaging. Display stands for shop counters are available with orders of 100 units or more.",
    inShowroom: false,
    demo: false,
    moq: "50 units",
    warranty: "6 months",
    certifications: ["CE", "RoHS", "UN38.3"],
    specs: [
      { label: "Capacity", value: "20,000 mAh" },
      { label: "Output", value: "22.5W, USB-A ×2, USB-C" },
      { label: "Display", value: "LED percentage" },
      { label: "Carton", value: "40 units / carton" },
    ],
    tone: ["#174A33", "#E2574B"],
  },
  {
    id: "commercial-blender-2l",
    name: "Commercial Blender 2L",
    category: "Kitchen & Hospitality",
    manufacturer: "Foshan Jiamei Kitchenware (sample)",
    origin: "Foshan, Guangdong",
    summary: "1500W motor and unbreakable jar for juice bars and restaurants.",
    description:
      "A heavy-duty blender built for juice bars, hotels and restaurants. The polycarbonate jar survives drops and the copper motor handles continuous service.",
    inShowroom: true,
    demo: true,
    moq: "12 units",
    warranty: "12 months motor",
    certifications: ["CE", "CB", "LFGB"],
    specs: [
      { label: "Motor", value: "1500W pure copper" },
      { label: "Jar", value: "2 L polycarbonate" },
      { label: "Speed", value: "Variable + pulse" },
      { label: "Blades", value: "6-leaf stainless steel" },
    ],
    tone: ["#2A5C45", "#F5C83B"],
  },
  {
    id: "gas-cooker-4-burner",
    name: "4-Burner Gas Cooker with Oven",
    category: "Kitchen & Hospitality",
    manufacturer: "Foshan Jiamei Kitchenware (sample)",
    origin: "Foshan, Guangdong",
    summary: "Free-standing 60 cm cooker with cast-iron pan supports.",
    description:
      "A free-standing LPG cooker with four burners and a 62-litre oven. Supplied with regulator fittings common in Rwanda and neighbouring markets.",
    inShowroom: true,
    demo: false,
    moq: "5 units",
    warranty: "12 months",
    certifications: ["CE", "ISO 9001 factory"],
    specs: [
      { label: "Size", value: "60 × 60 × 85 cm" },
      { label: "Burners", value: "4 gas, auto ignition" },
      { label: "Oven", value: "62 L gas oven with grill" },
      { label: "Finish", value: "Stainless steel" },
    ],
    tone: ["#33694F", "#EAE3D3"],
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
