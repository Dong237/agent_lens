import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const agent = await prisma.agent.findUnique({
      where: { slug: params.slug },
      include: {
        metrics: true,
        _count: {
          select: { savedBy: true }
        }
      }
    })

    if (!agent) {
      return NextResponse.json(
        { error: "Agent not found" },
        { status: 404 }
      )
    }

    // Increment view count
    await prisma.agent.update({
      where: { id: agent.id },
      data: { views: { increment: 1 } }
    })

    return NextResponse.json({
      success: true,
      data: agent
    })
  } catch (error) {
    console.error('Error fetching agent:', error)
    return NextResponse.json(
      { error: "Failed to fetch agent" },
      { status: 500 }
    )
  }
}
