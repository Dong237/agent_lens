'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/ui/Container'
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import {
  BookmarkPlus,
  Bookmark,
  ExternalLink,
  Github,
  Users,
  TrendingUp,
  Zap,
  CheckCircle2,
  BarChart3
} from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function AgentDetailPage() {
  const { slug } = useParams()
  const { data: session } = useSession()
  const [agent, setAgent] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    if (slug) {
      fetchAgent()
    }
  }, [slug])

  const fetchAgent = async () => {
    try {
      const response = await fetch(`/api/agents/${slug}`)
      const data = await response.json()

      if (data.success) {
        setAgent(data.data)
      }
    } catch (error) {
      console.error('Error fetching agent:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!session) {
      window.location.href = '/auth/signin'
      return
    }

    try {
      if (isSaved) {
        await fetch(`/api/user/saved-agents?agentId=${agent.id}`, {
          method: 'DELETE',
        })
        setIsSaved(false)
      } else {
        await fetch('/api/user/saved-agents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ agentId: agent.id }),
        })
        setIsSaved(true)
      }
    } catch (error) {
      console.error('Error saving agent:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!agent) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Agent not found</h1>
            <Link href="/agents">
              <Button>Back to Agents</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-12">
        <Container>
          {/* Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-xl"></div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{agent.name}</h1>
                    {agent.trending && (
                      <Badge variant="success">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        Trending
                      </Badge>
                    )}
                    <Badge>{agent.status}</Badge>
                  </div>
                  {agent.company && (
                    <p className="text-gray-600 mb-3">by {agent.company}</p>
                  )}
                  <p className="text-lg text-gray-700">{agent.description}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={handleSave}>
                  {isSaved ? (
                    <>
                      <Bookmark className="w-4 h-4 mr-2 fill-current" />
                      Saved
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4 mr-2" />
                      Save
                    </>
                  )}
                </Button>
                {agent.website && (
                  <Link href={agent.website} target="_blank">
                    <Button>
                      Visit Website
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="info">{agent.category?.replace('_', ' ')}</Badge>
              {agent.openSource && <Badge variant="success">Open Source</Badge>}
              {agent.apiAvailable && <Badge variant="info">API Available</Badge>}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Metrics */}
              {agent.metrics && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Performance Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      {agent.metrics.monthlyActiveUsers && (
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Monthly Active Users</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {(agent.metrics.monthlyActiveUsers / 1000).toFixed(1)}K
                          </p>
                        </div>
                      )}
                      {agent.metrics.performanceScore && (
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Performance Score</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {agent.metrics.performanceScore}/10
                          </p>
                        </div>
                      )}
                      {agent.metrics.accuracyRate && (
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Accuracy Rate</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {(agent.metrics.accuracyRate * 100).toFixed(1)}%
                          </p>
                        </div>
                      )}
                      {agent.metrics.uptime && (
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Uptime</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {(agent.metrics.uptime * 100).toFixed(1)}%
                          </p>
                        </div>
                      )}
                      {agent.metrics.userRating && (
                        <div>
                          <p className="text-sm text-gray-600 mb-1">User Rating</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {agent.metrics.userRating}/5
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Features */}
              {agent.features && agent.features.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Key Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {agent.features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Use Cases */}
              {agent.useCases && agent.useCases.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Use Cases</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {agent.useCases.map((useCase: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-primary-600 mr-2">•</span>
                          <span className="text-gray-700">{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Technology Stack */}
              {agent.technologyStack && agent.technologyStack.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Technology Stack</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {agent.technologyStack.map((tech: string, index: number) => (
                        <Badge key={index} variant="default">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Company Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Company Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {agent.company && (
                    <div>
                      <p className="text-gray-600">Company</p>
                      <p className="font-medium text-gray-900">{agent.company}</p>
                    </div>
                  )}
                  {agent.teamSize && (
                    <div>
                      <p className="text-gray-600">Team Size</p>
                      <p className="font-medium text-gray-900">{agent.teamSize}</p>
                    </div>
                  )}
                  {agent.funding && (
                    <div>
                      <p className="text-gray-600">Funding</p>
                      <p className="font-medium text-gray-900">{agent.funding}</p>
                    </div>
                  )}
                  {agent.foundedDate && (
                    <div>
                      <p className="text-gray-600">Founded</p>
                      <p className="font-medium text-gray-900">
                        {new Date(agent.foundedDate).getFullYear()}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Integrations */}
              {agent.integrations && agent.integrations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Integrations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {agent.integrations.map((integration: string, index: number) => (
                        <Badge key={index} variant="default">
                          {integration}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Views</span>
                    <span className="font-medium text-gray-900">{agent.views || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Saved by</span>
                    <span className="font-medium text-gray-900">
                      {agent._count?.savedBy || 0} users
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </div>

      <Footer />
    </div>
  )
}
