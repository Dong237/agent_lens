# AgentLens - AI Agent Intelligence Platform

![AgentLens](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**AgentLens** is a comprehensive subscription platform that tracks, analyzes, and personalizes everything about AI agents. Built for founders, investors, and researchers who need to stay ahead in the AI agent ecosystem.

## 🚀 Features

### Core Features
- **Comprehensive Agent Database**: Track 500+ AI agents with detailed profiles
- **Advanced Search & Filters**: Find agents by category, technology stack, features, and more
- **Real-time Analytics**: Performance metrics, growth trends, and market insights
- **Personalized Dashboards**: Customized views for Founders/PMs, Investors, and Engineers/Researchers
- **Subscription Management**: Flexible pricing tiers with Stripe integration
- **Save & Organize**: Bookmark agents and add personal notes
- **Trending Insights**: Real-time trends and market intelligence

### User Roles
1. **Founders & PMs**: Track competitors, identify market gaps, monitor trends
2. **Investors**: Evaluate traction, analyze moats, access funding data
3. **Engineers & Researchers**: Explore architectures, compare capabilities, access technical docs

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn
- Stripe account (for payment processing)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd agent_lens
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your credentials:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/agentlens"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here" # Generate: openssl rand -base64 32

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-password"
```

### 4. Set up the database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Open Prisma Studio to view database
npm run db:studio
```

### 5. Seed the database (optional)

```bash
npm run seed
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
agent_lens/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
├── src/
│   ├── app/                   # Next.js app router
│   │   ├── (auth)/           # Authentication pages
│   │   ├── (dashboard)/      # Protected dashboard pages
│   │   ├── api/              # API routes
│   │   ├── agents/           # Agent directory & details
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   ├── layout/           # Layout components (Navbar, Footer)
│   │   └── ui/               # Reusable UI components
│   ├── lib/
│   │   ├── auth.ts           # NextAuth configuration
│   │   ├── prisma.ts         # Prisma client
│   │   ├── stripe.ts         # Stripe configuration
│   │   └── utils.ts          # Utility functions
│   ├── styles/
│   │   └── globals.css       # Global styles
│   └── types/                # TypeScript type definitions
├── .env.example              # Environment variables template
├── next.config.mjs           # Next.js configuration
├── package.json              # Dependencies
├── tailwind.config.ts        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## 🗄️ Database Schema

### Main Models

- **User**: User accounts with authentication
- **Subscription**: User subscription management
- **Agent**: AI agent profiles and metadata
- **AgentMetrics**: Performance metrics for agents
- **SavedAgent**: User's saved agents
- **UserPreferences**: User notification preferences
- **MarketTrend**: Market trends and insights
- **NewsItem**: Latest news and updates

## 🔑 API Routes

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/signin` - Sign in user (via NextAuth)

### Agents
- `GET /api/agents` - List agents with filters
- `GET /api/agents/[slug]` - Get agent details
- `POST /api/agents` - Create new agent (admin only)

### User
- `GET /api/user/saved-agents` - Get user's saved agents
- `POST /api/user/saved-agents` - Save an agent
- `DELETE /api/user/saved-agents` - Remove saved agent

### Subscription
- `POST /api/subscription/create-checkout` - Create Stripe checkout session

## 💳 Subscription Tiers

### Free
- Access to 50 agents
- Basic analytics
- Weekly digest
- Community support

### Pro ($49/month)
- Unlimited agent access
- Advanced analytics & insights
- Real-time trend alerts
- Custom reports
- Priority support
- Export data
- API access (5K requests/month)

### Enterprise ($199/month)
- Everything in Pro
- Unlimited API access
- Custom integrations
- Dedicated account manager
- White-label reports
- Team collaboration (up to 10 users)
- SLA guarantee

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker

```bash
# Build image
docker build -t agentlens .

# Run container
docker run -p 3000:3000 --env-file .env agentlens
```

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Railway
- Render
- AWS (EC2, ECS, Amplify)
- Google Cloud Run
- Azure

## 🔒 Security

- Passwords hashed with bcrypt
- HTTPS enforced in production
- CSRF protection via NextAuth
- SQL injection prevention via Prisma
- Input validation with Zod
- Rate limiting on API routes (recommended to add)

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 📈 Performance

- Server-side rendering for SEO
- Image optimization with Next.js Image
- Code splitting and lazy loading
- Database query optimization with Prisma
- Caching strategies for API routes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting platform
- Prisma for the excellent ORM
- Tailwind CSS for styling utilities

## 📞 Support

- Documentation: [docs.agentlens.com](https://docs.agentlens.com)
- Email: support@agentlens.com
- Twitter: [@agentlens](https://twitter.com/agentlens)

## 🗺️ Roadmap

- [ ] Advanced filtering and search
- [ ] Agent comparison tool
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Public API with documentation
- [ ] Webhook support
- [ ] Team collaboration features
- [ ] Custom dashboards
- [ ] Export to PDF reports
- [ ] Integration marketplace

---

Built with ❤️ for the AI agent community
