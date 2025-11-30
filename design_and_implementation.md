# Progress Tracker - Project Design & Implementation Plan

I'll create a comprehensive design and implementation plan for your DSA Progress Tracker application.

## 📋 Project Overview

A full-stack web application to track your Data Structures & Algorithms learning progress with the following features:
- Progress tracking with completion status
- NeonDB database for persistence
- Platform-specific buttons (YouTube, LeetCode, GeeksforGeeks, Blog)
- Star/bookmark topics for later review
- Responsive design for all devices
- Deployable on Vercel

---

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless Functions)
- **Database**: NeonDB (PostgreSQL)
- **ORM**: Prisma
- **Deployment**: Vercel
- **Icons**: React Icons (for platform logos)

---

## 📊 Database Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Topic {
  id          String     @id @default(cuid())
  name        String
  order       Int
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  subtopics   Subtopic[]
}

model Subtopic {
  id          String    @id @default(cuid())
  name        String
  order       Int
  topicId     String
  topic       Topic     @relation(fields: [topicId], references: [id], onDelete: Cascade)
  problems    Problem[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Problem {
  id              String    @id @default(cuid())
  title           String
  subtopicId      String
  subtopic        Subtopic  @relation(fields: [subtopicId], references: [id], onDelete: Cascade)
  order           Int
  completed       Boolean   @default(false)
  starred         Boolean   @default(false)
  leetcodeUrl     String?
  gfgUrl          String?
  youtubeUrl      String?
  articleUrl      String?
  completedAt     DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  @@index([subtopicId])
  @@index([completed])
  @@index([starred])
}
```

---

## 🎨 UI/UX Design

### Color Scheme
```css
/* Tailwind Custom Theme */
- Primary: Blue (#3B82F6)
- Secondary: Purple (#8B5CF6)
- Success: Green (#10B981)
- Warning: Yellow (#F59E0B)
- Danger: Red (#EF4444)
- Background: Dark (#0F172A)
- Card: Dark Gray (#1E293B)
```

### Platform Colors & Logos
- **YouTube**: Red (#FF0000) - FaYoutube
- **LeetCode**: Orange (#FFA116) - SiLeetcode
- **GeeksforGeeks**: Green (#2F8D46) - SiGeeksforgeeks
- **Article/Blog**: Blue (#3B82F6) - FaBook

---

## 📁 Project Structure

```
dsa-progress-tracker/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── starred/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── problems/
│   │       │   ├── route.ts
│   │       │   └── [id]/
│   │       │       └── route.ts
│   │       ├── topics/
│   │       │   └── route.ts
│   │       └── stats/
│   │           └── route.ts
│   ├── components/
│   │   ├── TopicSection.tsx
│   │   ├── SubtopicCard.tsx
│   │   ├── ProblemRow.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── StatsCard.tsx
│   │   ├── PlatformButton.tsx
│   │   ├── StarButton.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── utils.ts
│   │   └── constants.ts
│   └── types/
│       └── index.ts
├── public/
│   └── favicon.ico
├── .env
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🔧 Implementation Files

### 1. Environment Variables

```bash
# .env.example
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 2. Package.json

```json
{
  "name": "dsa-progress-tracker",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "postinstall": "prisma generate",
    "prisma:seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  },
  "dependencies": {
    "@prisma/client": "^5.7.0",
    "next": "^14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-icons": "^4.12.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.1.0"
  },
  "devDependencies": {
    "@types/node": "^20.10.5",
    "@types/react": "^18.2.45",
    "@types/react-dom": "^18.2.18",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "prisma": "^5.7.0",
    "tailwindcss": "^3.3.6",
    "typescript": "^5.3.3",
    "ts-node": "^10.9.2"
  }
}
```

### 3. Tailwind Configuration

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        youtube: '#FF0000',
        leetcode: '#FFA116',
        gfg: '#2F8D46',
        article: '#3B82F6',
      },
    },
  },
  plugins: [],
}
```

### 4. Database Seed File

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

interface CSVRow {
  completed: string;
  title: string;
  link: string;
  youtubeUrl: string;
  articleUrl: string;
}

async function parseCSV(): Promise<any[]> {
  const csvPath = path.join(__dirname, '..', 'Master DSA using GFG and Leetcode - Sheet1.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const lines = content.split('\n');
  
  const data: any[] = [];
  let currentTopic: string | null = null;
  let currentSubtopic: string | null = null;
  let topicOrder = 0;
  let subtopicOrder = 0;
  let problemOrder = 0;

  for (let i = 6; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const columns = line.split(',').map(col => col.trim());
    
    // Detect Topic (e.g., "1. Basics of programming")
    if (columns[1] && columns[1].match(/^\d+\.\s+/)) {
      currentTopic = columns[1];
      topicOrder++;
      subtopicOrder = 0;
      data.push({
        type: 'topic',
        name: currentTopic,
        order: topicOrder,
      });
      continue;
    }

    // Detect Subtopic (e.g., "1.1 Time and Space Complexity")
    if (columns[1] && columns[1].match(/^\d+\.\d+\s+/)) {
      currentSubtopic = columns[1];
      subtopicOrder++;
      problemOrder = 0;
      data.push({
        type: 'subtopic',
        name: currentSubtopic,
        topicName: currentTopic,
        order: subtopicOrder,
      });
      continue;
    }

    // Detect Problem
    if (columns[0] || columns[1]) {
      const completed = columns[0]?.toLowerCase() === 'completed';
      const title = columns[1];
      const link = columns[2];
      const youtubeUrl = columns[3];
      const articleUrl = columns[4];

      if (title && currentSubtopic) {
        problemOrder++;
        data.push({
          type: 'problem',
          title,
          subtopicName: currentSubtopic,
          order: problemOrder,
          completed,
          leetcodeUrl: link?.includes('leetcode') ? link : null,
          gfgUrl: link?.includes('geeksforgeeks') || link?.includes('naukri') ? link : null,
          youtubeUrl: youtubeUrl || null,
          articleUrl: articleUrl || null,
        });
      }
    }
  }

  return data;
}

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.problem.deleteMany();
  await prisma.subtopic.deleteMany();
  await prisma.topic.deleteMany();

  const data = await parseCSV();

  const topicMap = new Map<string, string>();
  const subtopicMap = new Map<string, string>();

  // Create topics
  for (const item of data.filter(d => d.type === 'topic')) {
    const topic = await prisma.topic.create({
      data: {
        name: item.name,
        order: item.order,
      },
    });
    topicMap.set(item.name, topic.id);
    console.log(`✅ Created topic: ${item.name}`);
  }

  // Create subtopics
  for (const item of data.filter(d => d.type === 'subtopic')) {
    const topicId = topicMap.get(item.topicName);
    if (topicId) {
      const subtopic = await prisma.subtopic.create({
        data: {
          name: item.name,
          order: item.order,
          topicId,
        },
      });
      subtopicMap.set(item.name, subtopic.id);
      console.log(`✅ Created subtopic: ${item.name}`);
    }
  }

  // Create problems
  for (const item of data.filter(d => d.type === 'problem')) {
    const subtopicId = subtopicMap.get(item.subtopicName);
    if (subtopicId) {
      await prisma.problem.create({
        data: {
          title: item.title,
          order: item.order,
          subtopicId,
          completed: item.completed,
          leetcodeUrl: item.leetcodeUrl,
          gfgUrl: item.gfgUrl,
          youtubeUrl: item.youtubeUrl,
          articleUrl: item.articleUrl,
          completedAt: item.completed ? new Date() : null,
        },
      });
      console.log(`✅ Created problem: ${item.title}`);
    }
  }

  console.log('🎉 Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

### 5. Core Components

````typescript
// src/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
````

````typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getProgressPercentage(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}
````

````typescript
// src/types/index.ts
export interface Problem {
  id: string;
  title: string;
  order: number;
  completed: boolean;
  starred: boolean;
  leetcodeUrl: string | null;
  gfgUrl: string | null;
  youtubeUrl: string | null;
  articleUrl: string | null;
  completedAt: Date | null;
  subtopicId: string;
}

export interface Subtopic {
  id: string;
  name: string;
  order: number;
  problems: Problem[];
}

export interface Topic {
  id: string;
  name: string;
  order: number;
  subtopics: Subtopic[];
}

export interface Stats {
  totalProblems: number;
  completedProblems: number;
  starredProblems: number;
  progressPercentage: number;
}
````

````typescript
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
````

````typescript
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
````

````typescript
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
            onUpdate={onUpdate}
          />
        </div>
      </div>
    </div>
  );
}
````

````typescript
// src/components/ProgressBar.tsx
interface ProgressBarProps {
  completed: number;
  total: number;
  showLabel?: boolean;
}

export default function ProgressBar({ completed, total, showLabel = true }: ProgressBarProps) {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>{completed} / {total} completed</span>
          <span>{percentage.toFixed(1)}%</span>
        </div>
      )}
      <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
````

````typescript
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
````

````typescript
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
````

````typescript
// src/components/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaStar, FaHome } from 'react-icons/fa';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">DS</span>
            </div>
            <h1 className="text-2xl font-bold text-white">DSA Progress Tracker</h1>
          </div>

          <nav className="flex items-center space-x-4">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                pathname === '/' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-slate-800'
              }`}
            >
              <FaHome />
              <span>Home</span>
            </Link>
            <Link
              href="/starred"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                pathname === '/starred' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-slate-800'
              }`}
            >
              <FaStar />
              <span>Starred</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
````

````typescript
// src/components/StatsCard.tsx
import { Stats } from '@/types';
import { FaCheckCircle, FaStar, FaTasks } from 'react-icons/fa';

interface StatsCardProps {
  stats: Stats;
}

export default function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm mb-1">Total Problems</p>
            <p className="text-3xl font-bold">{stats.totalProblems}</p>
          </div>
          <FaTasks className="text-4xl opacity-20" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm mb-1">Completed</p>
            <p className="text-3xl font-bold">{stats.completedProblems}</p>
          </div>
          <FaCheckCircle className="text-4xl opacity-20" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-yellow-100 text-sm mb-1">Starred</p>
            <p className="text-3xl font-bold">{stats.starredProblems}</p>
          </div>
          <FaStar className="text-4xl opacity-20" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm mb-1">Progress</p>
            <p className="text-3xl font-bold">{stats.progressPercentage}%</p>
          </div>
          <div className="text-4xl opacity-20">📊</div>
        </div>
      </div>
    </div>
  );
}
````

### 6. API Routes

````typescript
// src/app/api/problems/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const starred = searchParams.get('starred');

    const problems = await prisma.problem.findMany({
      where: starred === 'true' ? { starred: true } : undefined,
      include: {
        subtopic: {
          include: {
            topic: true,
          },
        },
      },
      orderBy: [
        { subtopic: { topic: { order: 'asc' } } },
        { subtopic: { order: 'asc' } },
        { order: 'asc' },
      ],
    });

    return NextResponse.json(problems);
  } catch (error) {
    console.error('Error fetching problems:', error);
    return NextResponse.json(
      { error: 'Failed to fetch problems' },
      { status: 500 }
    );
  }
}
````

````typescript
// src/app/api/problems/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { completed, starred, completedAt } = body;

    const updateData: any = {};
    if (typeof completed === 'boolean') {
      updateData.completed = completed;
      updateData.completedAt = completed ? (completedAt || new Date()) : null;
    }
    if (typeof starred === 'boolean') {
      updateData.starred = starred;
    }

    const problem = await prisma.problem.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json(problem);
  } catch (error) {
    console.error('Error updating problem:', error);
    return NextResponse.json(
      { error: 'Failed to update problem' },
      { status: 500 }
    );
  }
}
````

