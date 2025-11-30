// src/components/TopicSection.tsx
'use client';

import { Topic } from '@/types';
import SubtopicCard from './SubtopicCard';
import ProgressBar from './ProgressBar';

interface TopicSectionProps {
  topic: Topic;
  onUpdate?: () => void;
}

export default function TopicSection({ topic, onUpdate }: TopicSectionProps) {
  const allProblems = topic.subtopics.flatMap(st => st.problems);
  const completedCount = allProblems.filter(p => p.completed).length;
  const totalCount = allProblems.length;

  return (
    <div className="mb-8">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white mb-4">{topic.name}</h2>
        <ProgressBar completed={completedCount} total={totalCount} />
      </div>
      
      <div className="space-y-6">
        {topic.subtopics.map((subtopic) => (
          <SubtopicCard key={subtopic.id} subtopic={subtopic} onUpdate={onUpdate} />
        ))}
      </div>
    </div>
  );
}
