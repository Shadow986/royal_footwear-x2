# ROYAL FOOTWEAR - E-commerce Website

A modern, responsive e-commerce website built with Next.js, Tailwind CSS, and Supabase for premium footwear and clothing.

## 🌟 Features

- **Modern Design**: Beautiful gradient-based design with blue, silver, and grey color scheme
- **Dark/Light Mode**: Toggle between dark and light themes
- **Responsive**: Fully responsive design that works on all devices
- **Product Catalog**: Browse shoes and clothing with advanced filtering
- **Shopping Cart**: Add items to cart with size and color selection
- **User Authentication**: Sign up/login with email or Google OAuth
- **Real-time Updates**: Real-time cart updates and notifications
- **Database Integration**: Supabase backend with PostgreSQL
- **Performance**: Optimized with Next.js 14 and modern web practices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom gradients and animations
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with OAuth support
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **State Management**: React Context API

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd royal_footwear-x2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Supabase database**
   
   Run the SQL schema in your Supabase SQL editor:
   ```bash
   # Copy the contents of supabase/schema.sql and run it in Supabase SQL editor
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
royal_footwear-x2/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── ProductCard.tsx
│   │   └── ...
│   ├── lib/                 # Utility functions and configurations
│   │   ├── supabase.ts
│   │   ├── theme-context.tsx
│   │   └── cart-context.tsx
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── products/            # Products page
│   ├── cart/                # Shopping cart page
│   ├── auth/                # Authentication pages
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── supabase/
│   └── schema.sql           # Database schema
├── public/                  # Static assets
├── tailwind.config.js       # Tailwind configuration
├── next.config.js           # Next.js configuration
└── package.json
```

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#3b82f6 to #1d4ed8)
- **Secondary**: Silver/Grey (#64748b to #334155)
- **Accent**: Custom gradients combining blue and silver

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights with gradient text effects
- **Body**: Regular weight with good contrast

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean inputs with focus states
- **Navigation**: Sticky header with smooth transitions

## 🗄️ Database Schema

The application uses the following main tables:

- **products**: Store product information (shoes, clothing)
- **cart_items**: User shopping cart items
- **orders**: Order information
- **order_items**: Individual items in orders
- **profiles**: Extended user profile information
- **categories**: Product categories (for future expansion)

## 🔐 Authentication

- Email/password authentication
- Google OAuth integration
- Protected routes for user-specific content
- Row Level Security (RLS) policies in Supabase

## 🛒 E-commerce Features

### Product Management
- Product catalog with categories (shoes, clothing)
- Product filtering by category, price, size, color
- Product search functionality
- Featured products section

### Shopping Cart
- Add/remove items from cart
- Quantity management
- Size and color selection
- Persistent cart (localStorage + database)
- Real-time cart updates

### User Experience
- Responsive design for all devices
- Dark/light mode toggle
- Smooth animations and transitions
- Toast notifications for user feedback
- Loading states and error handling

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy automatically on push to main branch**

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔧 Configuration

### Supabase Setup

1. Create a new Supabase project
2. Run the SQL schema from `supabase/schema.sql`
3. Configure authentication providers (Google OAuth)
4. Set up Row Level Security policies
5. Add your Supabase credentials to `.env.local`

### Customization

- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Fonts**: Update `app/layout.tsx` to change fonts
- **Logo**: Replace logo components in `Header.tsx` and `Footer.tsx`
- **Content**: Update product data and copy throughout the app

## 📱 Mobile Responsiveness

The application is fully responsive with:
- Mobile-first design approach
- Touch-friendly interface elements
- Optimized images and performance
- Responsive navigation menu
- Mobile-optimized forms and checkout

## 🔍 SEO Optimization

- Next.js App Router for better SEO
- Meta tags and Open Graph support
- Semantic HTML structure
- Fast loading times
- Image optimization

## 🧪 Testing

To run tests (when implemented):
```bash
npm run test
```

## 📈 Performance

- Next.js 14 with App Router
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Optimized bundle size
- Fast loading times

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend infrastructure
- Tailwind CSS for the utility-first CSS framework
- Unsplash for the beautiful product images
- Lucide for the icon library

---

**ROYAL FOOTWEAR** - Where luxury meets comfort. Step into excellence.
