import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/ui/Container'
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function TrendsPage() {
  const trends = [
    {
      category: 'Customer Service',
      growth: 45,
      agents: 89,
      trending: 'up',
    },
    {
      category: 'Code Generation',
      growth: 38,
      agents: 67,
      trending: 'up',
    },
    {
      category: 'Data Analysis',
      growth: 32,
      agents: 54,
      trending: 'up',
    },
    {
      category: 'Content Creation',
      growth: 28,
      agents: 92,
      trending: 'up',
    },
    {
      category: 'Automation',
      growth: 15,
      agents: 43,
      trending: 'up',
    },
    {
      category: 'Research',
      growth: -5,
      agents: 28,
      trending: 'down',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-12">
        <Container>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Market Trends</h1>
            <p className="text-lg text-gray-600">
              Real-time trends and growth metrics across agent categories
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Category Growth (Last 30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="min-w-[200px]">
                        <h3 className="font-medium text-gray-900">{trend.category}</h3>
                        <p className="text-sm text-gray-600">{trend.agents} agents</p>
                      </div>

                      <div className="flex-1">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              trend.growth > 0 ? 'bg-green-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.abs(trend.growth)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="min-w-[100px] text-right">
                        <div className="flex items-center justify-end">
                          {trend.trending === 'up' ? (
                            <>
                              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                              <span className="text-green-600 font-medium">
                                +{trend.growth}%
                              </span>
                            </>
                          ) : (
                            <>
                              <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                              <span className="text-red-600 font-medium">
                                {trend.growth}%
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">Total Market Size</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">$4.2B</p>
                <Badge variant="success">+156% YoY</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">Funded Startups</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">247</p>
                <Badge variant="success">+89 this year</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-600 mb-1">Total Funding</p>
                <p className="text-3xl font-bold text-gray-900 mb-2">$2.1B</p>
                <Badge variant="success">+203% YoY</Badge>
              </CardContent>
            </Card>
          </div>
        </Container>
      </div>

      <Footer />
    </div>
  )
}
