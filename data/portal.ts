import type { L } from "@/i18n";

/**
 * SAMPLE data for the manufacturer portal mock.
 * The manufacturer, products and all figures are fictional.
 * Shapes are kept close to what an API would return so they are easy to swap.
 */
export const portalAccount = {
  company: { en: "Ningbo Lifeng Electric Co., Ltd. (sample)", zh: "宁波利丰电器有限公司（示例）" } as L,
  model: { en: "Consignment", zh: "寄售" } as L,
  /** Manufacturer share of the local sale price under the sample contract. */
  share: 0.78,
  /** Indicative conversion used for the sample figures. */
  fx: { rwfPerRmb: 204 },
  since: "2027-03",
};

export type InventoryItem = {
  sku: string;
  name: L;
  received: number;
  sold: number;
  inStock: number;
  onDisplay: number;
  /** Local selling price per unit in RWF */
  priceRwf: number;
  status: "healthy" | "low" | "slow";
};

export const inventory: InventoryItem[] = [
  {
    sku: "LF-FAN-16R",
    name: { en: 'Rechargeable Standing Fan 16"', zh: "16寸充电式落地扇" },
    received: 1200,
    sold: 864,
    inStock: 336,
    onDisplay: 6,
    priceRwf: 62000,
    status: "healthy",
  },
  {
    sku: "LF-KET-18",
    name: { en: "Electric Kettle 1.8L", zh: "1.8升电热水壶" },
    received: 2000,
    sold: 1630,
    inStock: 370,
    onDisplay: 8,
    priceRwf: 18500,
    status: "low",
  },
  {
    sku: "LF-BLD-15",
    name: { en: "Table Blender 1.5L", zh: "1.5升台式搅拌机" },
    received: 900,
    sold: 412,
    inStock: 488,
    onDisplay: 5,
    priceRwf: 39000,
    status: "healthy",
  },
  {
    sku: "LF-FRZ-200",
    name: { en: "Chest Freezer 200L", zh: "200升卧式冷柜" },
    received: 180,
    sold: 97,
    inStock: 83,
    onDisplay: 3,
    priceRwf: 385000,
    status: "healthy",
  },
  {
    sku: "LF-ACL-40",
    name: { en: "Evaporative Air Cooler 40L", zh: "40升蒸发式冷风机" },
    received: 300,
    sold: 241,
    inStock: 59,
    onDisplay: 2,
    priceRwf: 148000,
    status: "low",
  },
  {
    sku: "LF-IND-20",
    name: { en: "Induction Cooker 2000W", zh: "2000瓦电磁炉" },
    received: 600,
    sold: 188,
    inStock: 412,
    onDisplay: 4,
    priceRwf: 54000,
    status: "slow",
  },
];

/** Monthly local sales. revenueRwf is in millions of RWF. */
export const monthlySales: { month: L; units: number; revenueRwfM: number }[] = [
  { month: { en: "Jul", zh: "7月" }, units: 420, revenueRwfM: 18.4 },
  { month: { en: "Aug", zh: "8月" }, units: 500, revenueRwfM: 22.1 },
  { month: { en: "Sep", zh: "9月" }, units: 470, revenueRwfM: 20.7 },
  { month: { en: "Oct", zh: "10月" }, units: 620, revenueRwfM: 27.9 },
  { month: { en: "Nov", zh: "11月" }, units: 690, revenueRwfM: 31.2 },
  { month: { en: "Dec", zh: "12月" }, units: 732, revenueRwfM: 36.5 },
];

export type Payout = {
  id: string;
  period: L;
  amountRmb: number;
  status: "paid" | "processing" | "accruing";
  date: L;
};

