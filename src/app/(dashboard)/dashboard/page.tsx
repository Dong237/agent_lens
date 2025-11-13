'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/ui/Container'
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import {
  TrendingUp,
  BookmarkPlus,
  Eye,
  Sparkles,
  ArrowRight,
  BarChart3,
  Target,
  DollarSign
} from 'lucide-react'
import Link from 'next/link'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [savedAgents, setSavedAgents] = useState([])
  const [trendingAgents, setTrendingAgents] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  useEffect(() => {
    if (session) {
      fetchDashboardData()
    }
  }, [session])

  const fetchDashboardData = async () => {
    try {
      const [savedRes, trendingRes] = await Promise.all([
        fetch('/api/user/saved-agents'),
        fetch('/api/agents?trending=true&limit=6')
      ])

      const savedData = await savedRes.json()
      const trendingData = await trendingRes.json()

      if (savedData.success) {
        setSavedAgents(savedData.data)
      }

      if (trendingData.success) {
        setTrendingAgents(trendingData.data)
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const getPersonalizedContent = () => {
    const userType = session.user.userType

    switch (userType) {
      case 'FOUNDER_PM':
        return {
          title: 'Product Intelligence',
          description: 'Track competitors, identify market gaps, and stay ahead of trends',
          icon: <Target className="w-6 h-6" />,
          insights: [
            'New customer service agents gaining traction',
            '3 competitors launched automation features',
            'Market opportunity in research agents'
          ]
        }
      case 'INVESTOR':
        return {
          title: 'Investment Intelligence',
          description: 'Track startups, evaluate traction, and identify opportunities',
          icon: <DollarSign className="w-6 h-6" />,
          insights: [
            '5 agent startups raised funding this week',
            'Customer service agents showing 300% growth',
            'Top moats: proprietary data & integrations'
          ]
        }
      case 'ENGINEER_RESEARCHER':
        return {
          title: 'Technical Intelligence',
          description: 'Explore architectures, compare capabilities, and learn from the best',
          icon: <BarChart3 className="w-6 h-6" />,
          insights: [
            'RAG + function calling most popular stack',
            'New benchmarks published for code agents',
            'Open-source agent frameworks trending'
          ]
        }
      default:
        return {
          title: 'Your Intelligence Dashboard',
          description: 'Track and analyze AI agents',
          icon: <Sparkles className="w-6 h-6" />,
          insights: []
        }
    }
  }

  const personalizedContent = getPersonalizedContent()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-12">
        <Container>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {session.user.name}
            </h1>
            <p className="text-lg text-gray-600">
              Here's what's happening in the AI agent ecosystem
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Saved Agents</p>
                    <p className="text-3xl font-bold text-gray-900">{savedAgents.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <BookmarkPlus className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Trending</p>
                    <p className="text-3xl font-bold text-gray-900">24</p>
                  </div>
                  <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-secondary-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Agents</p>
                    <p className="text-3xl font-bold text-gray-900">500+</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">New This Week</p>
                    <p className="text-3xl font-bold text-gray-900">12</p>
                  </div>
                  <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-secondary-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Personalized Section */}
          <Card className="mb-8 border-2 border-primary-200">
            <CardHeader>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                  {personalizedContent.icon}
                </div>
                <div>
                  <CardTitle>{personalizedContent.title}</CardTitle>
                  <CardDescription>{personalizedContent.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {personalizedContent.insights.map((insight, index) => (
                  <div key={index} className="flex items-start">
                    <Sparkles className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700">{insight}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/insights">
                  <Button variant="outline">
                    View All Insights
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Trending Agents */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Trending Agents</h2>
              <Link href="/agents?trending=true">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingAgents.map((agent: any) => (
                <Link key={agent.id} href={`/agents/${agent.slug}`}>
                  <Card hover className="h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg"></div>
                        <Badge variant="success">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <CardDescription className="line-clamp-2">{agent.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{agent.category?.replace('_', ' ')}</span>
                        <span className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {agent.views}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Saved Agents */}
          {savedAgents.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your Saved Agents</h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedAgents.map((saved: any) => (
                  <Link key={saved.id} href={`/agents/${saved.agent.slug}`}>
                    <Card hover className="h-full">
                      <CardHeader>
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg mb-3"></div>
                        <CardTitle className="text-lg">{saved.agent.name}</CardTitle>
                        <CardDescription className="line-clamp-2">{saved.agent.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{saved.agent.category?.replace('_', ' ')}</span>
                          <Badge>{saved.agent.status}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>

      <Footer />
    </div>
  )
}
