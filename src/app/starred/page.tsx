// src/app/starred/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Problem } from '@/types';
import ProblemRow from '@/components/ProblemRow';
import { FaStar } from 'react-icons/fa';

export default function StarredPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStarredProblems = async () => {
    try {
      const response = await fetch('/api/problems?starred=true');
      const data = await response.json();
      setProblems(data);
    } catch (error) {
      console.error('Error fetching starred problems:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStarredProblems();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading starred problems...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FaStar className="text-yellow-400 text-3xl" />
          <h1 className="text-4xl font-bold text-white">Starred Problems</h1>
        </div>
        <p className="text-gray-400">
          Problems you've marked to review later ({problems.length} items)
        </p>
      </div>

      {problems.length === 0 ? (
        <div className="text-center py-16">
          <FaStar className="text-gray-600 text-6xl mx-auto mb-4" />
          <p className="text-gray-400 text-lg">
            No starred problems yet. Star problems to review them later!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {problems.map((problem: any) => (
            <ProblemRow 
              key={problem.id} 
              problem={problem} 
              onUpdate={fetchStarredProblems} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
