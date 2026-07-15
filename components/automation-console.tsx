"use client";

import {
  Activity,
  BarChart3,
  Bot,
  Calculator,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  MessageCircle,
  Plus,
  Send,
  Settings2,
  Users,
  Zap
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useState } from "react";

type LeadStage = "new" | "qualified" | "quoted" | "won" | "lost";
type LeadSource = "TikTok" | "Facebook" | "Telegram" | "Google SEO" | "Website";
type TaskStatus = "due" | "scheduled" | "done";

type Lead = {
  id: string;
  name: string;
  country: string;
  contact: string;
  source: LeadSource;
  product: string;
  quantity: number;
  intent: "buy" | "hosting" | "quote";
  stage: LeadStage;
  score: number;
  createdAt: string;
};

type FollowTask = {
  id: string;
  leadId: string;
  leadName: string;
  day: 1 | 3 | 7 | 14;
  title: string;
  message: string;
  dueAt: string;
  status: TaskStatus;
};

type ChatMessage = {
  id: string;
  role: "customer" | "bot";
  text: string;
};

type RoiInputs = {
  unitPrice: number;
  btcPrice: number;
  networkHashrate: number;
  electricity: number;
  hostingFee: number;
  poolFee: number;
};

const leadStorageKey = "zhongyuan-automation-leads";
const taskStorageKey = "zhongyuan-automation-tasks";

const sourceOptions: LeadSource[] = ["TikTok", "Facebook", "Telegram", "Google SEO", "Website"];

const minerProfiles = [
  { model: "Antminer S21 200T", hashrate: 200, power: 3500, stock: "Available", hosting: true },
  { model: "Antminer S19k Pro 120T", hashrate: 120, power: 2760, stock: "Available", hosting: true },
  { model: "Whatsminer M60S", hashrate: 186, power: 3441, stock: "Available", hosting: true },
  { model: "Antminer S21 XP", hashrate: 270, power: 3645, stock: "Limited", hosting: true }
];

const seedLeads: Lead[] = [
  {
    id: "lead-001",
    name: "Ahmed Mining",
    country: "UAE",
    contact: "WhatsApp",
    source: "Google SEO",
    product: "Antminer S21 200T",
    quantity: 10,
    intent: "quote",
    stage: "quoted",
    score: 86,
    createdAt: "2026-06-13T18:30:00+08:00"
  },
  {
    id: "lead-002",
    name: "Carlos BTC",
    country: "Brazil",
    contact: "Telegram",
    source: "TikTok",
    product: "Whatsminer M60S",
    quantity: 6,
    intent: "hosting",
    stage: "qualified",
    score: 74,
    createdAt: "2026-06-12T14:10:00+08:00"
  },
  {
    id: "lead-003",
    name: "Ethiopia Farm",
    country: "Ethiopia",
    contact: "Email",
    source: "Facebook",
    product: "S19k Pro 120T",
    quantity: 40,
    intent: "buy",
    stage: "new",
    score: 62,
    createdAt: "2026-06-14T09:20:00+08:00"
  }
];

function createFollowTasks(lead: Lead): FollowTask[] {
  const schedule = [
    {
      day: 1 as const,
      title: "Day 1 发送资料",
      message: `发送 ASIC 供应与托管介绍，确认 ${lead.product} 数量、国家和发货/托管需求。`
    },
    {
      day: 3 as const,
      title: "Day 3 跟进需求",
      message: "补充验机视频、仓库证明、托管上架流程，询问是否需要正式报价。"
    },
    {
      day: 7 as const,
      title: "Day 7 发送报价",
      message: "生成报价单，包含机器价格、发货方案、托管电费和付款方式。"
    },
    {
      day: 14 as const,
      title: "Day 14 更新库存",
      message: "提醒价格和库存变化，询问是否本月采购或转入托管方案。"
    }
  ];

  const created = new Date(lead.createdAt);

  return schedule.map((item) => {
    const due = new Date(created);
    due.setDate(due.getDate() + item.day);
    return {
      id: `${lead.id}-day-${item.day}`,
      leadId: lead.id,
      leadName: lead.name,
      day: item.day,
      title: item.title,
      message: item.message,
      dueAt: due.toISOString(),
      status: item.day === 1 ? "due" : "scheduled"
    };
  });
}

