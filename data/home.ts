import type { L } from "@/i18n";

/**
 * SAMPLE figures and testimonials for the prototype.
 * None of these are real. Replace before launch.
 */
export const stats: { value: L | string; label: L; note: L }[] = [
  {
    value: "2,400 m²",
    label: { en: "Warehouse & showroom in Kigali", zh: "基加利仓库及展厅面积" },
    note: { en: "Planned floor area", zh: "规划面积" },
  },
  {
    value: "6",
    label: { en: "East African markets on the roadmap", zh: "规划覆盖的东非市场" },
    note: { en: "Rwanda first", zh: "首站卢旺达" },
  },
  {
    value: "300M+",
    label: { en: "Consumers across the EAC region", zh: "东非共同体区域消费人口" },
    note: { en: "Approximate, incl. DRC", zh: "约数，含刚果（金）" },
  },
  {
    value: { en: "30 days", zh: "30 天" },
    label: { en: "Settlement cycle to manufacturers", zh: "厂家结算周期" },
    note: { en: "Target, per partnership model", zh: "目标值，视合作模式而定" },
  },
];

export const testimonials: { quote: L; name: L; role: L }[] = [
  {
    quote: {
      en: "We had stock sitting in Ningbo and no idea how to reach East Africa. Having a team in Kigali that displays the product and sends us monthly sales statements changed the conversation internally.",
      zh: "我们在宁波有库存积压，却一直找不到进入东非的路径。现在有团队在基加利帮我们陈列产品，每月发送销售对账单，公司内部对非洲市场的态度完全不同了。",
    },
    name: { en: "Export Manager", zh: "外贸经理" },
    role: { en: "Small-appliance manufacturer, Zhejiang", zh: "浙江某小家电制造企业" },
  },
  {
    quote: {
      en: "Before, I had to order from a website and wait two months to find out if the quality was good. Now I can test a solar kit in the showroom and take twenty units the same day.",
      zh: "以前只能在网上下单，等两个月才知道质量好不好。现在可以在展厅现场测试太阳能套装，当天就能提走二十台。",
    },
    name: { en: "Hardware wholesaler", zh: "五金批发商" },
    role: { en: "Nyabugogo market, Kigali", zh: "基加利 Nyabugogo 市场" },
  },
  {
    quote: {
      en: "The customer feedback is the part we did not expect. We changed our plug type and packaging for the second shipment based on what buyers in Rwanda actually asked for.",
      zh: "客户反馈是我们没有预料到的收获。根据卢旺达买家的实际需求，我们在第二批货中调整了插头规格和包装。",
    },
    name: { en: "Overseas Sales Director", zh: "海外销售总监" },
    role: { en: "Solar lighting manufacturer, Guangdong", zh: "广东某太阳能照明制造企业" },
  },
];

/** Expansion roadmap. Phases are illustrative. */
export const markets: {
  id: string;
  name: L;
  phase: 1 | 2 | 3;
  city: L;
}[] = [
  { id: "rw", name: { en: "Rwanda", zh: "卢旺达" }, phase: 1, city: { en: "Kigali hub", zh: "基加利枢纽" } },
  { id: "ug", name: { en: "Uganda", zh: "乌干达" }, phase: 2, city: { en: "Kampala", zh: "坎帕拉" } },
  { id: "ke", name: { en: "Kenya", zh: "肯尼亚" }, phase: 2, city: { en: "Nairobi", zh: "内罗毕" } },
  { id: "tz", name: { en: "Tanzania", zh: "坦桑尼亚" }, phase: 2, city: { en: "Dar es Salaam", zh: "达累斯萨拉姆" } },
  { id: "bi", name: { en: "Burundi", zh: "布隆迪" }, phase: 3, city: { en: "Bujumbura", zh: "布琼布拉" } },
  { id: "cd", name: { en: "DR Congo (East)", zh: "刚果（金）东部" }, phase: 3, city: { en: "Goma", zh: "戈马" } },
];
