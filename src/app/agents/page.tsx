'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/ui/Container'
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import { Search, Filter, TrendingUp, Eye, Star, BookmarkPlus, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

export default function AgentsPage() {
  const { data: session } = useSession()
  const [agents, setAgents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [savedAgentIds, setSavedAgentIds] = useState<Set<string>>(new Set())

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'CUSTOMER_SERVICE', label: 'Customer Service' },
    { value: 'DATA_ANALYSIS', label: 'Data Analysis' },
    { value: 'CODE_GENERATION', label: 'Code Generation' },
    { value: 'CONTENT_CREATION', label: 'Content Creation' },
    { value: 'AUTOMATION', label: 'Automation' },
    { value: 'RESEARCH', label: 'Research' },
    { value: 'OTHER', label: 'Other' },
  ]

  useEffect(() => {
    fetchAgents()
    if (session) {
      fetchSavedAgents()
    }
  }, [selectedCategory, session])

  const fetchAgents = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams({
        category: selectedCategory,
        limit: '24',
      })

      const response = await fetch(`/api/agents?${params}`)
      const data = await response.json()

      if (data.success) {
        setAgents(data.data)
      }
    } catch (error) {
      console.error('Error fetching agents:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchSavedAgents = async () => {
    try {
      const response = await fetch('/api/user/saved-agents')
      const data = await response.json()

      if (data.success) {
        const ids = new Set(data.data.map((saved: any) => saved.agentId))
        setSavedAgentIds(ids)
      }
    } catch (error) {
      console.error('Error fetching saved agents:', error)
    }
  }

  const handleSaveAgent = async (agentId: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!session) {
      window.location.href = '/auth/signin'
      return
    }

    try {
      if (savedAgentIds.has(agentId)) {
        await fetch(`/api/user/saved-agents?agentId=${agentId}`, {
          method: 'DELETE',
        })
        setSavedAgentIds(prev => {
          const newSet = new Set(prev)
          newSet.delete(agentId)
          return newSet
        })
      } else {
        await fetch('/api/user/saved-agents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ agentId }),
        })
        setSavedAgentIds(prev => new Set(prev).add(agentId))
      }
    } catch (error) {
      console.error('Error saving agent:', error)
    }
  }

  const filteredAgents = agents.filter((agent: any) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      agent.name.toLowerCase().includes(query) ||
      agent.description.toLowerCase().includes(query) ||
      agent.company?.toLowerCase().includes(query)
    )
  })

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-12">
        <Container>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Agent Directory</h1>
            <p className="text-lg text-gray-600">
              Explore and track 500+ AI agents across all categories
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search agents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.value
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Agents Grid */}
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <>
              <div className="mb-4 text-sm text-gray-600">
                Showing {filteredAgents.length} agents
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAgents.map((agent: any) => (
                  <Link key={agent.id} href={`/agents/${agent.slug}`}>
                    <Card hover className="h-full relative group">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg"></div>
                          <button
                            onClick={(e) => handleSaveAgent(agent.id, e)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            {savedAgentIds.has(agent.id) ? (
                              <Bookmark className="w-5 h-5 text-primary-600 fill-current" />
                            ) : (
                              <BookmarkPlus className="w-5 h-5 text-gray-400" />
                            )}
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{agent.name}</CardTitle>
                          {agent.trending && (
                            <Badge variant="success">
                              <TrendingUp className="w-3 h-3" />
                            </Badge>
                          )}
                        </div>

                        <CardDescription className="line-clamp-2">
                          {agent.description}
                        </CardDescription>

                        {agent.company && (
                          <p className="text-sm text-gray-500 mt-2">by {agent.company}</p>
                        )}
                      </CardHeader>

                      <CardContent>
                        <div className="flex items-center justify-between">
                          <Badge>{agent.category?.replace('_', ' ')}</Badge>
                          <div className="flex items-center text-sm text-gray-600">
                            <Eye className="w-4 h-4 mr-1" />
                            {agent.views || 0}
                          </div>
                        </div>

                        {agent.metrics && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              {agent.metrics.monthlyActiveUsers && (
                                <div>
                                  <p className="text-gray-500">MAU</p>
                                  <p className="font-semibold text-gray-900">
                                    {(agent.metrics.monthlyActiveUsers / 1000).toFixed(1)}K
                                  </p>
                                </div>
                              )}
                              {agent.metrics.performanceScore && (
                                <div>
                                  <p className="text-gray-500">Score</p>
                                  <p className="font-semibold text-gray-900">
                                    {agent.metrics.performanceScore}/10
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              {filteredAgents.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-gray-600">No agents found matching your criteria</p>
                </div>
              )}
            </>
          )}
        </Container>
      </div>

      <Footer />
    </div>
  )
}
