import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)

    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    const trending = searchParams.get('trending') === 'true'
    const featured = searchParams.get('featured') === 'true'

    const skip = (page - 1) * limit

    const where: any = {}

    if (category && category !== 'all') {
      where.category = category
    }

    if (status) {
      where.status = status
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (trending) {
      where.trending = true
    }

    if (featured) {
      where.featured = true
    }

    const [agents, total] = await Promise.all([
      prisma.agent.findMany({
        where,
        include: {
          metrics: true,
          _count: {
            select: { savedBy: true }
          }
        },
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc'
        }
      }),
      prisma.agent.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: agents,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching agents:', error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch agents" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await req.json()

    const agent = await prisma.agent.create({
      data: {
        ...body,
        metrics: {
          create: {}
        }
      },
      include: {
        metrics: true
      }
    })

    return NextResponse.json({
      success: true,
      data: agent
    })
  } catch (error) {
    console.error('Error creating agent:', error)
    return NextResponse.json(
      { success: false, error: "Failed to create agent" },
      { status: 500 }
    )
  }
}
