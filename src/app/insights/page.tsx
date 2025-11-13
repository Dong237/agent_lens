import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/ui/Container'
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { TrendingUp, Target, Zap, BarChart3 } from 'lucide-react'

export default function InsightsPage() {
  const insights = [
    {
      title: 'Customer Service Agents Leading Growth',
      description: 'Customer service agents are experiencing 300% YoY growth, driven by enterprise adoption.',
      category: 'Market Trend',
      icon: <TrendingUp className="w-6 h-6" />,
      impact: 'High',
    },
    {
      title: 'RAG + Function Calling: The Dominant Stack',
      description: '78% of top-performing agents use RAG combined with function calling for enhanced capabilities.',
      category: 'Technology',
      icon: <Zap className="w-6 h-6" />,
      impact: 'Medium',
    },
    {
      title: 'Market Gap: Research Agents',
      description: 'Only 15% of agents focus on research tasks, presenting a significant market opportunity.',
      category: 'Opportunity',
      icon: <Target className="w-6 h-6" />,
      impact: 'High',
    },
    {
      title: 'Average Response Time Improving',
      description: 'Agent response times have improved 45% in the last 6 months due to better infrastructure.',
      category: 'Performance',
      icon: <BarChart3 className="w-6 h-6" />,
      impact: 'Medium',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-12">
        <Container>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Insights & Analysis</h1>
            <p className="text-lg text-gray-600">
              Data-driven insights from the AI agent ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {insights.map((insight, index) => (
              <Card key={index} hover>
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                      {insight.icon}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      insight.impact === 'High'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {insight.impact} Impact
                    </span>
                  </div>
                  <CardTitle>{insight.title}</CardTitle>
                  <CardDescription className="text-sm text-primary-600 mb-2">
                    {insight.category}
                  </CardDescription>
                  <p className="text-gray-700">{insight.description}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </div>

      <Footer />
    </div>
  )
}
