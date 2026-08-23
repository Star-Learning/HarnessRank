'use client';

import type { Plugin } from '@/lib/types';
import { useLanguage } from '@/components/language-provider';

export function PluginNarrative({ plugin }: { plugin: Plugin }) {
  const { language } = useLanguage();
  const summary = language === 'zh' ? plugin.summaryZh || plugin.summary : plugin.summary;
  const features = language === 'zh' ? plugin.featuresZh || plugin.features : plugin.features;
  const pros = language === 'zh' ? plugin.prosZh || plugin.pros : plugin.pros;
  const cons = language === 'zh' ? plugin.consZh || plugin.cons : plugin.cons;
  const targetUsers = language === 'zh' ? plugin.targetUsersZh || plugin.targetUsers : plugin.targetUsers;

  if (!summary) return <div className="unavailable"><strong>{language === 'zh' ? '暂无 AI 摘要' : 'AI summary unavailable'}</strong><p>{language === 'zh' ? '配置 DeepSeek API 后可根据 README 生成结构化摘要。' : 'Configure the DeepSeek API to generate a structured README summary.'}</p></div>;

  return <div className="ai-summary"><div className="ai-intro"><span>{language === 'zh' ? '插件用途' : 'PLUGIN PURPOSE'}</span><p>{summary}</p></div><div className="summary-columns"><div><h3>{language === 'zh' ? '核心能力' : 'Core capabilities'}</h3><ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div><div><h3>{language === 'zh' ? '适合人群' : 'Best for'}</h3><p>{targetUsers}</p><h3>{language === 'zh' ? '优势' : 'Strengths'}</h3><ul>{pros.map((pro) => <li key={pro}>{pro}</li>)}</ul></div></div>{cons.length > 0 && <div className="caveats"><h3>{language === 'zh' ? '使用前须知' : 'Things to know'}</h3><ul>{cons.map((con) => <li key={con}>{con}</li>)}</ul></div>}</div>;
}
