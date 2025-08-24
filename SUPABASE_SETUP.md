# Supabase Setup Guide for ROYAL FOOTWEAR

This guide will help you set up Supabase both locally and connect to your online project.

## 🚀 Quick Setup

### 1. Create Supabase Project Online

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note down your:
   - Project URL
   - Anon Key
   - Service Role Key

### 2. Set Environment Variables

```bash
# Copy the example file
cp .env.local.example .env.local

# Edit .env.local with your Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Database Schema

Copy the contents of `supabase/schema.sql` and run it in your Supabase SQL editor:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Paste the schema from `supabase/schema.sql`
4. Run the query

### 4. Configure Authentication

In your Supabase dashboard:

1. Go to Authentication > Settings
2. Set Site URL to: `http://localhost:3000`
3. Add redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback` (for production)

### 5. Set Up Google OAuth (Optional)

1. Go to Authentication > Providers
2. Enable Google provider
3. Add your Google OAuth credentials:
   - Client ID
   - Client Secret

## 🔧 Local Development with Supabase CLI

### Start Local Supabase

```bash
# Start local Supabase instance
npm run supabase:start
```

This will start:
- Database on `localhost:54322`
- API on `localhost:54321`
- Studio on `localhost:54323`

### Link to Online Project

```bash
# Link to your online Supabase project
npm run supabase:link --project-ref your-project-ref
```

### Sync Database Changes

```bash
# Pull schema from online project
npm run supabase:pull

# Push local changes to online project
npm run supabase:push
```

### Reset Local Database

```bash
# Reset local database with fresh schema
npm run supabase:reset
```

## 📊 Database Schema Overview

The application uses these main tables:

- **products**: Store shoes and clothing items
- **cart_items**: User shopping cart items
- **orders**: Order information
- **order_items**: Individual items in orders
- **profiles**: Extended user profile information
- **categories**: Product categories

## 🔐 Row Level Security (RLS)

The schema includes RLS policies for:
- Users can only access their own cart items
- Users can only view their own orders
- Products are publicly readable
- Profiles are user-specific

## 🚀 Production Deployment

For production deployment:

1. Update environment variables in your hosting platform
2. Set production URLs in Supabase Auth settings
3. Configure your domain in Supabase
4. Update CORS settings if needed

## 🆘 Troubleshooting

### Common Issues:

1. **Build Errors**: Make sure environment variables are set
2. **Auth Issues**: Check redirect URLs in Supabase settings
3. **Database Errors**: Verify RLS policies are correctly applied
4. **Local Development**: Ensure Supabase CLI is running

### Useful Commands:

```bash
# Check Supabase status
npx supabase status

# View logs
npx supabase logs

# Generate types
npx supabase gen types typescript --local > app/types/supabase.ts
```

## 📝 Next Steps

1. Run the schema in your Supabase project
2. Set up environment variables
3. Configure authentication providers
4. Test the application locally
5. Deploy to production

Your ROYAL FOOTWEAR e-commerce site will be ready to go! 🎉
