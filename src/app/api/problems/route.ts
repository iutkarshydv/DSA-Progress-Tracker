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
