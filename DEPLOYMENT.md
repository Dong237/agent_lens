# Deployment Guide for AgentLens

This guide covers deploying AgentLens to various platforms.

## Prerequisites

- GitHub account with your code pushed
- Database (PostgreSQL) - use a managed service like:
  - [Supabase](https://supabase.com) (Recommended - includes PostgreSQL + Auth)
  - [Neon](https://neon.tech)
  - [Railway](https://railway.app)
  - [AWS RDS](https://aws.amazon.com/rds/)
- Stripe account for payments

## 1. Vercel Deployment (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure project:
     - Framework Preset: Next.js
     - Build Command: `npm run build`
     - Output Directory: `.next`

3. **Add Environment Variables**

   In Vercel Dashboard → Settings → Environment Variables:

   ```
   DATABASE_URL=your_database_url
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=your_secret_key
   STRIPE_SECRET_KEY=sk_live_...
   STRIPE_PUBLISHABLE_KEY=pk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your app

5. **Set up Database**
   ```bash
   # From your local machine
   npx prisma db push
   npx prisma db seed
   ```

### Custom Domain
1. Go to Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## 2. Railway Deployment

Railway provides both hosting and database in one platform.

### Steps:

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Initialize Project**
   ```bash
   railway init
   ```

3. **Add PostgreSQL**
   ```bash
   railway add postgresql
   ```

4. **Set Environment Variables**
   ```bash
   railway variables set NEXTAUTH_SECRET=your_secret
   railway variables set STRIPE_SECRET_KEY=sk_...
   # ... add all other variables
   ```

5. **Deploy**
   ```bash
   railway up
   ```

## 3. Docker Deployment

### Build and Run Locally

```bash
# Build image
docker build -t agentlens .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=your_database_url \
  -e NEXTAUTH_SECRET=your_secret \
  -e STRIPE_SECRET_KEY=sk_... \
  agentlens
```

### Deploy to Cloud

#### AWS ECS

1. Push image to ECR:
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com
   docker tag agentlens:latest <account>.dkr.ecr.us-east-1.amazonaws.com/agentlens:latest
   docker push <account>.dkr.ecr.us-east-1.amazonaws.com/agentlens:latest
   ```

2. Create ECS service using AWS Console or CLI

#### Google Cloud Run

```bash
# Build and push
gcloud builds submit --tag gcr.io/PROJECT_ID/agentlens

# Deploy
gcloud run deploy agentlens \
  --image gcr.io/PROJECT_ID/agentlens \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## 4. Database Setup

### Supabase (Recommended)

1. Create project at [supabase.com](https://supabase.com)
2. Get connection string from Settings → Database
3. Use connection string as `DATABASE_URL`
4. Run migrations:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

### Neon

1. Create database at [neon.tech](https://neon.tech)
2. Get connection string
3. Update `DATABASE_URL`
4. Run migrations

## 5. Stripe Setup

1. **Create Stripe Account**
   - Go to [stripe.com](https://stripe.com)
   - Create account or sign in

2. **Get API Keys**
   - Dashboard → Developers → API keys
   - Copy Secret key and Publishable key

3. **Create Products**
   - Dashboard → Products → Add Product
   - Create "Pro" and "Enterprise" plans
   - Copy Price IDs
   - Update `src/lib/stripe.ts` with actual Price IDs

4. **Set up Webhooks**
   - Dashboard → Developers → Webhooks
   - Add endpoint: `https://your-domain.com/api/webhooks/stripe`
   - Select events:
     - `checkout.session.completed`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
   - Copy webhook secret
   - Add to environment as `STRIPE_WEBHOOK_SECRET`

## 6. Environment Variables Checklist

Required for all deployments:

```bash
DATABASE_URL=                  # PostgreSQL connection string
NEXTAUTH_URL=                  # Your app URL
NEXTAUTH_SECRET=               # Random secret (openssl rand -base64 32)
STRIPE_SECRET_KEY=             # Stripe secret key
STRIPE_PUBLISHABLE_KEY=        # Stripe publishable key
STRIPE_WEBHOOK_SECRET=         # Stripe webhook secret
```

Optional:

```bash
SMTP_HOST=                     # Email server
SMTP_PORT=                     # Email port
SMTP_USER=                     # Email user
SMTP_PASSWORD=                 # Email password
```

## 7. Post-Deployment

### 1. Database Migration
```bash
npx prisma db push
```

### 2. Seed Data
```bash
npm run seed
```

### 3. Test Features
- [ ] Sign up new user
- [ ] Sign in
- [ ] Browse agents
- [ ] Save agent
- [ ] View dashboard
- [ ] Test subscription flow
- [ ] Verify webhooks

### 4. Monitor
- Set up error tracking (Sentry)
- Monitor database performance
- Check API response times
- Review logs regularly

## 8. SSL/HTTPS

- **Vercel**: Automatic SSL
- **Railway**: Automatic SSL
- **Custom Server**: Use Let's Encrypt with Nginx

## 9. Performance Optimization

1. **Enable Caching**
   - Add Redis for session storage
   - Cache API responses

2. **CDN Setup**
   - Use Vercel's built-in CDN
   - Or Cloudflare for custom deployments

3. **Database**
   - Add indexes for frequently queried fields
   - Enable connection pooling
   - Use read replicas for scale

## 10. Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database connection encrypted
- [ ] Rate limiting implemented
- [ ] CSRF protection enabled (NextAuth)
- [ ] Input validation (Zod)
- [ ] SQL injection prevention (Prisma)

## 11. Monitoring & Logging

### Recommended Tools
- **Error Tracking**: Sentry
- **Analytics**: Vercel Analytics / Google Analytics
- **Uptime**: UptimeRobot
- **Performance**: Vercel Speed Insights

### Setup Sentry

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

## 12. Backup Strategy

1. **Database Backups**
   - Enable automated backups in your database provider
   - Store backups in S3 or equivalent

2. **Code**
   - Git repository serves as backup
   - Tag releases

## Support

For deployment issues:
- Check [Next.js deployment docs](https://nextjs.org/docs/deployment)
- Review platform-specific docs
- Open issue on GitHub

---

Happy deploying! 🚀
