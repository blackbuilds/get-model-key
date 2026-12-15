import Link from 'next/link';
import type { Lang } from '@/lib/shared';

type FrontierModel = {
  key: 'astra' | 'sol' | 'terra' | 'luna';
  name: string;
  modelId: string;
  alias?: string;
  description: Record<Lang, string>;
  input: string;
  cachedInput: string;
  cacheWrite: string;
  output: string;
  maxOutput: string;
  contextWindow: string;
  knowledgeCutoff: string;
  tools: Record<Lang, string>;
  reasoningLevels: string[];
};

const MODELS: FrontierModel[] = [
  {
    key: 'astra',
    name: 'GPT-6.3 Astra',
    modelId: 'gpt-6.3-astra',
    description: {
      en: 'Flagship reasoning and coding for the hardest professional projects.',
      zh: '面向最难专业项目的旗舰推理与编程模型。',
    },
    input: '$8.00',
    cachedInput: '$0.40',
    cacheWrite: '$10.00',
    output: '$40.00',
    maxOutput: '128K tokens',
    contextWindow: '1.05M',
    knowledgeCutoff: 'May 18, 2026',
    tools: {
      en: 'Functions, Web search, File search, Computer use',
      zh: '函数调用、网页搜索、文件搜索、计算机操作',
    },
    reasoningLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
  },
  {
    key: 'sol',
    name: 'GPT-6.2 Sol',
    modelId: 'gpt-6.2-sol',
    description: {
      en: 'Everyday production intelligence for coding and agents at scale.',
      zh: '面向日常生产负载，适合规模化编程与智能体任务。',
    },
    input: '$2.00',
    cachedInput: '$0.10',
    cacheWrite: '$2.50',
    output: '$10.00',
    maxOutput: '128K tokens',
    contextWindow: '1.05M',
    knowledgeCutoff: 'Jun 1, 2026',
    tools: {
      en: 'Functions, Web search, File search, Computer use',
      zh: '函数调用、网页搜索、文件搜索、计算机操作',
    },
    reasoningLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
  },
  {
    key: 'terra',
    name: 'GPT-6.1 Terra',
    modelId: 'gpt-6.1-terra',
    description: {
      en: 'Fast, efficient visual reasoning, computer use, and clear writing.',
      zh: '更快更省，适合视觉推理、计算机操作与清晰写作。',
    },
    input: '$1.00',
    cachedInput: '$0.05',
    cacheWrite: '$1.25',
    output: '$5.00',
    maxOutput: '128K tokens',
    contextWindow: '1.05M',
    knowledgeCutoff: 'Jun 1, 2026',
    tools: {
      en: 'Functions, Web search, File search, Computer use',
      zh: '函数调用、网页搜索、文件搜索、计算机操作',
    },
    reasoningLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
  },
  {
    key: 'luna',
    name: 'GPT-6 Luna',
    modelId: 'gpt-6-luna',
    description: {
      en: 'Most efficient GPT-6 option for focused, high-volume workloads.',
      zh: 'GPT-6 系列中最高性价比选项，适合聚焦型高吞吐任务。',
    },
    input: '$0.10',
    cachedInput: '$0.01',
    cacheWrite: '$0.125',
    output: '$0.50',
    maxOutput: '128K tokens',
    contextWindow: '1.05M',
    knowledgeCutoff: 'May 18, 2026',
    tools: {
      en: 'Functions, Web search, File search, Computer use',
      zh: '函数调用、网页搜索、文件搜索、计算机操作',
    },
    reasoningLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
  },
];

const COPY = {
  en: {
    eyebrow: 'OpenAI GPT-6 flagship family',
    title: 'Four orbits. One model family.',
    intro: 'Choose Astra for maximum capability, Sol for everyday production, Terra for efficient multimodal work, or Luna for cost-sensitive scale.',
    modelId: 'Model ID',
    alias: 'Alias',
    reasoning: 'Reasoning',
    input: 'Input',
    cached: 'Cached input',
    cacheWrite: '30m cache write',
    output: 'Output',
    maxOutput: 'Max output',
    contextWindow: 'Context window',
    knowledgeCutoff: 'Knowledge cutoff',
    tools: 'Tools',
    unit: 'USD per 1M tokens · Standard',
    checked: 'Price snapshot checked December 14, 2026. Verify final charges with OpenAI.',
    full: 'Explore the complete pricing guide',
  },
  zh: {
    eyebrow: 'OpenAI GPT-6 旗舰模型家族',
    title: '四种轨道，同一模型家族',
    intro: '最高能力选择 Astra，日常生产选择 Sol，高效多模态选择 Terra，高并发低成本选择 Luna。',
    modelId: '模型 ID',
    alias: '别名',
    reasoning: '推理强度',
    input: '输入',
    cached: '缓存输入',
    cacheWrite: '30 分钟缓存写入',
    output: '输出',
    maxOutput: '最大输出',
    contextWindow: '上下文窗口',
    knowledgeCutoff: '知识截止日期',
    tools: '工具能力',
    unit: '美元 / 百万 tokens · Standard',
    checked: '价格快照核验于 2026 年 12 月 14 日，最终费用请以 OpenAI 为准。',
    full: '查看完整定价指南',
  },
} as const;

