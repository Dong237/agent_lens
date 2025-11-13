import { User, Agent, Subscription, AgentMetrics } from '@prisma/client'

export type UserWithSubscription = User & {
  subscription: Subscription | null
}

export type AgentWithMetrics = Agent & {
  metrics: AgentMetrics | null
  _count?: {
    savedBy: number
  }
}

export interface DashboardStats {
  totalAgents: number
  trendingAgents: number
  newAgents: number
  savedAgents: number
}

export interface ChartData {
  name: string
  value: number
  date?: string
}

export interface FilterOptions {
  categories?: string[]
  status?: string[]
  features?: string[]
  pricing?: string[]
  search?: string
}

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  meta?: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}
