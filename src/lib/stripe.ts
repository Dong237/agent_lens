import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
  typescript: true,
})

export const STRIPE_PRICES = {
  PRO: {
    monthly: 'price_pro_monthly',
    annually: 'price_pro_annually',
  },
  ENTERPRISE: {
    monthly: 'price_enterprise_monthly',
    annually: 'price_enterprise_annually',
  },
}

export const SUBSCRIPTION_PLANS = {
  FREE: {
    name: 'Free',
    price: 0,
    features: [
      'Access to 50 agents',
      'Basic analytics',
      'Weekly digest',
      'Community support',
    ],
  },
  PRO: {
    name: 'Pro',
    price: 49,
    features: [
      'Unlimited agent access',
      'Advanced analytics & insights',
      'Real-time trend alerts',
      'Custom reports',
      'Priority support',
      'Export data',
    ],
  },
  ENTERPRISE: {
    name: 'Enterprise',
    price: 199,
    features: [
      'Everything in Pro',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'White-label reports',
      'Team collaboration (up to 10 users)',
      'SLA guarantee',
    ],
  },
}
