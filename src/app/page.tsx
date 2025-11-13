import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import Container from '@/components/ui/Container'
import {
  TrendingUp,
  Search,
  BarChart3,
  Users,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <Container>
          <div className="text-center max-w-4xl mx-auto relative">
            <div className="inline-flex items-center bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2" />
              Track the future of AI agents
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
              Your Intelligence Layer for{' '}
              <span className="text-gradient">AI Agents</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Track, analyze, and personalize everything about AI agents. Built for founders, investors, and researchers who need to stay ahead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link href="/auth/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/agents">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Agents
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to track AI agents
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools for tracking, analyzing, and understanding the AI agent ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-primary-600" />
                </div>
                <CardTitle>Comprehensive Database</CardTitle>
                <CardDescription>
                  Access detailed profiles of 500+ AI agents across all categories with real-time updates
                </CardDescription>
              </CardHeader>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-primary-600" />
                </div>
                <CardTitle>Advanced Analytics</CardTitle>
                <CardDescription>
                  Track performance metrics, growth trends, and market insights with powerful analytics
                </CardDescription>
              </CardHeader>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary-600" />
                </div>
                <CardTitle>Market Trends</CardTitle>
                <CardDescription>
                  Stay ahead with real-time trend analysis and predictive insights on the agent market
                </CardDescription>
              </CardHeader>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary-600" />
                </div>
                <CardTitle>Personalized Insights</CardTitle>
                <CardDescription>
                  Get customized recommendations based on your role: founder, investor, or researcher
                </CardDescription>
              </CardHeader>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary-600" />
                </div>
                <CardTitle>Real-time Alerts</CardTitle>
                <CardDescription>
                  Never miss important updates with instant notifications on agents you follow
                </CardDescription>
              </CardHeader>
            </Card>

            <Card hover>
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <CardTitle>Enterprise Ready</CardTitle>
                <CardDescription>
                  API access, custom integrations, and dedicated support for teams and organizations
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </Container>
      </section>

      {/* Target Users Section */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built for AI Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored experiences for different roles in the AI agent ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-primary-200">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">👔</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Founders & PMs</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Track competitor agents and features</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Identify market gaps and opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Monitor industry trends and adoption</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary-200">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Investors</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-secondary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Track agent startup traction and growth</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-secondary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Evaluate competitive moats and positioning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-secondary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Access funding and valuation data</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary-200">
              <CardContent className="p-8">
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Engineers & Researchers</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Explore agent architectures and stacks</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Compare performance and capabilities</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">Access technical documentation and APIs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <Container>
          <div className="text-center text-white max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to track the AI agent revolution?
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of founders, investors, and researchers using AgentLens
            </p>
            <Link href="/auth/signup">
              <Button size="lg" variant="outline" className="bg-white text-primary-600 hover:bg-gray-100">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
