import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@agentlens.com' },
    update: {},
    create: {
      email: 'admin@agentlens.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      userType: 'FOUNDER_PM',
      subscription: {
        create: {
          tier: 'ENTERPRISE',
          status: 'active',
        },
      },
      preferences: {
        create: {
          emailNotifications: true,
          weeklyDigest: true,
          trendingAlerts: true,
        },
      },
    },
  })

  console.log('Created admin user:', admin.email)

  // Sample agents data
  const agentsData = [
    {
      name: 'CustomerBot Pro',
      slug: 'customerbot-pro',
      description: 'AI-powered customer service agent with natural language understanding',
      longDescription: 'CustomerBot Pro is an advanced AI agent designed to handle customer inquiries, support tickets, and live chat interactions with human-like understanding.',
      website: 'https://customerbot.example.com',
      category: 'CUSTOMER_SERVICE',
      status: 'ACTIVE',
      company: 'CustomerBot Inc.',
      teamSize: '50-100',
      funding: '$15M Series A',
      features: ['24/7 Support', 'Multi-language', 'CRM Integration', 'Analytics Dashboard'],
      useCases: ['Customer Support', 'Live Chat', 'Ticket Management'],
      technologyStack: ['GPT-4', 'Python', 'TensorFlow', 'React'],
      apiAvailable: true,
      openSource: false,
      trending: true,
      featured: true,
    },
    {
      name: 'CodeAssist AI',
      slug: 'codeassist-ai',
      description: 'Intelligent code generation and refactoring assistant for developers',
      longDescription: 'CodeAssist AI helps developers write better code faster with AI-powered suggestions, automatic refactoring, and bug detection.',
      website: 'https://codeassist.example.com',
      category: 'CODE_GENERATION',
      status: 'ACTIVE',
      company: 'DevTools AI',
      teamSize: '10-50',
      funding: '$5M Seed',
      features: ['Code Completion', 'Bug Detection', 'Refactoring', 'Documentation'],
      useCases: ['Software Development', 'Code Review', 'Learning'],
      technologyStack: ['Codex', 'TypeScript', 'VS Code Extension'],
      apiAvailable: true,
      openSource: true,
      trending: true,
    },
    {
      name: 'DataInsight Pro',
      slug: 'datainsight-pro',
      description: 'Advanced data analysis agent for business intelligence',
      longDescription: 'DataInsight Pro transforms raw data into actionable insights using AI-powered analysis and visualization.',
      website: 'https://datainsight.example.com',
      category: 'DATA_ANALYSIS',
      status: 'ACTIVE',
      company: 'DataCorp',
      teamSize: '100-200',
      funding: '$30M Series B',
      features: ['Automated Analysis', 'Predictive Analytics', 'Data Visualization', 'Natural Language Queries'],
      useCases: ['Business Intelligence', 'Market Research', 'Financial Analysis'],
      technologyStack: ['Python', 'Pandas', 'Tableau', 'SQL'],
      apiAvailable: true,
      openSource: false,
      trending: false,
      featured: true,
    },
    {
      name: 'ContentCreator AI',
      slug: 'contentcreator-ai',
      description: 'AI agent for generating high-quality marketing content',
      longDescription: 'ContentCreator AI helps marketers create engaging content across multiple platforms with AI-powered writing and optimization.',
      website: 'https://contentcreator.example.com',
      category: 'CONTENT_CREATION',
      status: 'ACTIVE',
      company: 'Creative AI Labs',
      teamSize: '10-50',
      funding: '$8M Series A',
      features: ['Blog Posts', 'Social Media', 'Email Campaigns', 'SEO Optimization'],
      useCases: ['Content Marketing', 'Social Media Management', 'SEO'],
      technologyStack: ['GPT-4', 'React', 'Node.js'],
      apiAvailable: true,
      openSource: false,
      trending: true,
    },
    {
      name: 'AutoFlow',
      slug: 'autoflow',
      description: 'Workflow automation agent for business processes',
      longDescription: 'AutoFlow automates repetitive business processes with intelligent decision-making and integration capabilities.',
      website: 'https://autoflow.example.com',
      category: 'AUTOMATION',
      status: 'ACTIVE',
      company: 'AutoFlow Systems',
      teamSize: '50-100',
      funding: '$20M Series A',
      features: ['Process Automation', 'Integration', 'Scheduling', 'Monitoring'],
      useCases: ['Business Process Automation', 'Data Entry', 'Report Generation'],
      technologyStack: ['Python', 'Zapier', 'REST API'],
      apiAvailable: true,
      openSource: false,
      trending: false,
    },
    {
      name: 'ResearchPro AI',
      slug: 'researchpro-ai',
      description: 'Academic and market research assistant powered by AI',
      longDescription: 'ResearchPro AI accelerates research processes by analyzing papers, extracting insights, and generating summaries.',
      website: 'https://researchpro.example.com',
      category: 'RESEARCH',
      status: 'BETA',
      company: 'Academic AI',
      teamSize: '10-50',
      funding: '$3M Seed',
      features: ['Paper Analysis', 'Literature Review', 'Citation Management', 'Summary Generation'],
      useCases: ['Academic Research', 'Market Research', 'Competitive Analysis'],
      technologyStack: ['GPT-4', 'Python', 'NLP'],
      apiAvailable: false,
      openSource: true,
      trending: true,
    },
  ]

  // Create agents with metrics
  for (const agentData of agentsData) {
    const agent = await prisma.agent.create({
      data: {
        ...agentData,
        metrics: {
          create: {
            monthlyActiveUsers: Math.floor(Math.random() * 100000) + 10000,
            totalUsers: Math.floor(Math.random() * 500000) + 50000,
            growthRate: Math.random() * 100,
            performanceScore: Math.random() * 3 + 7, // 7-10
            accuracyRate: Math.random() * 0.2 + 0.8, // 0.8-1.0
            responseTime: Math.random() * 500 + 100, // 100-600ms
            uptime: Math.random() * 0.05 + 0.95, // 0.95-1.0
            userRating: Math.random() * 1.5 + 3.5, // 3.5-5.0
            reviewCount: Math.floor(Math.random() * 1000) + 100,
          },
        },
      },
    })

    console.log(`Created agent: ${agent.name}`)
  }

  // Create sample news items
  const newsItems = [
    {
      title: 'AI Agents Market Reaches $4.2B Valuation',
      content: 'The AI agent market has grown significantly, reaching a $4.2B valuation with 156% year-over-year growth.',
      excerpt: 'Market analysis shows unprecedented growth in AI agent adoption.',
      source: 'TechCrunch',
      category: 'Market',
      tags: ['market', 'growth', 'valuation'],
      publishedAt: new Date('2024-01-15'),
    },
    {
      title: 'CustomerBot Pro Raises $15M Series A',
      content: 'CustomerBot Pro announces $15M Series A funding led by Acme Ventures to expand their AI customer service platform.',
      excerpt: 'Major funding round for leading customer service AI.',
      source: 'VentureBeat',
      category: 'Funding',
      tags: ['funding', 'series-a', 'customer-service'],
      publishedAt: new Date('2024-01-10'),
    },
  ]

  for (const newsData of newsItems) {
    const news = await prisma.newsItem.create({
      data: newsData,
    })
    console.log(`Created news item: ${news.title}`)
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
