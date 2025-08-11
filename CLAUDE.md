# Coloraiy - Claude Code Project Context

## Original Project Vision

Coloraiy.com is a web application that allows users to upload photos and get stenciled/coloring page versions that can be downloaded or printed + mailed. The target audience is families, new mothers, grandparents, and people creating gifts for special occasions.

## Original Requirements Summary

### Core Features
- **Beautiful responsive design** for desktop and mobile
- **Photo-to-stencil conversion** using multi-modal LLM
- **Credit-based pricing system** ($0.99 per credit with bulk discounts)
- **User authentication** and account management
- **Image slider demo** on landing page (35% to 60% auto-animation)
- **Upload-first, pay-later** flow (no paywall until upload)
- **Print & mail service** option
- **Shared gallery** for finished colored pages
- **Re-generation capability** (up to 3 times per image)

### Technical Stack
- **Frontend**: Next.js 14+ with TypeScript, Tailwind CSS
- **Hosting**: Vercel (with AWS as backup)
- **Database/Auth**: Supabase
- **Payments**: Stripe
- **AI Processing**: Anthropic Claude API
- **Testing**: Jest, Playwright, React Testing Library

### Target Audiences & Use Cases
- **New mothers**: Baby shower activities, keepsakes
- **Grandparents**: Multi-generational bonding activities
- **Families**: Holiday gifts, family gatherings, birthday parties
- **Special occasions**: Valentine's Day, graduations, reunions

### Privacy & Content Policy
- **User owns content rights**
- **No permanent storage** of source images (deleted after processing)
- **Content moderation** via Claude API safety guidelines
- **Privacy policy and terms** included

## Architecture Decisions

### Tech Stack Rationale
- **Next.js 15**: Modern React with App Router, excellent Vercel integration
- **TypeScript**: Type safety and better developer experience
- **Tailwind CSS**: Rapid UI development with family-friendly color scheme
- **Supabase**: Simplified auth, database, and file storage
- **Stripe**: Industry standard for payments with credit system support
- **Claude API**: High-quality image analysis with built-in content moderation

### Key Design Patterns
- **Upload-first flow**: Users can upload and see processing before being prompted to purchase credits
- **Credit system**: Pay-per-use model with bulk discounts (1, 5, 10, 50 credits)
- **Regeneration allowance**: Up to 3 attempts per image to ensure quality
- **Progressive enhancement**: Works without JavaScript for basic functionality
- **Mobile-first responsive design**: Optimized for family device usage patterns

## Current Implementation Status

### ✅ Completed Components

#### 1. Project Foundation
- **Next.js 15 setup** with TypeScript, ESLint, Prettier
- **Tailwind CSS configuration** with custom family-friendly color palette
- **Testing infrastructure** (Jest, Playwright, React Testing Library)
- **Development tooling** (hot reload, type checking, linting)

#### 2. Authentication & Database
- **Supabase integration** with modern auth helpers
- **Database schema planning** for users, images, transactions, gallery
- **Protected routes middleware** for user-only areas
- **Auth callback handling** for OAuth flows

#### 3. Landing Page (Complete)
- **Hero section** with animated CTAs and feature highlights
- **Interactive image slider** with auto-play (35%→60%→35% loop) and manual control
- **Features section** highlighting speed, privacy, family focus
- **Occasions marketing** (baby showers, birthdays, holidays, family gatherings)
- **Pricing display** with credit packages and discount visualization
- **Customer testimonials** with family-focused stories
- **Responsive navigation** with mobile menu and auth state

#### 4. UI Components
- **ImageSlider component** with touch/mouse support and smooth animations
- **Navigation component** with user context and credit display
- **Footer component** with occasion highlights and vendor links
- **Responsive layout system** optimized for families

#### 5. Utility Functions
- **Price formatting and calculation** utilities
- **Image validation** (file type, size limits)
- **Credit pricing logic** with discount calculations
- **Image ID generation** and URL construction

#### 6. Testing Suite
- **Unit tests** for utilities and components
- **Integration tests** for navigation and user flows  
- **E2E test structure** with Playwright
- **Mocking strategy** for external services

### 🔄 In Progress

#### Image Upload System
- File drop zone implementation
- Image validation and preprocessing
- Supabase storage integration
- Upload progress tracking

### 📋 Remaining Implementation

#### High Priority
1. **Complete Image Upload Functionality**
   - Multi-file drop zone with drag & drop
   - Image preview and validation
   - Upload progress indicators
   - Supabase storage integration

2. **Credit Purchase System**
   - Stripe payment integration
   - Credit packages (1, 5, 10, 50 credits)
   - Purchase flow and confirmation
   - Credit balance management

