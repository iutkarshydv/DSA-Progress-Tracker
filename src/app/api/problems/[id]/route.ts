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
