# WeddingVendor - Wedding & Party Vendor Marketplace

A comprehensive mobile-native, web-compatible marketplace platform that connects customers with wedding and party vendors. Built with Next.js 15, TypeScript, and Tailwind CSS.

## 🎯 Project Overview

WeddingVendor is a full-stack marketplace application designed to streamline the wedding and party planning process. The platform serves three distinct user types: customers seeking vendors, vendors offering services, and administrators managing the platform.

### Key Value Propositions
- **For Customers**: Browse, compare, and book trusted vendors with secure payments and communication
- **For Vendors**: Manage services, bookings, and customer relationships through a comprehensive dashboard
- **For Admins**: Oversee platform operations, vendor approvals, and user management

## 🏗️ Architecture & Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui component library
- **Icons**: Lucide React
- **Charts**: Recharts for analytics dashboards

### Design System
- **Typography**: Geist (sans-serif) and Manrope (serif) fonts
- **Color Palette**: Warm, celebratory theme with orange (#f97316) and amber (#a16207) accents
- **Layout**: Mobile-first responsive design with flexbox-based layouts
- **Components**: Consistent design tokens and semantic color system

### Mobile Features
- **PWA**: Progressive Web App with manifest.json and service worker capabilities
- **Touch Interactions**: Swipe cards, pull-to-refresh, touch-friendly navigation
- **Responsive**: Mobile-optimized layouts with bottom navigation and collapsible interfaces

## 👥 User Roles & Functionality

### 1. Customers
**Authentication & Profile**
- Sign up/sign in with email/password and social login options
- Profile management and preferences
- Password reset functionality

**Vendor Discovery**
- Advanced search with keyword, category, and location filters
- Browse by categories (Photography, Catering, Makeup, Music, Venues)
- Filter by availability, price range, verified status, and ratings
- Vendor comparison and favorites system

**Booking & Payments**
- Service selection with extras and customization options
- Multi-step booking flow with date/time selection
- Secure payment processing (Card, PayPal, Klarna, Clearpay)
- Booking management with status tracking and modifications

**Communication**
- Real-time messaging with vendors
- File sharing for contracts and requirements
- Booking-related communication threads

### 2. Vendors
**Business Management**
- Comprehensive vendor dashboard with analytics
- Service listing with photos, videos, pricing, and FAQs
- Availability calendar management
- Portfolio and business profile management

**Booking Operations**
- Booking request management (accept/reject/modify)
- Customer communication and messaging
- Payment processing and refund handling
- Discount code creation and management

**Analytics & Insights**
- Revenue tracking and booking analytics
- Performance metrics and customer feedback
- Business growth insights and trends

### 3. Administrators
**Platform Management**
- Vendor approval and onboarding workflow
- Customer and vendor account management
- Platform analytics and reporting
- System configuration and settings

**User Management**
- Account activation/deactivation
- Profile management for all user types
- Support ticket handling and resolution

## 📁 File Structure

\`\`\`
├── app/                          # Next.js App Router pages
│   ├── layout.tsx               # Root layout with fonts and metadata
│   ├── page.tsx                 # Homepage with hero, search, featured vendors
│   ├── globals.css              # Global styles and design tokens
│   │
│   ├── sign-in/                 # Authentication pages
│   ├── sign-up/
│   │
│   ├── browse/                  # Vendor discovery
│   │   └── page.tsx            # Search and filter interface
│   │
│   ├── vendors/[id]/           # Individual vendor pages
│   │   └── page.tsx            # Vendor details, portfolio, booking
│   │
│   ├── book/[vendorId]/        # Booking flow
│   │   └── page.tsx            # Service selection and customization
│   │
│   ├── checkout/               # Payment processing
│   ├── booking-confirmation/   # Post-booking confirmation
│   ├── my-bookings/           # Customer booking management
│   │
│   ├── messages/              # Customer messaging interface
│   │
│   ├── vendor/                # Vendor dashboard
│   │   ├── dashboard/         # Analytics and overview
│   │   ├── bookings/          # Booking management
│   │   ├── services/          # Service management
│   │   ├── messages/          # Customer communication
│   │   ├── profile/           # Business profile settings
│   │   └── analytics/         # Performance insights
│   │
│   └── admin/                 # Admin panel
│       ├── dashboard/         # Platform overview
│       ├── vendors/           # Vendor management
│       └── customers/         # Customer management
│
├── components/                # Reusable UI components
│   ├── ui/                   # shadcn/ui base components
│   ├── auth/                 # Authentication forms
│   ├── vendors/              # Vendor-related components
│   ├── messaging/            # Chat and communication
│   ├── mobile/               # Mobile-specific components
│   └── admin/                # Admin interface components
│
├── hooks/                    # Custom React hooks
├── lib/                      # Utility functions and configurations
└── public/                   # Static assets and PWA files
\`\`\`

## 🚀 Key Features

### Search & Discovery
- **Advanced Filtering**: Location, price range, availability, categories, verified status
- **Smart Search**: Keyword-based search with autocomplete suggestions
- **Category Browsing**: Organized by service types with visual category cards
- **Vendor Comparison**: Side-by-side comparison of services and pricing

### Booking System
- **Multi-step Flow**: Service selection → Customization → Payment → Confirmation
- **Availability Integration**: Real-time availability checking and calendar integration
- **Payment Processing**: Multiple payment methods with secure processing
- **Booking Management**: Status tracking, modifications, and cancellations

### Communication Platform
- **Real-time Messaging**: Instant communication between customers and vendors
- **File Sharing**: Contract uploads, photo sharing, and document exchange
- **Booking Integration**: Messages linked to specific bookings and inquiries
- **Notification System**: Email and in-app notifications for important updates

### Mobile Experience
- **PWA Capabilities**: Installable app with offline functionality
- **Touch Interactions**: Swipe gestures, pull-to-refresh, touch-friendly controls
- **Responsive Design**: Optimized layouts for all screen sizes
- **Bottom Navigation**: Mobile-first navigation patterns

### Analytics & Reporting
- **Vendor Analytics**: Revenue tracking, booking trends, customer insights
- **Admin Dashboard**: Platform metrics, user growth, transaction monitoring
- **Performance Insights**: Conversion rates, popular services, market trends

## 🎨 Design System

### Color Palette
- **Primary**: Orange (#f97316) - Call-to-action buttons and highlights
- **Secondary**: Amber (#a16207) - Secondary actions and accents
- **Background**: Warm whites and creams for celebratory feel
- **Text**: Balanced grays for optimal readability
- **Success/Error**: Standard green/red for status indicators

### Typography
- **Headings**: Manrope (serif) for elegant, wedding-appropriate headers
- **Body Text**: Geist (sans-serif) for clean, readable content
- **Hierarchy**: Clear size and weight distinctions for content organization

### Layout Principles
- **Mobile-First**: Responsive design starting from mobile breakpoints
- **Flexbox Priority**: Consistent use of flexbox for layout management
- **Generous Spacing**: Ample whitespace for premium feel
- **Touch-Friendly**: Minimum 44px touch targets for mobile interactions

## 🔧 Setup & Development

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser with ES6+ support

### Installation
\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
\`\`\`

### Environment Variables
The application uses Vercel's environment variable system for configuration:
- Authentication providers (Google, Facebook, etc.)
- Payment processing (Stripe, PayPal)
- Database connections
- Email service configuration

## 📱 Mobile & PWA Features

### Progressive Web App
- **Manifest**: Complete PWA manifest with icons and theme colors
- **Service Worker**: Offline functionality and caching strategies
- **Install Prompt**: Native app-like installation experience

### Mobile Optimizations
- **Touch Gestures**: Swipe cards for vendor browsing
- **Pull-to-Refresh**: Native-like refresh interactions
- **Bottom Navigation**: Thumb-friendly navigation for mobile users
- **Responsive Images**: Optimized image loading for mobile networks

## 🔐 Security & Performance

### Security Features
- **Authentication**: Secure sign-in with multiple providers
- **Payment Security**: PCI-compliant payment processing
- **Data Protection**: Secure handling of personal and financial data
- **Input Validation**: Comprehensive form validation and sanitization

### Performance Optimizations
- **Next.js 15**: Latest performance improvements and optimizations
- **Image Optimization**: Automatic image compression and lazy loading
- **Code Splitting**: Automatic route-based code splitting
- **Caching**: Intelligent caching strategies for static and dynamic content

## 🎯 Business Logic

### Booking Workflow
1. **Discovery**: Customer searches and filters vendors
2. **Evaluation**: Reviews portfolios, pricing, and availability
3. **Inquiry**: Initial contact through messaging system
4. **Booking**: Service selection and customization
5. **Payment**: Secure payment processing with multiple options
6. **Management**: Ongoing communication and booking modifications
7. **Completion**: Service delivery and review process

### Vendor Onboarding
1. **Application**: Vendor submits business information and portfolio
2. **Review**: Admin team reviews and verifies vendor credentials
3. **Approval**: Approved vendors gain access to dashboard
4. **Setup**: Profile completion and service listing
5. **Go Live**: Vendor becomes discoverable to customers

This documentation provides a comprehensive overview of the WeddingVendor marketplace platform, enabling developers and stakeholders to understand the system architecture, user flows, and technical implementation without needing to explore the entire codebase.