````typescript
// src/app/api/topics/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const topics = await prisma.topic.findMany({
      include: {
        subtopics: {
          include: {
            problems: {
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(topics);
  } catch (error) {
    console.error('Error fetching topics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch topics' },
      { status: 500 }
    );
  }
}
````

````typescript
// src/app/api/stats/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const totalProblems = await prisma.problem.count();
    const completedProblems = await prisma.problem.count({
      where: { completed: true },
    });
    const starredProblems = await prisma.problem.count({
      where: { starred: true },
    });

    const progressPercentage = totalProblems > 0 
      ? Math.round((completedProblems / totalProblems) * 100) 
      : 0;

    return NextResponse.json({
      totalProblems,
      completedProblems,
      starredProblems,
      progressPercentage,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
````

### 7. Pages

````typescript
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DSA Progress Tracker',
  description: 'Track your Data Structures & Algorithms learning progress',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-white min-h-screen`}>
        <Header />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
````

````typescript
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
````

````typescript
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
          <p className="text-gray-400 text-lg">No starred problems yet</p>
          <p className="text-gray-500 text-sm mt-2">
            Star problems you want to review later by clicking the star icon
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {problems.map((problem: any) => (
            <div key={problem.id} className="bg-slate-800/30 p-4 rounded-lg">
              <div className="text-xs text-gray-500 mb-2">
                {problem.subtopic.topic.name} → {problem.subtopic.name}
              </div>
              <ProblemRow problem={problem} onUpdate={fetchStarredProblems} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
````

````css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 255, 255, 255;
  --background-start-rgb: 15, 23, 42;
  --background-end-rgb: 15, 23, 42;
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--background-end-rgb))
    )
    rgb(var(--background-start-rgb));
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #1e293b;
}

::-webkit-scrollbar-thumb {
  background: #475569;
  border-radius: 5px;
}

::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}
````

---

## 🚀 Deployment Steps

### 1. Setup NeonDB

1. Go to [neon.tech](https://neon.tech) and create an account
2. Create a new project
3. Copy the connection string (it will look like: `postgresql://user:password@host/dbname?sslmode=require`)

### 2. Local Development

```bash
# Clone and setup
git clone <your-repo-url>
cd dsa-progress-tracker

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env and add your DATABASE_URL

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed the database with your CSV data
npm run prisma:seed

# Start development server
npm run dev
```

### 3. Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables:
   - `DATABASE_URL`: Your NeonDB connection string
5. Deploy!

### 4. Vercel Configuration

```json
{
  "buildCommand": "prisma generate && next build",
  "devCommand": "next dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "outputDirectory": ".next"
}
```

---

## 📱 Features Summary

✅ **Progress Tracking**
- Mark problems as completed/incomplete
- Real-time progress statistics
- Visual progress bars for topics and subtopics

✅ **Star/Bookmark System**
- Star important problems for later review
- Dedicated starred problems page
- Quick access to bookmarked content

✅ **Platform Integration**
- YouTube video links with red button
- LeetCode problems with orange button
- GeeksforGeeks problems with green button
- Blog articles with blue button
- All with recognizable platform logos

✅ **Responsive Design**
- Mobile-friendly interface
- Collapsible sections
- Smooth animations and transitions

✅ **Database Persistence**
- All progress saved in NeonDB
- Fast queries with Prisma ORM
- Automatic data synchronization

---

## 🎯 Next Steps

1. Create your GitHub repository
2. Set up your NeonDB database
3. Copy all the code files from this design
4. Place your CSV file in the root directory
5. Run the seed script to populate the database
6. Deploy to Vercel
7. Start tracking your DSA progress!

Would you like me to create the actual GitHub repository structure with all these files, or would you like me to explain any specific component in more detail?