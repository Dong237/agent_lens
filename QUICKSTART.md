# Quick Start Guide

Get AgentLens running locally in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ running locally OR use a free hosted database from:
  - [Supabase](https://supabase.com) (Recommended)
  - [Neon](https://neon.tech)
  - [Railway](https://railway.app)

## Step 1: Clone & Install

```bash
# Clone the repository
git clone <repository-url>
cd agent_lens

# Install dependencies
npm install
```

## Step 2: Set Up Database

### Option A: Use Supabase (Easiest)

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your connection string from Settings → Database → Connection String → URI
4. Copy the connection string (it looks like: `postgresql://postgres:[password]@db.[project].supabase.co:5432/postgres`)

### Option B: Use Local PostgreSQL

```bash
# Make sure PostgreSQL is running
# Create a database
createdb agentlens
```

## Step 3: Configure Environment

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your values
# Minimum required:
DATABASE_URL="your_database_url_from_step_2"
NEXTAUTH_SECRET="run_this_command: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"

# For Stripe (optional, you can skip for now):
STRIPE_SECRET_KEY="sk_test_..." # Get from stripe.com
STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

## Step 4: Initialize Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed
```

This will create:
- An admin user: `admin@agentlens.com` / `admin123`
- 6 sample AI agents
- Sample news items

## Step 5: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## What's Next?

### Try These Features:

1. **Browse Agents**: Go to `/agents` to see the agent directory
2. **Sign Up**: Create a new account at `/auth/signup`
3. **Sign In as Admin**:
   - Email: `admin@agentlens.com`
   - Password: `admin123`
4. **View Dashboard**: After signing in, go to `/dashboard`
5. **Save Agents**: Click the bookmark icon on any agent
6. **Explore**:
   - `/insights` - Market insights
   - `/trends` - Growth trends
   - `/pricing` - Pricing plans

### Customize:

1. **Add Your Own Agents**:
   - Edit `prisma/seed.ts`
   - Run `npm run db:seed` again

2. **Change Styling**:
   - Edit colors in `tailwind.config.ts`
   - Modify components in `src/components/`

3. **Add Features**:
   - Create new pages in `src/app/`
   - Add API routes in `src/app/api/`

## Troubleshooting

### Database Connection Error

If you see "Can't connect to database":
- Check your `DATABASE_URL` is correct
- Make sure PostgreSQL is running
- Try using the full connection string from Supabase

### Port Already in Use

If port 3000 is busy:
```bash
npm run dev -- -p 3001
```

### Prisma Errors

Reset everything:
```bash
npm run db:push -- --force-reset
npm run db:seed
```

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

## Next Steps

- Read the full [README.md](README.md)
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Customize the app for your needs

## Need Help?

- Check the [README](README.md) for detailed docs
- Open an issue on GitHub
- Join our Discord community

---

Happy coding! 🚀