3. **AI Image Processing Pipeline**
   - Claude API integration for image-to-stencil conversion
   - Content moderation and safety checks
   - Quality assurance and regeneration logic
   - Processing status tracking

4. **User Dashboard Pages**
   - `/new` - Upload and process images
   - `/my-coloraiys` - User's processed images
   - `/my-prints` - Print order management
   - `/my-account` - User settings and credit management

#### Medium Priority
5. **Gallery System**
   - Public gallery of shared colored pages
   - Like/heart functionality
   - Search and filtering
   - User-generated content moderation

6. **Print & Mail Service**
   - Print size options (A4, A3, 8x10, 11x14, 16x20)
   - Shipping address collection
   - Print vendor integration
   - Order tracking

#### Lower Priority
7. **Legal & Compliance**
   - Privacy policy generation
   - Terms of service creation
   - GDPR compliance measures
   - Content usage rights documentation

## Cost Analysis & Scaling

### Infrastructure Costs (Monthly Estimates)

| Metric | 100 Users | 1K Users | 10K Users | 1M Users |
|--------|-----------|----------|-----------|----------|
| **Vercel** | $0-20 | $20-40 | $150-300 | $2,000+ |
| **Supabase** | $0-25 | $25-75 | $200-500 | $5,000+ |
| **Claude API** | $15-50 | $150-500 | $1.5K-5K | $150K+ |
| **Stripe** | $3-10 | $30-100 | $300-1K | $30K+ |
| **Total** | $18-105 | $225-715 | $2.2K-6.8K | $187K+ |

### Assumptions
- Average 2-3 images processed per user per month
- Average image size: 5MB
- Claude API cost: $0.10-0.30 per image processing call
- 3% Stripe transaction fee
- Regenerations included in base cost

### Scaling Considerations
- **100-1K users**: Hobby/Pro Vercel, Supabase free tier sufficient
- **1K-10K users**: Business plans needed, consider AWS migration
- **10K+ users**: Enterprise solutions, dedicated infrastructure
- **1M+ users**: Multi-region deployment, enterprise agreements

## Development Guidelines

### Code Standards
- **TypeScript strict mode** enabled
- **ESLint + Prettier** for consistent formatting  
- **Component testing** required for all UI components
- **E2E testing** for critical user flows
- **Mobile-first responsive design** approach

### File Organization
```
app/                    # Next.js App Router pages
├── (auth)/            # Auth-related pages
├── api/               # API routes
└── globals.css        # Global styles

components/            # Reusable UI components
├── ui/               # Basic UI primitives
├── layout/           # Navigation, footer, etc.
├── forms/            # Form components
└── home/             # Landing page sections

lib/                  # Utility functions
├── supabase/         # Database client configuration
├── stripe/           # Payment processing
└── utils.ts          # General utilities

types/                # TypeScript type definitions
__tests__/            # Test files
├── components/       # Component tests
├── pages/           # Page tests
└── e2e/             # End-to-end tests
```

### Environment Variables Required
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
ANTHROPIC_API_KEY=your_anthropic_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Deployment Status

### Current State
- **Development server** running on localhost:3000
- **All core pages** loading without errors
- **Navigation** fully functional
- **Responsive design** tested on mobile/desktop
- **Test suite** passing (with minor config warnings)

### Ready for Production
- Environment variable configuration
- Supabase project setup
- Stripe account configuration
- Domain setup and SSL
- Analytics integration (optional)

## Next Development Session Priorities

1. **Complete image upload functionality** - File handling, validation, storage
2. **Set up Claude API integration** - Image processing pipeline
3. **Implement credit purchase system** - Stripe integration and purchase flow
4. **Create user dashboard pages** - Core user functionality
5. **Add comprehensive error handling** - User experience polish

## Notes for Future Development

### Performance Considerations
- **Image optimization** with Next.js Image component
- **Lazy loading** for gallery and dashboard images
- **Caching strategy** for processed images
- **CDN usage** for static assets

### Security Measures
- **Input validation** on all file uploads
- **Rate limiting** for API endpoints
- **CSRF protection** for forms
- **Content security policy** headers

### Accessibility
- **Alt text** for all images
- **Keyboard navigation** support
- **Screen reader** compatibility
- **Color contrast** compliance (family-friendly doesn't mean poor contrast)

### SEO Optimization
- **Meta tags** implemented for all pages
- **Open Graph** tags for social sharing
- **Structured data** for rich snippets
- **Sitemap** generation for search engines

---

**Last Updated**: August 11, 2025  
**Claude Code Version**: Latest  
**Project Status**: Foundation Complete, Core Features In Progress