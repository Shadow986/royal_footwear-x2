#!/bin/bash

echo "🚀 ROYAL FOOTWEAR - Supabase Setup Script"
echo "=========================================="

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI not found. Please install it first:"
    echo "   npm install -g supabase"
    exit 1
fi

echo "✅ Supabase CLI found"

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from template..."
    cp .env.local.example .env.local
    echo "⚠️  Please edit .env.local with your Supabase credentials"
    echo "   You can find them at: https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "🔗 To link your project to Supabase:"
echo "1. Get your project reference from: https://supabase.com/dashboard"
echo "2. Run: supabase link --project-ref YOUR_PROJECT_REF"
echo ""
echo "📊 To apply the database schema:"
echo "1. Run: supabase db push"
echo ""
echo "🏃 To start local development:"
echo "1. Run: supabase start"
echo "2. Run: npm run dev"
echo ""
echo "📋 Your local Supabase URLs will be:"
echo "   - API URL: http://127.0.0.1:54321"
echo "   - DB URL: postgresql://postgres:postgres@127.0.0.1:54322/postgres"
echo "   - Studio URL: http://127.0.0.1:54323"
echo ""
echo "🎉 Setup complete! Follow the steps above to get started."
