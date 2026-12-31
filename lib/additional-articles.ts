import type { BlogArticle } from "./content";

export const additionalArticles: BlogArticle[] = [
  {
    slug: "asic-buying-checklist",
    publishedAt: "2026-12-31",
    readingTime: { en: "3 min read", zh: "3 分钟阅读" },
    title: { en: "ASIC Buying Checklist for Overseas Buyers", zh: "海外矿机采购核对清单" },
    excerpt: { en: "A practical checklist for comparing quotes and confirming a machine batch.", zh: "从报价、批次验机到运输条款，逐项核对采购信息。" },
    keywords: ["ASIC buying", "used miners", "miner inspection"],
    sources: [{ label: "BITMAIN S21 specifications", url: "https://support.bitmain.com/hc/en-us/articles/23794895251609-S21-Specification" }],
    content: {
      en: [
        "Start with the exact model and hashrate variant. Ask for the quoted quantity, condition, unit price, currency and quote validity in writing. Compare offers on the same basis.",
        "For used equipment, request batch photos and a test record showing the serial number, operating hashrate and test duration. Ask whether any boards or fans have been replaced and what warranty applies.",
        "Check the manufacturer specification for the exact variant. Typical wall power depends on operating conditions. Confirm the destination power supply, cooling arrangement and installation space before ordering.",
        "Request a packing and freight estimate separately. Confirm who pays destination duties, how damage is reported and which documents will accompany the shipment."
      ],
      zh: [
        "先核对具体型号和算力版本。书面确认数量、成色、单价、币种及报价有效期，按相同条件比较报价。",
        "采购二手机时，可索取批次照片和包含序列号、运行算力、测试时长的记录。确认算力板和风扇是否更换过，并询问适用质保。",
        "对照厂商对应版本的规格。典型墙上功耗会随运行条件变化。下单前确认电源、散热方式和安装空间。",
        "单独确认包装与运费报价，明确目的地税费承担方、货损申报方式和随货文件。"
      ]
    }
  },
  {
    slug: "compare-s21-s21xp-s19k",
    publishedAt: "2026-12-31",
    readingTime: { en: "3 min read", zh: "3 分钟阅读" },
    title: { en: "Compare S21, S21 XP and S19k Pro", zh: "S21、S21 XP 与 S19k Pro 怎么选" },
    excerpt: { en: "Compare manufacturer-rated power and efficiency before estimating operating costs.", zh: "比较厂商典型功耗与能效，再估算实际运行成本。" },
    keywords: ["S21", "S21 XP", "S19k Pro", "ASIC efficiency"],
    sources: [
      { label: "BITMAIN S21", url: "https://support.bitmain.com/hc/en-us/articles/23794895251609-S21-Specification" },
      { label: "BITMAIN S19k Pro", url: "https://support.bitmain.com/hc/en-us/articles/23833956049049-S19K-Pro-Specifications" },
      { label: "BITMAIN S21 XP manual", url: "https://file12.bitmain.com/shop-product-s3/firmware/f9d72f4f-de5c-458d-9a87-72b80ef68229/2024/09/20/12/S21%20XP%20Product%20Manual%20V1.0.10.pdf" }
    ],
    content: {
      en: [
        "For the 200 TH/s S21, BITMAIN lists typical wall power of 3,500 W and efficiency of 17.5 J/TH. The 120 TH/s S19k Pro is rated at 2,760 W and 23 J/TH.",
        "The 270 TH/s S21 XP manual lists 3,645 W and 13.5 J/TH. These are manufacturer typical values under specified conditions. Individual units and operating temperatures can affect measured power.",
        "To compare electricity costs, multiply power in kW by 24 hours and your electricity rate. Then compare expected revenue per TH/s and the purchase price for each quoted batch.",
        "A lower J/TH figure means less energy per unit of hashrate. The better purchase still depends on local power cost, available capacity, condition and warranty."
      ],
      zh: [
        "比特大陆标注的 S21 200 TH/s 典型功耗为 3500 W，能效为 17.5 J/TH。S19k Pro 120 TH/s 的典型功耗为 2760 W，能效为 23 J/TH。",
        "S21 XP 270 TH/s 手册列出的典型功耗为 3645 W，能效为 13.5 J/TH。这些参数基于厂商指定条件，单台设备和运行温度可能影响实测功耗。",
        "计算每日电费时，用功率千瓦数乘以 24 小时和电价。随后比较每 TH/s 的预估收入及各批次采购价格。",
        "J/TH 越低，单位算力的能耗越低。采购选择还取决于当地电价、可用容量、设备成色和质保。"
      ]
    }
  },
  {
    slug: "hosting-cost-planning",
    publishedAt: "2026-12-31",
    readingTime: { en: "3 min read", zh: "3 分钟阅读" },
    title: { en: "Plan ASIC Hosting Costs", zh: "矿机托管成本怎么计算" },
    excerpt: { en: "Estimate electricity use and ask the right questions about hosting fees.", zh: "估算电量，核对托管报价中包含的费用。" },
    keywords: ["ASIC hosting", "electricity cost", "mining hosting"],
    sources: [{ label: "BITMAIN S21 specifications", url: "https://support.bitmain.com/hc/en-us/articles/23794895251609-S21-Specification" }],
    content: {
      en: [
        "A 3.5 kW machine running continuously uses about 84 kWh per day. At an illustrative rate of $0.04/kWh, the energy portion is $3.36 per day or $100.80 over 30 days.",
        "Ask whether the rate includes cooling, maintenance, taxes and other facility charges. Confirm the billing meter, deposit, minimum term and how downtime is handled.",
        "For hydro-cooled machines, confirm the facility can provide the required liquid cooling and electrical supply. Include transport, installation and equipment retrieval in the budget.",
        "Actual hosting rates and capacity depend on the location and agreement. Request a written quote for the specific machine and quantity."
      ],
      zh: [
        "一台 3.5 kW 设备连续运行，每日约用电 84 kWh。以每度电 0.04 美元为示例，电费约为每日 3.36 美元，30 天 100.80 美元。",
        "确认报价是否包含散热、维护、税费及其他场地费用。询问计量方式、押金、最低期限和停机结算规则。",
        "水冷设备需要确认场地的液冷和供电条件。预算中应考虑运输、安装和设备取回费用。",
        "实际托管价格和容量取决于地点及协议。请按具体型号和数量获取书面报价。"
      ]
    }
  }
];