// src/components/ProblemRow.tsx
'use client';

import { useState } from 'react';
import { Problem } from '@/types';
import PlatformButton from './PlatformButton';
import StarButton from './StarButton';
import { FaCheckCircle, FaCircle } from 'react-icons/fa';

interface ProblemRowProps {
  problem: Problem;
  onUpdate?: () => void;
}

export default function ProblemRow({ problem, onUpdate }: ProblemRowProps) {
  const [completed, setCompleted] = useState(problem.completed);
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/problems/${problem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          completed: !completed,
          completedAt: !completed ? new Date().toISOString() : null,
        }),
      });

      if (response.ok) {
        setCompleted(!completed);
        onUpdate?.();
      }
    } catch (error) {
      console.error('Failed to toggle completion:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`bg-slate-800 p-4 rounded-lg border border-slate-700 hover:border-slate-600 transition-all ${completed ? 'opacity-75' : ''}`}>
      <div className="flex items-center gap-4">
        <button
          onClick={handleToggleComplete}
          disabled={loading}
          className="flex-shrink-0"
        >
          {completed ? (
            <FaCheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <FaCircle className="w-6 h-6 text-gray-500 hover:text-gray-400" />
          )}
        </button>

        <div className="flex-1">
          <h4 className={`text-base font-medium ${completed ? 'line-through text-gray-400' : 'text-white'}`}>
            {problem.title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          {problem.youtubeUrl && (
            <PlatformButton platform="youtube" url={problem.youtubeUrl} />
          )}
          {problem.leetcodeUrl && (
            <PlatformButton platform="leetcode" url={problem.leetcodeUrl} />
          )}
          {problem.gfgUrl && (
            <PlatformButton platform="gfg" url={problem.gfgUrl} />
          )}
          {problem.articleUrl && (
            <PlatformButton platform="article" url={problem.articleUrl} />
          )}
          <StarButton 
            problemId={problem.id} 
            initialStarred={problem.starred}
            onToggle={onUpdate}
          />
        </div>
      </div>
    </div>
  );
}
