import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, Bolt, ClipboardList, Fan, Gauge, Layers3, MessageSquare, PackageCheck, Wrench } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { HostingEstimate } from "@/components/hosting-estimate";
import { dict } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const t = dict[locale];
  return createMetadata({ locale, path: "/hosting", title: t.pages.hostingTitle,
    description: locale === "zh" ? "了解 ASIC 矿机托管服务、费用估算、部署流程及询盘方式。" : "Explore ASIC miner hosting, cost estimates, deployment steps and inquiry options.",
    keywords: ["mining hosting", "ASIC hosting", "hosting electricity cost"] });
}

export default async function HostingPage({ params }: PageProps) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const zh = locale === "zh";
  const services = [
    { icon: Bolt, title: zh ? "电力与场地" : "Power & facility", text: zh ? "按设备功耗和数量确认可用容量、适用电价及计费方式。" : "Confirm available capacity, applicable rates and billing based on machine count and power." },
    { icon: Fan, title: zh ? "散热与部署" : "Cooling & deployment", text: zh ? "根据风冷或液冷需求确认场地适配、上架和安装范围。" : "Match air or liquid cooling requirements to the facility and installation scope." },
    { icon: Gauge, title: zh ? "运行状态反馈" : "Status reporting", text: zh ? "在协议中确认算力、在线状态的反馈方式和报告频率。" : "Agree on how hashrate and operating status will be reported and how often." },
    { icon: Wrench, title: zh ? "运维与维修" : "Maintenance", text: zh ? "确认日常维护、故障处理、备件及额外维修费用的责任范围。" : "Clarify routine maintenance, repair coordination, parts and any additional charges." }
  ];
  const steps = [
    [zh ? "提交需求" : "Share requirements", zh ? "提供型号、数量、功耗和预计开始时间。" : "Share models, quantity, power and target start date."],
    [zh ? "确认方案" : "Confirm the plan", zh ? "核对地点、容量、电价、费用和服务条款。" : "Review location, capacity, rates, fees and service terms."],
    [zh ? "运输与上架" : "Ship & install", zh ? "确认运输安排、设备交接及安装测试。" : "Arrange shipping, equipment handover and installation checks."],
    [zh ? "运行与结算" : "Operate & review", zh ? "按约定查看运行报告、账单和维护记录。" : "Review operating reports, bills and maintenance records as agreed."]
  ];
  const questions = [
    [zh ? "0.04 美元电价适用于所有设备吗？" : "Does the $0.04 rate apply to every machine?", zh ? "该价格为网站展示的参考起价。实际费率取决于地点、容量、设备类型和合作条款，请获取书面报价。" : "The displayed rate is a starting reference. The applicable rate depends on location, capacity, equipment and agreed terms. Request a written quote."],
    [zh ? "水冷矿机可以托管吗？" : "Can hydro-cooled miners be hosted?", zh ? "需要先确认场地液冷条件、供电和可用容量。请在询盘中注明型号与数量。" : "Liquid cooling, power and available capacity must be confirmed for the specific model and quantity."],
    [zh ? "电费以外还会有哪些费用？" : "What other charges may apply?", zh ? "运输、安装、维修、押金及其他运维费用需逐项确认。押金的退还条件应写入协议。" : "Shipping, installation, repairs, deposits and operating fees should be itemized. Confirm deposit return terms in the agreement."],
    [zh ? "如何处理停机和设备取回？" : "How are downtime and equipment retrieval handled?", zh ? "请在签约前确认停机计费方式、报告安排、设备取回流程和相关费用。" : "Confirm downtime billing, reporting, retrieval procedures and related charges before signing."]
  ];
  return (
    <div className="bg-ink-950">
      <section className="overflow-hidden border-b border-gold-500/15 bg-black">
        <div className="section-shell grid items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-100">
              <Layers3 className="size-4" aria-hidden="true" /> ASIC Hosting
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-white md:text-6xl">{zh ? "矿机托管服务" : "ASIC Miner Hosting"}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-300 md:text-lg">{zh ? "从场地匹配、设备部署到运行跟进，按矿机型号与规模制定托管方案。" : "Plan facility placement, deployment and operating support around your miner model and fleet size."}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#hosting-inquiry" className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-3 font-semibold text-black hover:bg-gold-300">
                {zh ? "获取托管报价" : "Request hosting quote"} <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#hosting-estimate" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 font-semibold text-stone-100 hover:border-gold-500/60">
                {zh ? "估算费用" : "Estimate costs"} <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-2xl border border-gold-500/25 bg-black sm:min-h-80 lg:min-h-96">
            <Image src="/images/mining-farm-hero.jpg" alt={zh ? "矿机机架场景示意" : "Illustrative ASIC miner rack scene"} fill priority
              sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 md:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-100">{zh ? "参考起价" : "Starting reference rate"}</p>
                <p className="mt-1 text-3xl font-semibold text-white">$0.04 <span className="text-base text-stone-300">/ kWh</span></p>
              </div>
              <span className="rounded-full bg-black/65 px-3 py-1 text-xs text-stone-300">{zh ? "场景示意" : "Illustrative image"}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-12 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">Hosting Services</p>
        <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{zh ? "托管服务范围" : "What to confirm in your plan"}</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => <article key={title} className="surface-panel rounded-xl p-5">
            <span className="grid size-11 place-items-center rounded-lg border border-gold-500/25 bg-gold-500/10 text-gold-500"><Icon className="size-5" aria-hidden="true" /></span>
            <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-400">{text}</p>
          </article>)}
        </div>
      </section>

      <section id="hosting-estimate" className="scroll-mt-20 border-y border-white/10 bg-black/35">
        <HostingEstimate locale={locale} />
      </section>

      <section className="section-shell py-12 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">Deployment</p>
        <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{zh ? "从询盘到运行" : "From inquiry to operation"}</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], index) => <article key={title} className="rounded-xl border border-white/10 bg-white/[0.025] p-5">
            <span className="text-2xl font-semibold text-gold-500">0{index + 1}</span>
            <h3 className="mt-3 font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-400">{text}</p>
          </article>)}
        </div>
      </section>

      <section className="section-shell grid gap-8 pb-12 lg:grid-cols-[1fr_1fr] md:pb-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">Facility Reference</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{zh ? "设备与液冷场景" : "Equipment & cooling reference"}</h2>
          <p className="mt-3 text-sm leading-6 text-stone-400">{zh ? "图片用于说明设备环境。实际托管场地可在询盘时确认。" : "Images illustrate equipment environments. Confirm the proposed facility during your inquiry."}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[["/images/real-container-miners.jpg", zh ? "机架环境" : "Miner racks"], ["/images/real-hydro-facility.jpg", zh ? "液冷设施" : "Liquid cooling"]].map(([src, label]) =>
              <figure key={src} className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10">
                <Image src={src} alt={label} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-2 text-xs text-white">{label}</figcaption>
              </figure>)}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{zh ? "托管常见问题" : "Hosting questions"}</h2>
          <div className="mt-5 grid gap-3">
            {questions.map(([q, a]) => <details key={q} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <summary className="cursor-pointer font-semibold text-stone-100">{q}</summary>
              <p className="mt-3 text-sm leading-6 text-stone-400">{a}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section id="hosting-inquiry" className="scroll-mt-20 border-t border-gold-500/15 bg-black/40">
        <div className="section-shell grid gap-7 py-12 lg:grid-cols-[0.8fr_1.2fr] md:py-16">
          <div>
            <MessageSquare className="size-6 text-gold-500" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-semibold text-white">{zh ? "提交托管需求" : "Request a hosting plan"}</h2>
            <p className="mt-3 text-sm leading-6 text-stone-400">{zh ? "提供以下信息，方便确认适用方案和书面报价。" : "Share these details to help us prepare a written quote."}</p>
            <ul className="mt-5 grid gap-3 text-sm text-stone-300">
              {[ [ClipboardList, zh ? "矿机型号、数量与单台功耗" : "Model, quantity and power per unit"], [PackageCheck, zh ? "设备所在地区和预计部署时间" : "Equipment location and target start date"] ].map(([Icon, label]) => {
                const ItemIcon = Icon as typeof ClipboardList;
                return <li key={label as string} className="flex items-center gap-3"><ItemIcon className="size-4 text-gold-500" aria-hidden="true" />{label as string}</li>;
              })}
            </ul>
          </div>
          <InquiryForm locale={locale} kind="hosting" />
        </div>
      </section>
    </div>
  );
}