// src/components/SubtopicCard.tsx
'use client';

import { useState } from 'react';
import { Subtopic } from '@/types';
import ProblemRow from './ProblemRow';
import ProgressBar from './ProgressBar';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

interface SubtopicCardProps {
  subtopic: Subtopic;
  onUpdate?: () => void;
}

export default function SubtopicCard({ subtopic, onUpdate }: SubtopicCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const completedCount = subtopic.problems.filter(p => p.completed).length;
  const totalCount = subtopic.problems.length;

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
      <div
        className="p-4 cursor-pointer hover:bg-slate-800/80 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold text-white">{subtopic.name}</h3>
          <button className="text-gray-400 hover:text-white">
            {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
          </button>
        </div>
        <ProgressBar completed={completedCount} total={totalCount} />
      </div>

      {isExpanded && (
        <div className="p-4 pt-0 space-y-3">
          {subtopic.problems.map((problem) => (
            <ProblemRow key={problem.id} problem={problem} onUpdate={onUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}
