/**
 * Brand and contact details.
 * Everything here is PLACEHOLDER content for the client review prototype.
 * Change the brand name, addresses and contact handles in this one file.
 */
export const site = {
  name: "TES Trading International",
  shortName: "TES",
  domain: "tes-trading.example",
  email: {
    manufacturers: "partners@tes-trading.example",
    buyers: "sales@tes-trading.example",
  },
  wechatId: "TESTrading",
  whatsapp: {
    display: "+250 7XX XXX XXX",
    href: "https://wa.me/250700000000",
  },
  offices: {
    kigali: {
      address: {
        en: "Kigali Special Economic Zone, Gasabo District, Kigali, Rwanda",
        zh: "卢旺达基加利市加萨博区 · 基加利经济特区",
      },
      phone: "+250 7XX XXX XXX",
      hours: {
        en: "Mon–Sat, 08:30–18:00 (CAT, UTC+2)",
        zh: "周一至周六 08:30–18:00（中非时间 UTC+2）",
      },
    },
    china: {
      address: {
        en: "Tianhe District, Guangzhou, Guangdong, China",
        zh: "中国广东省广州市天河区",
      },
      phone: "+86 1XX XXXX XXXX",
      hours: {
        en: "Mon–Fri, 09:00–18:00 (CST, UTC+8)",
        zh: "周一至周五 09:00–18:00（北京时间）",
      },
    },
  },
  showroomHours: [
    { days: { en: "Monday – Friday", zh: "周一至周五" }, hours: "08:30 – 18:00" },
    { days: { en: "Saturday", zh: "周六" }, hours: "09:00 – 16:00" },
    { days: { en: "Sunday & public holidays", zh: "周日及公共假日" }, hours: { en: "By appointment", zh: "需预约" } },
  ],
} as const;
