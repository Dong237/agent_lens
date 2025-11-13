import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const savedAgents = await prisma.savedAgent.findMany({
      where: { userId: session.user.id },
      include: {
        agent: {
          include: {
            metrics: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      success: true,
      data: savedAgents
    })
  } catch (error) {
    console.error('Error fetching saved agents:', error)
    return NextResponse.json(
      { error: "Failed to fetch saved agents" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { agentId, notes, tags } = await req.json()

    const savedAgent = await prisma.savedAgent.create({
      data: {
        userId: session.user.id,
        agentId,
        notes,
        tags: tags || []
      }
    })

    return NextResponse.json({
      success: true,
      data: savedAgent
    })
  } catch (error) {
    console.error('Error saving agent:', error)
    return NextResponse.json(
      { error: "Failed to save agent" },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(req.url)
    const agentId = searchParams.get('agentId')

    if (!agentId) {
      return NextResponse.json(
        { error: "Agent ID required" },
        { status: 400 }
      )
    }

    await prisma.savedAgent.delete({
      where: {
        userId_agentId: {
          userId: session.user.id,
          agentId
        }
      }
    })

    return NextResponse.json({
      success: true
    })
  } catch (error) {
    console.error('Error removing saved agent:', error)
    return NextResponse.json(
      { error: "Failed to remove saved agent" },
      { status: 500 }
    )
  }
}