function ModelOrb({ model }: { model: FrontierModel }) {
  return (
    <div className={`frontier-orbit frontier-orbit-${model.key}`} aria-hidden="true">
      <div className="frontier-stars" />
      <div className="frontier-planet" />
      <span>{model.key === 'astra' ? 'Astra' : model.key === 'sol' ? 'Sol' : model.key === 'terra' ? 'Terra' : 'Luna'}</span>
    </div>
  );
}

export default function OpenAIFrontierModels({
  lang,
  compact = false,
}: {
  lang: Lang;
  compact?: boolean;
}) {
  const copy = COPY[lang];
  const guideHref = lang === 'en' ? '/guides/openai-api-pricing/' : '/zh/guides/openai-api-pricing/';

  return (
    <section className="overflow-hidden rounded-2xl border border-white-08 bg-[#101513] shadow-float">
      <div className="border-b border-white-06 px-6 py-6 md:px-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-brand-300">{copy.eyebrow}</p>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-h2 text-text-primary">{copy.title}</h2>
            <p className="mt-2 max-w-3xl text-body-sm text-text-secondary">{copy.intro}</p>
          </div>
          <p className="shrink-0 font-mono text-[11px] text-text-muted">{copy.unit}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4">
        {MODELS.map((model) => (
          <article key={model.modelId} className="border-b border-white-06 p-5 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0 md:p-6">
            <ModelOrb model={model} />
            <div className="mt-5">
              <h3 className="text-h4 text-text-primary">{model.name}</h3>
              <p className="mt-1 min-h-10 text-body-sm text-text-secondary">{model.description[lang]}</p>
            </div>

            <dl className="mt-5 divide-y divide-white-06 border-y border-white-06 text-body-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-text-tertiary">{copy.modelId}</dt>
                <dd><code className="rounded-md bg-white-06 px-2 py-1 font-mono text-xs text-text-primary">{model.modelId}</code></dd>
              </div>
              {model.alias ? (
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-text-tertiary">{copy.alias}</dt>
                  <dd><code className="rounded-md bg-white-06 px-2 py-1 font-mono text-xs text-text-primary">{model.alias}</code></dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-text-tertiary">{copy.reasoning}</dt>
                <dd className="flex flex-wrap justify-end gap-1">
                  {model.reasoningLevels.map((level) => (
                    <span key={level} className="rounded border border-white-08 bg-white-04 px-1.5 py-0.5 font-mono text-[10px] text-text-secondary">{level}</span>
                  ))}
                </dd>
              </div>
            </dl>

            <dl className="mt-4 grid grid-cols-2 gap-2">
              {[
                [copy.input, model.input],
                [copy.cached, model.cachedInput],
                [copy.cacheWrite, model.cacheWrite],
                [copy.output, model.output],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white-06 bg-white-04 p-3">
                  <dt className="text-[11px] text-text-muted">{label}</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-text-primary">{value}</dd>
                </div>
              ))}
            </dl>

            <dl className="mt-4 divide-y divide-white-06 border-y border-white-06 text-body-sm">
              {[
                [copy.maxOutput, model.maxOutput],
                [copy.contextWindow, model.contextWindow],
                [copy.knowledgeCutoff, model.knowledgeCutoff],
                [copy.tools, model.tools[lang]],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-5 py-3">
                  <dt className="shrink-0 text-text-tertiary">{label}</dt>
                  <dd className="text-right font-medium text-text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t border-white-06 bg-white-04 px-6 py-4 text-caption text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>{copy.checked}</span>
        {compact ? <Link href={guideHref} className="font-semibold text-brand-300 transition-colors hover:text-brand-400">{copy.full} →</Link> : null}
      </div>
    </section>
  );
}
