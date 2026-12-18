import type { L } from "@/i18n";

/**
 * Simplified geometry for the East Africa schematic map.
 * Coordinates are [longitude, latitude], hand-simplified. Not for navigation.
 */
type Point = [number, number];

export const mapCountries: { id: string; label: L; labelAt: Point; shape: Point[] }[] = [
  {
    id: "cd",
    label: { en: "DR Congo", zh: "刚果（金）" },
    labelAt: [27.9, -5.2],
    shape: [[26.5, 5.0], [27.5, 5.0], [29.5, 4.6], [30.9, 3.5], [30.75, 2.4], [31.3, 2.15], [29.95, 0.8], [29.6, -0.5], [29.6, -1.4], [28.9, -2.4], [29.0, -2.75], [29.2, -3.3], [29.35, -4.4], [29.6, -6.1], [30.4, -7.3], [30.7, -8.2], [28.9, -8.5], [28.4, -9.3], [28.6, -10.5], [28.4, -12.0], [26.5, -12.0]],
  },
  {
    id: "ug",
    label: { en: "Uganda", zh: "乌干达" },
    labelAt: [32.5, 1.9],
    shape: [[29.6, -1.4], [29.6, -0.5], [29.95, 0.8], [31.3, 2.15], [30.75, 2.4], [30.9, 3.5], [31.8, 3.8], [34.0, 4.2], [34.45, 3.7], [35.0, 1.9], [34.0, 0.2], [33.9, -1.0], [30.5, -1.05]],
  },
  {
    id: "ke",
    label: { en: "Kenya", zh: "肯尼亚" },
    labelAt: [38.0, 1.2],
    shape: [[33.9, -1.0], [34.0, 0.2], [35.0, 1.9], [34.45, 3.7], [34.0, 4.2], [35.9, 4.6], [36.9, 4.4], [38.1, 3.6], [39.5, 3.4], [40.8, 4.2], [41.9, 3.95], [41.0, 2.8], [41.0, -0.8], [41.55, -1.65], [40.2, -2.7], [39.2, -4.65], [37.6, -3.0]],
  },
  {
    id: "tz",
    label: { en: "Tanzania", zh: "坦桑尼亚" },
    labelAt: [35.0, -8.3],
    shape: [[30.5, -1.05], [33.9, -1.0], [37.6, -3.0], [39.2, -4.65], [38.8, -6.0], [39.5, -6.9], [39.3, -8.3], [40.4, -10.4], [38.5, -11.4], [36.0, -11.6], [34.9, -11.5], [34.6, -9.6], [33.9, -9.5], [32.9, -9.3], [31.0, -8.6], [30.4, -7.3], [29.6, -6.1], [29.35, -4.4], [29.8, -4.45], [30.85, -3.3], [30.5, -2.4], [30.85, -2.35], [30.85, -1.6]],
  },
  {
    id: "bi",
    label: { en: "Burundi", zh: "布隆迪" },
    labelAt: [29.95, -3.5],
    shape: [[29.0, -2.75], [29.9, -2.8], [30.5, -2.4], [30.85, -3.3], [29.8, -4.45], [29.35, -4.4], [29.2, -3.3]],
  },
  {
    id: "rw",
    label: { en: "Rwanda", zh: "卢旺达" },
    labelAt: [29.9, -1.95],
    shape: [[28.9, -2.4], [29.6, -1.4], [30.5, -1.05], [30.85, -1.6], [30.85, -2.35], [30.5, -2.4], [29.9, -2.8], [29.0, -2.75]],
  },
];

export const lakeVictoria = { at: [33.2, -1.2] as Point, rx: 1.5, ry: 1.6 };

export const mapCities: { id: string; name: L; at: Point; kind: "hub" | "port" | "city"; anchor: "start" | "end" }[] = [
  { id: "kigali", name: { en: "Kigali", zh: "基加利" }, at: [30.06, -1.95], kind: "hub", anchor: "end" },
  { id: "mombasa", name: { en: "Mombasa", zh: "蒙巴萨" }, at: [39.67, -4.05], kind: "port", anchor: "start" },
  { id: "dar", name: { en: "Dar es Salaam", zh: "达累斯萨拉姆" }, at: [39.28, -6.8], kind: "port", anchor: "end" },
  { id: "kampala", name: { en: "Kampala", zh: "坎帕拉" }, at: [32.58, 0.32], kind: "city", anchor: "start" },
  { id: "nairobi", name: { en: "Nairobi", zh: "内罗毕" }, at: [36.82, -1.29], kind: "city", anchor: "start" },
];

/** Inland road corridors from the two seaports to Kigali. */
export const mapRoutes: { id: string; path: Point[] }[] = [
  { id: "northern", path: [[39.67, -4.05], [36.82, -1.29], [35.3, 0.5], [32.58, 0.32], [31.7, -0.3], [30.65, -0.6], [30.06, -1.95]] },
  { id: "central", path: [[39.28, -6.8], [35.75, -6.17], [32.9, -3.9], [30.78, -2.38], [30.06, -1.95]] },
];