function currency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 100 ? 0 : 2
  }).format(value);
}

function compactNumber(value: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function scoreLead(quantity: number, intent: Lead["intent"], source: LeadSource) {
  const intentScore = intent === "buy" ? 28 : intent === "hosting" ? 24 : 18;
  const sourceScore = source === "Google SEO" || source === "Website" ? 24 : source === "Telegram" ? 20 : 16;
  return Math.min(98, 30 + intentScore + sourceScore + Math.min(quantity, 50));
}

function calculateRoi(inputs: RoiInputs) {
  const profile = minerProfiles[0];
  const reward = 3.125;
  const avgFees = 0.05;
  const dailyBlocks = 144;
  const networkTh = inputs.networkHashrate * 1_000_000;
  const dailyBtc = (profile.hashrate / networkTh) * dailyBlocks * (reward + avgFees);
  const dailyRevenue = dailyBtc * inputs.btcPrice;
  const powerCost = (profile.power / 1000) * 24 * inputs.electricity;
  const poolCost = dailyRevenue * (inputs.poolFee / 100);
  const dailyNet = dailyRevenue - powerCost - inputs.hostingFee - poolCost;
  const paybackDays = dailyNet > 0 ? inputs.unitPrice / dailyNet : Number.POSITIVE_INFINITY;

  return { dailyBtc, dailyRevenue, powerCost, poolCost, dailyNet, paybackDays };
}

function parseNumber(value: FormDataEntryValue | null, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function AutomationConsole() {
  const [leads, setLeads] = useState<Lead[]>(seedLeads);
  const [tasks, setTasks] = useState<FollowTask[]>(() => seedLeads.flatMap(createFollowTasks));
  const [chatInput, setChatInput] = useState("S21多少钱？");
  const [s21Price, setS21Price] = useState(0);
  const [quoteCountry, setQuoteCountry] = useState("UAE");
  const [quoteQty, setQuoteQty] = useState(10);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "bot-hello",
      role: "bot",
      text: "AI 销售在线。可以问：S21多少钱？ROI多久？托管电费多少？"
    }
  ]);
  const [roiInputs, setRoiInputs] = useState<RoiInputs>({
    unitPrice: 3200,
    btcPrice: 65000,
    networkHashrate: 900,
    electricity: 0.04,
    hostingFee: 0,
    poolFee: 2
  });

  useEffect(() => {
    const storedLeads = window.localStorage.getItem(leadStorageKey);
    const storedTasks = window.localStorage.getItem(taskStorageKey);

    if (storedLeads) {
      const parsedLeads = JSON.parse(storedLeads) as Lead[];
      setLeads(parsedLeads);
    }

    if (storedTasks) {
      const parsedTasks = JSON.parse(storedTasks) as FollowTask[];
      setTasks(parsedTasks);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(leadStorageKey, JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    window.localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
  }, [tasks]);

  const roi = useMemo(() => calculateRoi(roiInputs), [roiInputs]);
  const dueTasks = tasks.filter((task) => task.status === "due").length;
  const qualifiedLeads = leads.filter((lead) => lead.stage === "qualified" || lead.stage === "quoted").length;
  const openPipeline = leads.reduce((sum, lead) => sum + lead.quantity, 0);
  const averageScore = leads.length ? Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / leads.length) : 0;

  const sourceCounts = sourceOptions.map((source) => ({
    source,
    count: leads.filter((lead) => lead.source === source).length
  }));
  const maxSourceCount = Math.max(1, ...sourceCounts.map((item) => item.count));

  function answerQuestion(question: string) {
    const normalized = question.toLowerCase();
    const validUntil = new Intl.DateTimeFormat("zh-CN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Shanghai"
    }).format(new Date(Date.now() + 1000 * 60 * 60 * 8));

    if (normalized.includes("roi") || question.includes("回本")) {
      if (!roiInputs.unitPrice) {
        return "请先在 ROI 面板填写 S21 200T 今日机器价格，我再按 BTC 价格、全网算力、电费和矿池费计算。";
      }

      return [
        "S21 200T ROI 估算：",
        `每日产出约 ${compactNumber(roi.dailyBtc)} BTC`,
        `每日收入约 ${currency(roi.dailyRevenue)}`,
        `每日净收益约 ${currency(roi.dailyNet)}`,
        `预计回本约 ${Number.isFinite(roi.paybackDays) ? `${Math.ceil(roi.paybackDays)} 天` : "暂不可计算"}`,
        "这是估算，不保证收益；BTC 价格、难度、电费、在线率和机器状态都会变化。"
      ].join("\n");
    }

    if (normalized.includes("s21") || question.includes("多少钱") || normalized.includes("price")) {
      if (!s21Price) {
        return "S21 200T 还没有录入今日真实价格。请在“今日价表”填入单价，我会立刻生成 today price + stock status + shipping plan。";
      }

      return [
        "Antminer S21 200T today quote:",
        `Qty: ${quoteQty} units`,
        `Unit price: ${currency(s21Price)}`,
        `Estimated machine total: ${currency(s21Price * quoteQty)}`,
        "Stock: available",
        `Destination: ${quoteCountry}`,
        `Valid until: ${validUntil} UTC+8`,
        "Payment: USDT / Bank Transfer. Video test before shipment is available."
      ].join("\n");
    }

    if (question.includes("电费") || question.includes("托管") || normalized.includes("hosting")) {
      return [
        "托管方案需要确认机器型号、数量、目标国家和上架时间。",
        `当前面板电费参数：${currency(roiInputs.electricity)}/kWh`,
        "可自动生成：托管月费、电力成本、上架流程、远程监控说明和续费提醒。"
      ].join("\n");
    }

    return "我会先确认型号、数量、国家、采购还是托管，然后创建 CRM 线索并安排 Day 1/3/7/14 自动跟进。";
  }

  function handleChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = chatInput.trim();
    if (!question) {
      return;
    }

    const customerMessage: ChatMessage = {
      id: `customer-${Date.now()}`,
      role: "customer",
      text: question
    };
    const botMessage: ChatMessage = {
      id: `bot-${Date.now()}`,
      role: "bot",
      text: answerQuestion(question)
    };

    setMessages((current) => [...current, customerMessage, botMessage]);
    setChatInput("");
  }

  function handleLeadSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const quantity = parseNumber(formData.get("quantity"), 1);
    const intent = String(formData.get("intent") || "quote") as Lead["intent"];
    const source = String(formData.get("source") || "Website") as LeadSource;
    const lead: Lead = {
      id: `lead-${Date.now()}`,
      name: String(formData.get("name") || "New Lead").trim(),
      country: String(formData.get("country") || "").trim() || "Unknown",
      contact: String(formData.get("contact") || "").trim() || "WhatsApp",
      source,
      product: String(formData.get("product") || "Antminer S21 200T"),
      quantity,
      intent,
      stage: "new",
      score: scoreLead(quantity, intent, source),
      createdAt: new Date().toISOString()
    };

    setLeads((current) => [lead, ...current]);
    setTasks((current) => [...createFollowTasks(lead), ...current]);
    event.currentTarget.reset();
  }

  function updateLeadStage(id: string, stage: LeadStage) {
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, stage } : lead)));
  }

  function markTaskDone(id: string) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, status: "done" } : task)));
  }

  function resetDemo() {
    setLeads(seedLeads);
    setTasks(seedLeads.flatMap(createFollowTasks));
    setMessages([
      {
        id: "bot-reset",
        role: "bot",
        text: "演示数据已重置。可以继续问：S21多少钱？ROI多久？"
      }
    ]);
    window.localStorage.removeItem(leadStorageKey);
    window.localStorage.removeItem(taskStorageKey);
  }

  return (
    <div className="bg-ink-950">
      <section className="border-b border-white/10 bg-black py-8">
        <div className="section-shell flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Zhongyuan Automation</p>
            <h1 className="mt-3 text-3xl font-semibold text-white md:text-5xl">AI 销售自动化控制台</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-stone-400">
              本地最小可运行版：线索、AI 回复、ROI、跟进任务和渠道看板已经串成一条销售流程。
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-stone-200 hover:border-gold-500/45 hover:text-gold-100"
          >
            <Settings2 className="size-4" aria-hidden="true" />
            重置演示数据
          </button>
        </div>
      </section>

      <section className="section-shell grid gap-4 py-6 md:grid-cols-2 xl:grid-cols-4">
        <Metric icon={Users} label="当前线索" value={String(leads.length)} tone="gold" />
        <Metric icon={CheckCircle2} label="有效客户" value={String(qualifiedLeads)} tone="green" />
        <Metric icon={Clock3} label="待跟进任务" value={String(dueTasks)} tone="blue" />
        <Metric icon={BarChart3} label="意向均分" value={String(averageScore)} tone="orange" />
      </section>

      <section className="section-shell grid gap-5 pb-8 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-gold-500">AI Sales Bot</p>
              <h2 className="mt-1 text-xl font-semibold text-white">客户问答</h2>
            </div>
            <Bot className="size-6 text-gold-500" aria-hidden="true" />
          </div>

          <div className="mt-5 h-[360px] overflow-y-auto rounded-lg border border-white/10 bg-black/35 p-4">
            <div className="grid gap-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[88%] rounded-lg border px-4 py-3 text-sm leading-6 ${
                    message.role === "bot"
                      ? "border-gold-500/25 bg-gold-500/10 text-gold-50"
                      : "ml-auto border-sky-400/25 bg-sky-400/10 text-sky-50"
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-sans">{message.text}</pre>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleChatSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              className="min-h-11 flex-1 rounded-lg border border-white/10 bg-black/50 px-3 text-sm text-white outline-none focus:border-gold-500/60"
              placeholder="输入客户问题"
            />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 text-sm font-semibold text-black hover:bg-gold-300"
            >
              <Send className="size-4" aria-hidden="true" />
              发送
            </button>
          </form>
        </div>

        <div className="grid gap-5">
          <div className="surface-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase text-gold-500">Today Price</p>
                <h2 className="mt-1 text-xl font-semibold text-white">今日价表</h2>
              </div>
              <Database className="size-6 text-gold-500" aria-hidden="true" />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <FieldControl label="S21 200T 单价 USD">
                <input
                  type="number"
                  min="0"
                  value={s21Price || ""}
                  onChange={(event) => setS21Price(Number(event.target.value))}
                  className="control-input"
                  placeholder="录入今日价"
                />
              </FieldControl>
              <FieldControl label="数量">
                <input
                  type="number"
                  min="1"
                  value={quoteQty}
                  onChange={(event) => setQuoteQty(Number(event.target.value))}
                  className="control-input"
                />
              </FieldControl>
              <FieldControl label="目的地">
                <input value={quoteCountry} onChange={(event) => setQuoteCountry(event.target.value)} className="control-input" />
              </FieldControl>
            </div>

            <div className="mt-4 grid gap-3">
              {minerProfiles.map((miner) => (
                <div key={miner.model} className="grid grid-cols-[1fr_auto] gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3">
                  <div>
                    <p className="text-sm font-semibold text-white">{miner.model}</p>
                    <p className="mt-1 text-xs text-stone-400">
                      {miner.hashrate} TH/s · {miner.power} W · Hosting {miner.hosting ? "Yes" : "No"}
                    </p>
                  </div>
                  <span className="self-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                    {miner.stock}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-panel rounded-lg p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase text-gold-500">ROI Calculator</p>
                <h2 className="mt-1 text-xl font-semibold text-white">S21 回本估算</h2>
              </div>
              <Calculator className="size-6 text-gold-500" aria-hidden="true" />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <NumberControl label="机器单价" value={roiInputs.unitPrice} onChange={(value) => setRoiInputs((current) => ({ ...current, unitPrice: value }))} />
              <NumberControl label="BTC 价格" value={roiInputs.btcPrice} onChange={(value) => setRoiInputs((current) => ({ ...current, btcPrice: value }))} />
              <NumberControl
                label="全网算力 EH/s"
                value={roiInputs.networkHashrate}
                onChange={(value) => setRoiInputs((current) => ({ ...current, networkHashrate: value }))}
              />
              <NumberControl label="电费 kWh" value={roiInputs.electricity} step="0.001" onChange={(value) => setRoiInputs((current) => ({ ...current, electricity: value }))} />
              <NumberControl
                label="托管费/天"
                value={roiInputs.hostingFee}
                step="0.1"
                onChange={(value) => setRoiInputs((current) => ({ ...current, hostingFee: value }))}
              />
              <NumberControl label="矿池费 %" value={roiInputs.poolFee} step="0.1" onChange={(value) => setRoiInputs((current) => ({ ...current, poolFee: value }))} />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <ResultTile label="每日收入" value={currency(roi.dailyRevenue)} />
              <ResultTile label="每日净收益" value={currency(roi.dailyNet)} />
              <ResultTile label="预计回本" value={Number.isFinite(roi.paybackDays) ? `${Math.ceil(roi.paybackDays)} 天` : "不可计算"} />
            </div>
            <p className="mt-4 text-xs leading-5 text-stone-500">
              ROI 为估算值，不代表保证收益；上线后应改为由行情 API、价格表和托管费 API 实时计算。
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-5 pb-8 xl:grid-cols-[0.8fr_1.2fr]">
        <form onSubmit={handleLeadSubmit} className="surface-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-gold-500">Lead Capture</p>
              <h2 className="mt-1 text-xl font-semibold text-white">新增客户</h2>
            </div>
            <Plus className="size-6 text-gold-500" aria-hidden="true" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <FieldControl label="客户名称">
              <input name="name" required className="control-input" placeholder="客户/公司" />
            </FieldControl>
            <FieldControl label="国家">
              <input name="country" className="control-input" placeholder="UAE" />
            </FieldControl>
            <FieldControl label="联系方式">
              <input name="contact" className="control-input" placeholder="WhatsApp / Telegram" />
            </FieldControl>
            <FieldControl label="来源">
              <select name="source" className="control-input">
                {sourceOptions.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </FieldControl>
            <FieldControl label="产品">
              <select name="product" className="control-input">
                {minerProfiles.map((miner) => (
                  <option key={miner.model} value={miner.model}>
                    {miner.model}
                  </option>
                ))}
              </select>
            </FieldControl>
            <FieldControl label="数量">
              <input name="quantity" type="number" min="1" defaultValue="10" className="control-input" />
            </FieldControl>
            <FieldControl label="意图">
              <select name="intent" className="control-input">
                <option value="quote">询价</option>
                <option value="buy">采购</option>
                <option value="hosting">托管</option>
              </select>
            </FieldControl>
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 text-sm font-semibold text-black hover:bg-gold-300"
          >
            <Users className="size-4" aria-hidden="true" />
            创建线索并排跟进
          </button>
        </form>

        <div className="surface-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-gold-500">CRM Pipeline</p>
              <h2 className="mt-1 text-xl font-semibold text-white">客户列表</h2>
            </div>
            <Activity className="size-6 text-gold-500" aria-hidden="true" />
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[780px] border-separate border-spacing-0 text-left text-sm">
              <thead className="text-xs uppercase text-stone-500">
                <tr>
                  <th className="border-b border-white/10 pb-3 pr-4">客户</th>
                  <th className="border-b border-white/10 pb-3 pr-4">来源</th>
                  <th className="border-b border-white/10 pb-3 pr-4">需求</th>
                  <th className="border-b border-white/10 pb-3 pr-4">评分</th>
                  <th className="border-b border-white/10 pb-3 pr-4">阶段</th>
                  <th className="border-b border-white/10 pb-3">操作</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="text-stone-300">
                    <td className="border-b border-white/10 py-3 pr-4">
                      <p className="font-semibold text-white">{lead.name}</p>
                      <p className="mt-1 text-xs text-stone-500">
                        {lead.country} · {lead.contact}
                      </p>
                    </td>
                    <td className="border-b border-white/10 py-3 pr-4">{lead.source}</td>
                    <td className="border-b border-white/10 py-3 pr-4">
                      {lead.quantity}x {lead.product}
                    </td>
                    <td className="border-b border-white/10 py-3 pr-4">
                      <span className="rounded-full border border-gold-500/25 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-100">
                        {lead.score}
                      </span>
                    </td>
                    <td className="border-b border-white/10 py-3 pr-4 capitalize">{stageLabel(lead.stage)}</td>
                    <td className="border-b border-white/10 py-3">
                      <select
                        value={lead.stage}
                        onChange={(event) => updateLeadStage(lead.id, event.target.value as LeadStage)}
                        className="min-h-9 rounded-lg border border-white/10 bg-black/50 px-2 text-xs text-white outline-none focus:border-gold-500/60"
                      >
                        <option value="new">新线索</option>
                        <option value="qualified">有效</option>
                        <option value="quoted">已报价</option>
                        <option value="won">成交</option>
                        <option value="lost">流失</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-5 pb-12 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="surface-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-gold-500">Follow-up</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Day 1 / 3 / 7 / 14</h2>
            </div>
            <MessageCircle className="size-6 text-gold-500" aria-hidden="true" />
          </div>

          <div className="mt-5 grid gap-3">
            {tasks.slice(0, 12).map((task) => (
              <div key={task.id} className="grid gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-4 lg:grid-cols-[1fr_auto]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-white">{task.title}</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${
                        task.status === "done"
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                          : task.status === "due"
                            ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
                            : "border-sky-400/30 bg-sky-400/10 text-sky-200"
                      }`}
                    >
                      {task.status === "done" ? "已完成" : task.status === "due" ? "待执行" : "已排期"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-500">
                    {task.leadName} · {formatDate(task.dueAt)}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">{task.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => markTaskDone(task.id)}
                  disabled={task.status === "done"}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-stone-200 hover:border-gold-500/45 hover:text-gold-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  完成
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-gold-500">Analytics</p>
              <h2 className="mt-1 text-xl font-semibold text-white">渠道看板</h2>
            </div>
            <FileText className="size-6 text-gold-500" aria-hidden="true" />
          </div>

          <div className="mt-5 grid gap-4">
            {sourceCounts.map((item) => (
              <div key={item.source}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-stone-300">{item.source}</span>
                  <span className="font-semibold text-white">{item.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gold-500" style={{ width: `${(item.count / maxSourceCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <ResultTile label="总需求台数" value={`${openPipeline} 台`} />
            <ResultTile label="AI 自动响应" value={`${messages.filter((message) => message.role === "bot").length} 次`} />
            <ResultTile label="跟进任务" value={`${tasks.length} 个`} />
            <ResultTile label="成交客户" value={`${leads.filter((lead) => lead.stage === "won").length} 个`} />
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  tone
}: {
  icon: typeof Users;
  label: string;
  value: string;
  tone: "gold" | "green" | "blue" | "orange";
}) {
  const toneClass = {
    gold: "text-gold-500 bg-gold-500/10 border-gold-500/25",
    green: "text-emerald-300 bg-emerald-400/10 border-emerald-400/25",
    blue: "text-sky-300 bg-sky-400/10 border-sky-400/25",
    orange: "text-amber-300 bg-amber-400/10 border-amber-400/25"
  }[tone];

  return (
    <div className="surface-panel rounded-lg p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase text-stone-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
        </div>
        <span className={`grid size-11 place-items-center rounded-lg border ${toneClass}`}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

function FieldControl({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-medium text-stone-400">{label}</span>
      {children}
    </label>
  );
}

function NumberControl({
  label,
  value,
  step = "1",
  onChange
}: {
  label: string;
  value: number;
  step?: string;
  onChange: (value: number) => void;
}) {
  return (
    <FieldControl label={label}>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="control-input"
      />
    </FieldControl>
  );
}

function ResultTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/35 p-4">
      <p className="text-xs uppercase text-stone-500">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

function stageLabel(stage: LeadStage) {
  const labels: Record<LeadStage, string> = {
    new: "新线索",
    qualified: "有效",
    quoted: "已报价",
    won: "成交",
    lost: "流失"
  };

  return labels[stage];
}
