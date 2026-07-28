import type { Locale } from "./i18n";

export const legalSlugs = [
  "privacy-policy",
  "terms",
  "shipping-policy",
  "warranty-policy",
  "payment-security"
] as const;

export type LegalSlug = (typeof legalSlugs)[number];

type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type LegalDocument = {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export function isLegalSlug(value: string): value is LegalSlug {
  return legalSlugs.includes(value as LegalSlug);
}

export const legalDocuments: Record<Locale, Record<LegalSlug, LegalDocument>> = {
  en: {
    "privacy-policy": {
      title: "Privacy Policy",
      description: "How Zhongyuan Technology handles website inquiries, contact details and analytics data.",
      updated: "Last updated: July 28, 2026",
      sections: [
        {
          title: "Information we collect",
          paragraphs: [
            "When you request a quote or hosting plan, we may collect your name, company, country, WhatsApp number, email address, product requirements and message."
          ],
          bullets: ["Inquiry and quotation details", "Basic browser, referrer and page information", "Communication records related to an order"]
        },
        {
          title: "How information is used",
          paragraphs: [
            "We use submitted information to prepare quotations, confirm stock, arrange testing, discuss hosting and logistics, provide after-sales support and improve website performance."
          ]
        },
        {
          title: "Storage and sharing",
          paragraphs: [
            "Inquiry information may be stored with our website infrastructure and customer-management providers. We do not sell personal information. Data is shared with logistics, hosting or service partners only when needed to fulfil a requested service."
          ]
        },
        {
          title: "Analytics and advertising",
          paragraphs: [
            "The website may use Google, Meta or TikTok measurement tools when configured. These services may set cookies or process device information according to their own policies."
          ]
        },
        {
          title: "Your choices",
          paragraphs: [
            "You may ask us to correct or delete inquiry information that is no longer required for an active quotation, order, legal obligation or dispute."
          ]
        }
      ]
    },
    terms: {
      title: "Terms & Conditions",
      description: "General quotation, ordering and website terms for ASIC miner and hosting inquiries.",
      updated: "Last updated: July 28, 2026",
      sections: [
        {
          title: "Quotation and order confirmation",
          paragraphs: [
            "Website content is general information and not a binding offer. Model, condition, quantity, unit price, quote validity, payment instructions, shipping method and after-sales terms must be confirmed in the proforma invoice or written order confirmation."
          ]
        },
        {
          title: "Product condition",
          paragraphs: [
            "New, used and refurbished equipment must be identified in the quotation. Used equipment may show cosmetic wear. Batch-specific photos, serial information or test videos can be requested before shipment."
          ]
        },
        {
          title: "Mining and profitability risk",
          paragraphs: [
            "Mining revenue, BTC price, network difficulty, pool performance and electricity costs can change. Calculators and estimates are informational only and do not guarantee profit or return on investment."
          ]
        },
        {
          title: "Customer responsibilities",
          paragraphs: [
            "Customers are responsible for confirming local import rules, taxes, electrical requirements, network compatibility and lawful use before placing an order."
          ]
        },
        {
          title: "Final agreement",
          paragraphs: [
            "Where these website terms differ from a signed contract, proforma invoice or written order confirmation, the transaction-specific document takes priority."
          ]
        }
      ]
    },
    "shipping-policy": {
      title: "Shipping Policy",
      description: "International packing, logistics, customs and delivery process for ASIC miner orders.",
      updated: "Last updated: July 28, 2026",
      sections: [
        {
          title: "Shipping options",
          paragraphs: [
            "Air freight, express, sea freight and project logistics may be available depending on destination, quantity, battery restrictions, weight and customs requirements."
          ]
        },
        {
          title: "Processing and inspection",
          paragraphs: [
            "The estimated dispatch window starts after cleared payment and final order confirmation. Testing, serial-number recording, packaging and export documentation may affect processing time."
          ]
        },
        {
          title: "Customs, duties and taxes",
          paragraphs: [
            "Unless the quotation states otherwise, the buyer is responsible for import permits, duties, taxes, customs examination and destination charges. Customs clearance time is outside the seller's direct control."
          ]
        },
        {
          title: "Packaging and tracking",
          paragraphs: [
            "Packaging method and logistics documents are confirmed according to the order. Tracking or freight reference information is provided when available."
          ]
        },
        {
          title: "Damage or shortage",
          paragraphs: [
            "The buyer should inspect the shipment promptly and preserve cartons, labels, photos and opening video if damage or shortage is suspected. Claims must follow the carrier and transaction-specific time limits."
          ]
        }
      ]
    },
    "warranty-policy": {
      title: "Warranty & After-sales Policy",
      description: "Warranty scope, used-miner grading and after-sales handling for ASIC mining equipment.",
      updated: "Last updated: July 28, 2026",
      sections: [
        {
          title: "Warranty scope",
          paragraphs: [
            "Warranty coverage depends on model, manufacturer, machine condition and quotation. The applicable period and responsible service party must be stated in the proforma invoice or order confirmation."
          ]
        },
        {
          title: "Used-miner grading",
          paragraphs: [
            "Used equipment is assessed by functional status and visible condition for the available batch. Cosmetic appearance does not by itself indicate hashrate performance."
          ],
          bullets: ["Power-on and fan status", "Network and control-board status", "Hashrate or dashboard evidence when available", "Visible casing and heat-sink condition"]
        },
        {
          title: "After-sales process",
          paragraphs: [
            "For diagnosis, the buyer may be asked for the serial number, dashboard screenshot, fault log, photos and video. We will then advise remote troubleshooting, repair coordination or eligible parts support."
          ]
        },
        {
          title: "Common exclusions",
          paragraphs: [
            "Unless otherwise agreed, coverage does not include damage caused by incorrect voltage, unstable power, water, corrosion, excessive dust, overheating, unauthorized modification, transport after delivery or improper operation."
          ]
        },
        {
          title: "Returns",
          paragraphs: [
            "ASIC miners are industrial equipment and are not accepted for change-of-mind returns after order confirmation. Any approved return or replacement must be authorized in writing before shipment."
          ]
        }
      ]
    },
    "payment-security": {
      title: "Payment Security",
      description: "How buyers should verify invoices, beneficiary details and cryptocurrency payment instructions.",
      updated: "Last updated: July 28, 2026",
      sections: [
        {
          title: "Approved payment methods",
          paragraphs: [
            "Bank transfer and USDT may be supported. The available method, currency, network and beneficiary details are confirmed on the transaction-specific proforma invoice."
          ]
        },
        {
          title: "Verification before payment",
          paragraphs: [
            "Before sending funds, confirm the invoice number, model, quantity, condition, beneficiary name, bank account or wallet address through the WhatsApp number published on this website."
          ]
        },
        {
          title: "Anti-fraud notice",
          paragraphs: [
            "Do not pay an account or wallet supplied only through an unexpected email, social-media profile or third-party message. Payment details should never be changed without confirmation through the established contact channel."
          ]
        },
        {
          title: "Cryptocurrency payments",
          paragraphs: [
            "The buyer must verify the token and blockchain network before transfer. Blockchain transactions are normally irreversible, and funds sent to an incorrect address or network may not be recoverable."
          ]
        },
        {
          title: "Payment records",
          paragraphs: [
            "Keep the proforma invoice, bank receipt or transaction hash. Order processing begins after the agreed funds are received and verified."
          ]
        }
      ]
    }
  },
  zh: {
    "privacy-policy": {
      title: "隐私政策",
      description: "中源科技如何处理网站询盘、联系方式和分析数据。",
      updated: "最后更新：2026年7月28日",
      sections: [
        {
          title: "我们收集的信息",
          paragraphs: ["当你申请报价或托管方案时，我们可能收集姓名、公司、国家、WhatsApp、邮箱、产品需求和留言。"],
          bullets: ["询盘和报价资料", "基础浏览器、来源页面和访问页面信息", "与订单相关的沟通记录"]
        },
        {
          title: "信息用途",
          paragraphs: ["提交的信息用于准备报价、确认库存、安排验机、沟通托管和物流、提供售后支持以及改善网站体验。"]
        },
        {
          title: "存储和共享",
          paragraphs: ["询盘信息可能存储在网站基础设施和客户管理服务中。我们不会出售个人信息，仅在完成所申请服务时向物流、托管或服务合作方提供必要信息。"]
        },
        {
          title: "分析与广告",
          paragraphs: ["网站在完成配置后可能使用 Google、Meta 或 TikTok 统计工具。这些服务可能依据各自政策使用 Cookie 或处理设备信息。"]
        },
        {
          title: "你的选择",
          paragraphs: ["你可以要求更正或删除不再用于有效报价、订单、法定义务或争议处理的询盘信息。"]
        }
      ]
    },
    terms: {
      title: "条款与条件",
      description: "ASIC 矿机及托管询盘的一般报价、订购和网站使用条款。",
      updated: "最后更新：2026年7月28日",
      sections: [
        {
          title: "报价与订单确认",
          paragraphs: ["网站内容仅供一般参考，不构成有约束力的报价。型号、成色、数量、单价、报价有效期、付款信息、运输方式和售后条款应以形式发票或书面订单确认为准。"]
        },
        {
          title: "产品状态",
          paragraphs: ["报价中应明确全新、二手或翻新状态。二手机可能存在外观使用痕迹，买家可在发货前申请批次照片、序列号资料或测试视频。"]
        },
        {
          title: "挖矿与收益风险",
          paragraphs: ["挖矿收益、BTC 价格、全网难度、矿池表现和电费会变化。网站计算结果仅供估算，不保证利润或投资回报。"]
        },
        {
          title: "买家责任",
          paragraphs: ["买家在下单前负责确认当地进口规则、税费、电气要求、网络兼容性和合法用途。"]
        },
        {
          title: "最终协议",
          paragraphs: ["如网站条款与已签署合同、形式发票或书面订单确认存在差异，以具体交易文件为准。"]
        }
      ]
    },
    "shipping-policy": {
      title: "运输政策",
      description: "ASIC 矿机订单的国际包装、物流、清关和交付流程。",
      updated: "最后更新：2026年7月28日",
      sections: [
        {
          title: "运输方式",
          paragraphs: ["可根据目的地、数量、重量和清关要求安排空运、国际快递、海运或项目物流。"]
        },
        {
          title: "处理与验机",
          paragraphs: ["预计发货时间从款项到账并完成最终订单确认后计算，验机、序列号记录、包装和出口资料准备可能影响处理时间。"]
        },
        {
          title: "清关、关税和税费",
          paragraphs: ["除非报价另有说明，进口许可、关税、税费、海关查验和目的地费用由买家承担。清关时间不在卖方直接控制范围内。"]
        },
        {
          title: "包装与跟踪",
          paragraphs: ["包装方式和物流文件根据订单确认，取得跟踪号或货运参考号后将提供给买家。"]
        },
        {
          title: "破损或短缺",
          paragraphs: ["如怀疑破损或短缺，买家应及时检查并保留纸箱、标签、照片和开箱视频，索赔需遵守承运商和具体交易规定的时限。"]
        }
      ]
    },
    "warranty-policy": {
      title: "质保与售后政策",
      description: "ASIC 矿机的质保范围、二手机分级和售后处理方式。",
      updated: "最后更新：2026年7月28日",
      sections: [
        {
          title: "质保范围",
          paragraphs: ["质保范围取决于型号、制造商、机器状态和报价，适用期限及服务责任方应在形式发票或订单确认中写明。"]
        },
        {
          title: "二手机分级",
          paragraphs: ["二手机按当前批次的功能状态和可见外观进行评估，外观成色本身不代表算力表现。"],
          bullets: ["开机和风扇状态", "网络和控制板状态", "可提供时的算力或后台证据", "机壳和散热片可见状况"]
        },
        {
          title: "售后流程",
          paragraphs: ["诊断时可能需要买家提供序列号、后台截图、故障日志、照片和视频，我们将据此提供远程排查、维修协调或符合条件的备件支持。"]
        },
        {
          title: "常见除外情况",
          paragraphs: ["除非另有约定，错误电压、电力不稳、进水、腐蚀、粉尘过多、过热、未经授权改装、交付后的运输损坏或不当操作不在质保范围内。"]
        },
        {
          title: "退货",
          paragraphs: ["ASIC 矿机属于工业设备，订单确认后不接受因改变主意而退货。任何获批退换必须在寄回前取得书面授权。"]
        }
      ]
    },
    "payment-security": {
      title: "付款安全",
      description: "买家如何核对发票、收款信息和数字货币付款指示。",
      updated: "最后更新：2026年7月28日",
      sections: [
        {
          title: "支持的付款方式",
          paragraphs: ["可支持银行转账和 USDT，具体方式、币种、网络和收款信息以本次交易的形式发票为准。"]
        },
        {
          title: "付款前核对",
          paragraphs: ["付款前请通过本网站公布的 WhatsApp 号码核对发票编号、型号、数量、成色、收款人、银行账户或钱包地址。"]
        },
        {
          title: "反诈骗提醒",
          paragraphs: ["不要仅凭陌生邮件、社交账号或第三方消息向新账户或钱包付款。付款信息发生变化时，必须通过原有联系渠道再次确认。"]
        },
        {
          title: "数字货币付款",
          paragraphs: ["转账前必须核对代币和区块链网络。链上交易通常不可撤销，转入错误地址或网络的资金可能无法追回。"]
        },
        {
          title: "付款记录",
          paragraphs: ["请保留形式发票、银行回执或交易哈希。收到并核实约定款项后开始处理订单。"]
        }
      ]
    }
  }
};
