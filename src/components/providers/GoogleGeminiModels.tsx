import Link from 'next/link';
import type { Lang } from '@/lib/shared';

type GeminiModel = {
  key: 'carbon' | 'neon' | 'hydrogen';
  name: string;
  modelId: string;
  description: Record<Lang, string>;
  input: string;
  cachedInput: string;
  output: string;
  freeTier: Record<Lang, string>;
  latestUpdate: string;
};

const MODELS: GeminiModel[] = [
  {
    key: 'carbon',
    name: 'Gemini 4 Carbon',
    modelId: 'gemini-4-carbon',
    description: {
      en: 'Most capable Gemini 4 reasoning model for complex software engineering and long-horizon agents.',
      zh: 'Gemini 4 中能力最强的推理模型，面向复杂软件工程与长程智能体。',
    },
    input: '$4.00', cachedInput: '$0.20', output: '$20.00',
    freeTier: { en: 'Paid only', zh: '仅付费层' },
    latestUpdate: 'Dec 2026',
  },
  {
    key: 'neon',
    name: 'Gemini 4 Neon',
    modelId: 'gemini-4-neon',
    description: {
      en: 'Frontier-level intelligence with faster end-to-end completion for coding and knowledge work.',
      zh: '具备前沿智能，端到端完成更快，适合编程与知识工作。',
    },
    input: '$3.00', cachedInput: '$0.15', output: '$15.00',
    freeTier: { en: 'Paid only', zh: '仅付费层' },
    latestUpdate: 'Dec 2026',
  },
  {
    key: 'hydrogen',
    name: 'Gemini 4 Hydrogen',
    modelId: 'gemini-4-hydrogen',
    description: {
      en: 'Everyday coding and agentic workflows with strong efficiency and a free tier.',
      zh: '面向日常编程与智能体工作流，效率更高，并提供免费层。',
    },
    input: '$1.50', cachedInput: '$0.075', output: '$7.50',
    freeTier: { en: 'Free + paid', zh: '免费 + 付费' },
    latestUpdate: 'Dec 2026',
  },
];

const COPY = {
  en: {
    eyebrow: 'Google Gemini 4 models', title: 'Intelligence across the spectrum',
    intro: 'Start with Carbon for maximum reasoning, Neon for faster frontier work, or Hydrogen for efficient everyday agents. Gemini 3.8 Flash remains available as a Flash-tier option.',
    modelId: 'Model ID', status: 'Availability', input: 'Input', cached: 'Cached input', output: 'Output',
    inputLimit: 'Context window', outputLimit: 'Long-decode output',
    latestUpdate: 'Latest update', capabilities: 'Notes',
    capabilityValue: 'Thinking tokens billed as output. Implicit caching only on these Gemini 4 models. Argon routes to Carbon from Dec 15, 2026.',
    unit: 'USD per 1M tokens · Paid tier · Standard',
    checked: 'Official Gemini Developer API snapshot checked December 14, 2026. Pricing may change.',
    full: 'Explore the complete Gemini pricing guide',
  },
  zh: {
    eyebrow: 'Google Gemini 4 模型', title: '覆盖不同负载的智能光谱',
    intro: '最强推理选择 Carbon，更快的前沿任务选择 Neon，日常高效智能体选择 Hydrogen。Flash 档仍可使用 Gemini 3.8 Flash。',
    modelId: '模型 ID', status: '可用性', input: '输入', cached: '缓存输入', output: '输出',
    inputLimit: '上下文窗口', outputLimit: '长解码输出',
    latestUpdate: '最近更新', capabilities: '说明',
    capabilityValue: '思考 tokens 按输出计费。上述 Gemini 4 模型目前仅支持隐式缓存。Argon 自 2026-12-15 起转发至 Carbon。',
    unit: '美元 / 百万 tokens · 付费层 · Standard',
    checked: 'Gemini Developer API 官方价格快照核验于 2026 年 12 月 14 日，价格可能变化。',
    full: '查看完整 Gemini 定价指南',
  },
} as const;

function Spectrum({ model }: { model: GeminiModel }) {
  const label = model.key === 'carbon' ? 'C' : model.key === 'neon' ? 'Ne' : 'H';
  return (
    <div className={`gemini-spectrum gemini-spectrum-${model.key}`} aria-hidden="true">
      <div className="gemini-grid" />
      <div className="gemini-glyph"><span>{label}</span></div>
    </div>
  );
}

export default function GoogleGeminiModels({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const copy = COPY[lang];
  const guideHref = lang === 'en' ? '/guides/google-gemini-api-pricing/' : '/zh/guides/google-gemini-api-pricing/';

  return (
    <section className="overflow-hidden rounded-2xl border border-white-08 bg-[#11151d] shadow-float">
      <div className="border-b border-white-06 px-6 py-6 md:px-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-[#8ab4f8]">{copy.eyebrow}</p>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><h2 className="text-h2 text-text-primary">{copy.title}</h2><p className="mt-2 max-w-3xl text-body-sm text-text-secondary">{copy.intro}</p></div>
          <p className="shrink-0 font-mono text-[11px] text-text-muted">{copy.unit}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3">
        {MODELS.map((model) => (
          <article key={model.modelId} className="border-b border-white-06 p-5 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0 md:p-6">
            <Spectrum model={model} />
            <h3 className="mt-5 text-h4 text-text-primary">{model.name}</h3>
            <p className="mt-1 min-h-10 text-body-sm text-text-secondary">{model.description[lang]}</p>

            <dl className="mt-5 divide-y divide-white-06 border-y border-white-06 text-body-sm">
              <div className="flex items-center justify-between gap-4 py-3"><dt className="text-text-tertiary">{copy.modelId}</dt><dd><code className="rounded-md bg-white-06 px-2 py-1 font-mono text-xs text-text-primary">{model.modelId}</code></dd></div>
              <div className="flex items-center justify-between gap-4 py-3"><dt className="text-text-tertiary">{copy.status}</dt><dd className="rounded-full border border-[#34a853]/30 bg-[#34a853]/10 px-2 py-0.5 text-xs font-semibold text-[#7bd991]">{model.freeTier[lang]}</dd></div>
            </dl>

            <dl className="mt-4 grid grid-cols-3 gap-2">
              {[[copy.input, model.input], [copy.cached, model.cachedInput], [copy.output, model.output]].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white-06 bg-white-04 p-3"><dt className="text-[11px] text-text-muted">{label}</dt><dd className="mt-1 font-mono text-sm font-semibold text-text-primary">{value}</dd></div>
              ))}
            </dl>

            <dl className="mt-4 divide-y divide-white-06 border-y border-white-06 text-body-sm">
              {[
                [copy.inputLimit, '1M'], [copy.outputLimit, 'Up to 1M'],
                [copy.latestUpdate, model.latestUpdate], [copy.capabilities, copy.capabilityValue],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-5 py-3"><dt className="shrink-0 text-text-tertiary">{label}</dt><dd className="text-right font-medium text-text-primary">{value}</dd></div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <div className="flex flex-col gap-3 border-t border-white-06 bg-white-04 px-6 py-4 text-caption text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>{copy.checked}</span>
        {compact ? <Link href={guideHref} className="font-semibold text-[#8ab4f8] transition-colors hover:text-white">{copy.full} →</Link> : null}
      </div>
    </section>
  );
}
