import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Container from '@/components/ui/Container'
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { CheckCircle2, Zap, Building2, Users } from 'lucide-react'
import Link from 'next/link'

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: 0,
      description: 'Perfect for exploring the AI agent ecosystem',
      icon: <Users className="w-6 h-6" />,
      features: [
        'Access to 50 agents',
        'Basic analytics',
        'Weekly digest',
        'Community support',
        'Limited search filters',
      ],
      cta: 'Get Started',
      href: '/auth/signup',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: 49,
      description: 'For professionals who need comprehensive insights',
      icon: <Zap className="w-6 h-6" />,
      features: [
        'Unlimited agent access',
        'Advanced analytics & insights',
        'Real-time trend alerts',
        'Custom reports',
        'Priority support',
        'Export data (CSV/JSON)',
        'API access (5K requests/month)',
        'Save unlimited agents',
      ],
      cta: 'Start Pro Trial',
      href: '/auth/signup',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 199,
      description: 'For teams and organizations',
      icon: <Building2 className="w-6 h-6" />,
      features: [
        'Everything in Pro',
        'Unlimited API access',
        'Custom integrations',
        'Dedicated account manager',
        'White-label reports',
        'Team collaboration (up to 10 users)',
        'SLA guarantee (99.9% uptime)',
        'Custom data feeds',
        'Advanced security features',
      ],
      cta: 'Contact Sales',
      href: '/contact',
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-12">
        <Container>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your needs. All plans include a 14-day free trial.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.highlighted ? 'border-2 border-primary-600 shadow-xl' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <CardHeader>
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 text-primary-600">
                    {plan.icon}
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>

                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600">/month</span>
                  </div>
                </CardHeader>

                <CardContent>
                  <Link href={plan.href}>
                    <Button
                      variant={plan.highlighted ? 'primary' : 'outline'}
                      className="w-full mb-6"
                    >
                      {plan.cta}
                    </Button>
                  </Link>

                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    Can I change plans at any time?
                  </h3>
                  <p className="text-gray-600">
                    Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    What payment methods do you accept?
                  </h3>
                  <p className="text-gray-600">
                    We accept all major credit cards (Visa, Mastercard, American Express) and offer invoicing for Enterprise customers.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    Is there a free trial?
                  </h3>
                  <p className="text-gray-600">
                    Yes! All paid plans come with a 14-day free trial. No credit card required for the Free plan.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    What's included in API access?
                  </h3>
                  <p className="text-gray-600">
                    Pro plans get 5,000 API requests per month. Enterprise plans have unlimited access. Our RESTful API provides access to all agent data, metrics, and insights.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    Do you offer discounts for annual billing?
                  </h3>
                  <p className="text-gray-600">
                    Yes! Save 20% when you choose annual billing. Contact our sales team for custom Enterprise pricing.
                  </p>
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
