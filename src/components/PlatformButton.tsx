// src/components/PlatformButton.tsx
'use client';

import { FaYoutube, FaBook } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';

interface PlatformButtonProps {
  platform: 'youtube' | 'leetcode' | 'gfg' | 'article';
  url: string;
}

const platformConfig = {
  youtube: {
    icon: FaYoutube,
    color: 'bg-youtube hover:bg-youtube/80',
    label: 'YouTube',
  },
  leetcode: {
    icon: SiLeetcode,
    color: 'bg-leetcode hover:bg-leetcode/80',
    label: 'LeetCode',
  },
  gfg: {
    icon: SiGeeksforgeeks,
    color: 'bg-gfg hover:bg-gfg/80',
    label: 'GFG',
  },
  article: {
    icon: FaBook,
    color: 'bg-article hover:bg-article/80',
    label: 'Article',
  },
};

export default function PlatformButton({ platform, url }: PlatformButtonProps) {
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${config.color} text-white p-2 rounded-lg transition-all duration-200 flex items-center justify-center group relative`}
      title={config.label}
    >
      <Icon className="w-5 h-5" />
      <span className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
        {config.label}
      </span>
    </a>
  );
}