export const payouts: Payout[] = [
  { id: "ST-2027-12", period: { en: "December", zh: "12月" }, amountRmb: 139560, status: "accruing", date: { en: "Closes 31 Dec", zh: "12月31日结账" } },
  { id: "ST-2027-11", period: { en: "November", zh: "11月" }, amountRmb: 119290, status: "processing", date: { en: "Due 15 Dec", zh: "12月15日付款" } },
  { id: "ST-2027-10", period: { en: "October", zh: "10月" }, amountRmb: 106680, status: "paid", date: { en: "Paid 14 Nov", zh: "11月14日已付" } },
  { id: "ST-2027-09", period: { en: "September", zh: "9月" }, amountRmb: 79150, status: "paid", date: { en: "Paid 15 Oct", zh: "10月15日已付" } },
  { id: "ST-2027-08", period: { en: "August", zh: "8月" }, amountRmb: 84500, status: "paid", date: { en: "Paid 13 Sep", zh: "9月13日已付" } },
  { id: "ST-2027-07", period: { en: "July", zh: "7月" }, amountRmb: 70350, status: "paid", date: { en: "Paid 15 Aug", zh: "8月15日已付" } },
];

export const insights: { tag: L; title: L; body: L; source: L }[] = [
  {
    tag: { en: "Product feedback", zh: "产品反馈" },
    title: { en: "Buyers ask for a UK-type (Type G) plug on the kettle", zh: "买家希望电热水壶配英标（G型）插头" },
    body: {
      en: "31 of 48 retail buyers this month asked for a Type G plug. Most are buying an adapter at the counter. Fitting Type G at the factory would remove a common objection.",
      zh: "本月 48 位零售买家中有 31 位询问是否有 G 型插头，多数人需在柜台另购转换器。建议出厂即配 G 型插头，可消除这一常见顾虑。",
    },
    source: { en: "Showroom sales team", zh: "展厅销售团队" },
  },
  {
    tag: { en: "Pricing", zh: "定价" },
    title: { en: "Induction cooker is priced above the local comfort zone", zh: "电磁炉定价高于当地心理价位" },
    body: {
      en: "Demonstrations convert well, but walk-in buyers compare against gas. A bundle with a compatible pot at RWF 59,000 tested better than the cooker alone at RWF 54,000.",
      zh: "现场演示转化率不错，但散客会与燃气灶比较。测试显示，搭配适用锅具以 59,000 卢郎套装销售，比单机 54,000 卢郎更受欢迎。",
    },
    source: { en: "Two-week price test", zh: "两周价格测试" },
  },
  {
    tag: { en: "Demand signal", zh: "需求信号" },
    title: { en: "Air coolers are selling out ahead of the dry season", zh: "旱季来临前冷风机接近售罄" },
    body: {
      en: "59 units left and three wholesale enquiries open for 40+ units each. A replenishment shipment of 400 units is recommended before February.",
      zh: "库存仅剩 59 台，另有三笔各 40 台以上的批发询盘待确认。建议在 2 月前补货 400 台。",
    },
    source: { en: "Inventory system", zh: "库存系统" },
  },
  {
    tag: { en: "Regional", zh: "区域市场" },
    title: { en: "Ugandan traders are asking about the rechargeable fan", zh: "乌干达商户咨询充电式风扇" },
    body: {
      en: "Four traders from Kampala and Kabale visited the showroom this quarter. Cross-border wholesale could start before the Uganda branch opens.",
      zh: "本季度有四位来自坎帕拉和卡巴莱的商户到访展厅。在乌干达分支开业之前，即可先行开展跨境批发。",
    },
    source: { en: "Showroom visitor log", zh: "展厅来访记录" },
  },
];

export const demos: { date: L; title: L; audience: L; status: "confirmed" | "planned" }[] = [
  {
    date: { en: "Sat 9 Jan", zh: "1月9日 周六" },
    title: { en: "Induction cooking live demo with a local chef", zh: "电磁炉烹饪现场演示（本地厨师主讲）" },
    audience: { en: "Retail customers · 60 expected", zh: "零售顾客 · 预计 60 人" },
    status: "confirmed",
  },
  {
    date: { en: "Thu 21 Jan", zh: "1月21日 周四" },
    title: { en: "Wholesale open day: cooling and refrigeration", zh: "批发开放日：制冷与冷藏专场" },
    audience: { en: "Distributors and shop owners · 25 invited", zh: "经销商及店主 · 邀请 25 位" },
    status: "confirmed",
  },
  {
    date: { en: "Feb (date to be set)", zh: "2月（日期待定）" },
    title: { en: "Factory engineer visit and after-sales training", zh: "厂方工程师到访及售后培训" },
    audience: { en: "TES service technicians", zh: "TES 售后技术人员" },
    status: "planned",
  },
];
