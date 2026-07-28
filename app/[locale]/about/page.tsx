import Image from "next/image";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Handshake,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  TestTube2
} from "lucide-react";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { MotionReveal } from "@/components/motion-reveal";
import { dict, whatsappNumber } from "@/lib/content";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const aboutCopy = {
  en: {
    eyebrow: "About Zhongyuan",
    title: "An ASIC Supply Process Built Around Verification",
    intro:
      "Zhongyuan Technology supports overseas buyers with quote-based ASIC procurement, pre-shipment inspection, export logistics and hosting coordination. We focus on documenting the equipment and transaction terms before payment and delivery.",
    evidenceLabel: "Buyer verification",
    evidenceTitle: "Evidence available for the confirmed batch",
    evidenceText:
      "Depending on the model and order, buyers can request current batch photos, machine labels, startup status, dashboard evidence, packing records and logistics references.",
    capabilitiesTitle: "What Our Team Coordinates",
    capabilities: [
      ["Supply & batch confirmation", "Confirm model, quantity, machine condition, current availability and quotation validity before order placement."],
      ["ASIC inspection", "Coordinate power-on, fan, network and hashrate checks, with machine-specific evidence when available."],
      ["Export packing & logistics", "Prepare protective packing and coordinate air, sea or project transport according to the destination."],
      ["Hosting deployment", "Discuss electricity terms, rack deployment, monitoring, maintenance scope and remote communication before arrival."],
      ["Payment verification", "Confirm beneficiary or wallet details on the proforma invoice and through the website contact channel."],
      ["After-sales coordination", "Use serial numbers, photos, logs and video for remote diagnosis and eligible repair or parts support."]
    ],
    processTitle: "From Inquiry To Delivery",
    process: [
      ["01", "Requirement review", "Model, quantity, condition, destination and hosting requirement are collected."],
      ["02", "Written quotation", "Stock, price validity, payment route, delivery plan and applicable warranty are documented."],
      ["03", "Inspection & evidence", "The agreed machine or batch is checked and the available proof is shared before dispatch."],
      ["04", "Packing & follow-up", "Packing, logistics reference and after-sales contact path are recorded for the buyer."]
    ],
    mediaTitle: "Operating Environment Documentation",
    mediaText:
      "These are on-site infrastructure images supplied by our team. Order-specific miner and packing evidence is shared during the quotation workflow.",
    media: [
      ["Containerized ASIC deployment", "Air-cooled miners operating in a containerized facility.", "/images/real-container-miners.jpg"],
      ["Hydro-cooling infrastructure", "Liquid-cooling pipework and distribution equipment.", "/images/real-hydro-facility.jpg"],
      ["Cooling equipment", "Cooling panel and installation details from the operating site.", "/images/real-cooling-panel.jpg"]
    ],
    verificationItems: [
      "Proforma invoice with model, condition and quantity",
      "Machine or batch photos and serial information when available",
      "Startup or dashboard video according to the inspection agreement",
      "Packing photos and logistics reference after dispatch",
      "Written warranty and after-sales scope for the transaction"
    ],
    ctaTitle: "Verify the batch before placing your order",
    ctaText: "Send your target model, quantity and destination. We will confirm what evidence can be provided for the current batch.",
    quote: "Request Batch Quote",
    whatsapp: "Verify on WhatsApp"
  },
  zh: {
    eyebrow: "关于中源科技",
    title: "以可核验流程为核心的 ASIC 矿机供应服务",
    intro:
      "中源科技为海外买家提供按单报价的 ASIC 矿机采购、发货前验机、出口物流和托管协调。我们的重点是在付款和交付前明确设备情况与交易条款。",
    evidenceLabel: "买家核验",
    evidenceTitle: "针对已确认批次提供资料",
    evidenceText:
      "根据型号和订单情况，买家可以申请当前批次照片、机器标签、开机状态、后台证明、包装记录和物流参考资料。",
    capabilitiesTitle: "我们协调的服务",
    capabilities: [
      ["供应与批次确认", "下单前确认型号、数量、机器成色、当前库存和报价有效期。"],
      ["ASIC 验机", "协调开机、风扇、网络和算力检查，并在可提供时发送对应机器资料。"],
      ["出口包装与物流", "根据目的地安排防护包装、空运、海运或项目运输。"],
      ["托管部署", "到场前明确电价条款、上架、监控、维护范围和远程沟通方式。"],
      ["付款核验", "通过形式发票和网站公布的联系方式核对收款账户或钱包信息。"],
      ["售后协调", "使用序列号、照片、日志和视频进行远程诊断，并协调符合条件的维修或备件支持。"]
    ],
    processTitle: "从询盘到交付",
    process: [
      ["01", "需求确认", "收集型号、数量、成色、目的地和托管需求。"],
      ["02", "书面报价", "记录库存、报价有效期、付款方式、交付方案和适用质保。"],
      ["03", "验机与资料", "检查约定机器或批次，并在发货前分享可提供的证明。"],
      ["04", "包装与跟进", "为买家记录包装、物流参考信息和售后联系路径。"]
    ],
    mediaTitle: "运行环境资料",
    mediaText: "以下为团队提供的现场基础设施图片。具体订单的矿机和包装资料会在报价流程中单独提供。",
    media: [
      ["集装箱 ASIC 部署", "集装箱矿场中运行的风冷矿机。", "/images/real-container-miners.jpg"],
      ["液冷基础设施", "液冷管路和分配设备。", "/images/real-hydro-facility.jpg"],
      ["冷却设备", "运行现场的冷却板和安装细节。", "/images/real-cooling-panel.jpg"]
    ],
    verificationItems: [
      "注明型号、成色和数量的形式发票",
      "可提供时的机器或批次照片及序列号资料",
      "根据验机约定提供开机或后台视频",
      "发货后的包装照片和物流参考信息",
      "本次交易适用的书面质保与售后范围"
    ],
    ctaTitle: "下单前先核验当前批次",
    ctaText: "发送目标型号、数量和目的地，我们会确认当前批次可以提供哪些证明。",
    quote: "申请批次报价",
    whatsapp: "WhatsApp 核验"
  }
} as const;

