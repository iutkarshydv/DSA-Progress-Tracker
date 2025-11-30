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
