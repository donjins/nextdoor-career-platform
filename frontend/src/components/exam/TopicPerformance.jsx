import React from 'react';
import { HorizontalBarList } from '../Charts';

export default function TopicPerformance({
  title = 'Topic-wise performance',
  items = [],
  labelKey = 'topic'
}) {
  if (!items.length) return null;

  return (
    <div className="stack-sm">
      <span className="eyebrow">{title}</span>
      <HorizontalBarList
        items={items.map((item) => ({
          label: `${item[labelKey]} (${item.correct}/${item.total})`,
          value: item.accuracy,
          tone: item.accuracy >= 75 ? 'sage' : item.accuracy >= 50 ? 'yellow' : 'coral'
        }))}
      />
    </div>
  );
}
