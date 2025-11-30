// src/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Topic, Stats } from '@/types';
import TopicSection from '@/components/TopicSection';
import StatsCard from '@/components/StatsCard';

export default function HomePage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [topicsRes, statsRes] = await Promise.all([
        fetch('/api/topics'),
        fetch('/api/stats'),
      ]);

      const topicsData = await topicsRes.json();
      const statsData = await statsRes.json();

      setTopics(topicsData);
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading your progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {stats && <StatsCard stats={stats} />}
      
      <div className="space-y-12">
        {topics.map((topic) => (
          <TopicSection key={topic.id} topic={topic} onUpdate={fetchData} />
        ))}
      </div>
    </div>
  );
}
