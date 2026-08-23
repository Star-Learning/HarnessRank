'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/components/language-provider';

export type TopicSignal = { name: string; count: number };

export function DynamicTopic({ topics, repositoryCount }: { topics: TopicSignal[]; repositoryCount: number }) {
  const { language } = useLanguage();
  const signals = useMemo(() => topics.length > 0 ? topics : [
    { name: 'web-ui', count: 0 }, { name: 'automation', count: 0 }, { name: 'vision', count: 0 }, { name: 'memory', count: 0 },
  ], [topics]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((value) => (value + 1) % signals.length), 3200);
    return () => window.clearInterval(timer);
  }, [signals.length]);

  const topic = signals[active % signals.length];
  return (
    <div className="topic-pulse" aria-live="polite">
      <div className="topic-pulse-label"><i /><span>{language === 'zh' ? '热门 Topic' : 'Trending topic'}</span><small>LIVE</small></div>
      <div className="topic-pulse-main" key={topic.name}>
        <strong>#{topic.name}</strong>
        <span>{topic.count > 0 ? `${topic.count} ${language === 'zh' ? '个相关仓库' : 'related repositories'}` : `${repositoryCount} ${language === 'zh' ? '个仓库' : 'repositories'}`}</span>
      </div>
      <div className="topic-pulse-track" aria-hidden="true">
        {signals.slice(0, 6).map((signal, index) => <i className={index === active % signals.length ? 'active' : ''} key={signal.name} />)}
      </div>
    </div>
  );
}
