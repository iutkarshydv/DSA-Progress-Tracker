// src/components/StarButton.tsx
'use client';

import { useState } from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

interface StarButtonProps {
  problemId: string;
  initialStarred: boolean;
  onToggle?: (starred: boolean) => void;
}

export default function StarButton({ problemId, initialStarred, onToggle }: StarButtonProps) {
  const [starred, setStarred] = useState(initialStarred);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/problems/${problemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ starred: !starred }),
      });

      if (response.ok) {
        const newStarred = !starred;
        setStarred(newStarred);
        onToggle?.(newStarred);
      }
    } catch (error) {
      console.error('Failed to toggle star:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className="text-yellow-400 hover:text-yellow-500 transition-colors disabled:opacity-50"
      title={starred ? 'Remove from starred' : 'Add to starred'}
    >
      {starred ? <FaStar className="w-5 h-5" /> : <FaRegStar className="w-5 h-5" />}
    </button>
  );
}
