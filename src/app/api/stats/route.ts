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