const capabilityIcons = [Boxes, TestTube2, PackageCheck, ShieldCheck, ClipboardCheck, Handshake];

export async function generateMetadata({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "en";
  const copy = aboutCopy[locale];

  return createMetadata({
    locale,
    path: "/about",
    title: dict[locale].pages.aboutTitle,
    description: copy.intro,
    keywords: ["Zhongyuan Technology", "ASIC miner supplier", "miner inspection", "mining hosting", "global shipping"]
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const copy = aboutCopy[locale];

  return (
    <div className="bg-ink-950">
      <section className="border-b border-gold-500/12 bg-black">
        <div className="section-shell grid gap-10 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-gold-500">{copy.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-white md:text-6xl">{copy.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-300">{copy.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={localizedPath(locale, "/contact")} icon={ArrowRight}>
                {copy.quote}
              </ButtonLink>
              <ButtonLink href={`https://wa.me/${whatsappNumber}`} target="_blank" icon={MessageCircle} variant="secondary">
                {copy.whatsapp}
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-gold-500/18 bg-black">
            <Image
              src="/images/real-container-miners.jpg"
              alt={locale === "zh" ? "集装箱 ASIC 矿机运行环境" : "Containerized ASIC miner operating environment"}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-gold-500/25 bg-black/75 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase text-gold-500">{copy.evidenceLabel}</p>
              <p className="mt-2 text-lg font-semibold text-white">{copy.evidenceTitle}</p>
              <p className="mt-2 text-sm leading-6 text-stone-300">{copy.evidenceText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-16">
        <h2 className="text-3xl font-semibold text-white md:text-5xl">{copy.capabilitiesTitle}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {copy.capabilities.map(([title, text], index) => {
            const Icon = capabilityIcons[index] || ShieldCheck;
            return (
              <MotionReveal key={title} delay={index * 0.04}>
                <article className="surface-panel h-full rounded-lg p-6">
                  <Icon className="size-6 text-gold-500" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-400">{text}</p>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-gold-500/12 bg-black py-16">
        <div className="section-shell">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">{copy.processTitle}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {copy.process.map(([number, title, text]) => (
              <article key={number} className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
                <span className="text-3xl font-semibold text-gold-500">{number}</span>
                <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-400">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-16">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">{copy.mediaTitle}</h2>
          <p className="mt-4 text-base leading-7 text-stone-400">{copy.mediaText}</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {copy.media.map(([title, text, src]) => (
            <figure key={title} className="surface-panel overflow-hidden rounded-lg">
              <div className="relative aspect-[4/3]">
                <Image src={src} alt={title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="p-5">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-400">{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-gold-500/20 bg-gold-500/[0.06] p-6">
          <p className="text-sm font-semibold uppercase text-gold-500">{copy.evidenceTitle}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {copy.verificationItems.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-white/10 bg-black/25 p-4">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold-500" aria-hidden="true" />
                <p className="text-sm leading-6 text-stone-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold-500/12 bg-black py-14">
        <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white">{copy.ctaTitle}</h2>
            <p className="mt-3 max-w-2xl text-stone-400">{copy.ctaText}</p>
          </div>
          <ButtonLink href={localizedPath(locale, "/contact")} icon={ArrowRight}>
            {copy.quote}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
