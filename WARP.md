# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common Development Commands

### Development Server
```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

### Package Management
```powershell
# Install dependencies (uses pnpm by default based on pnpm-lock.yaml)
pnpm install

# Add new dependencies
pnpm add <package-name>

# Add dev dependencies
pnpm add -D <package-name>
```

## High-Level Architecture

### Application Structure
This is a **Next.js 14 App Router** construction inventory management system called **BuildBuddy**. Key architectural elements:

**Frontend Framework**: Next.js 14 with TypeScript, using App Router (not Pages Router)
**Database**: Supabase (PostgreSQL with real-time features)
**Authentication**: Supabase Auth with middleware-based session management
**UI Framework**: Tailwind CSS with shadcn/ui components (New York style)
**State Management**: Server-side rendering with Supabase clients, no global state management
**Charts**: Recharts library for data visualization

### Directory Structure
```
app/
├── (dashboard)/           # Route group for authenticated dashboard pages
│   ├── layout.tsx        # Dashboard layout with sidebar and header
│   ├── dashboard/        # Main dashboard with analytics
│   ├── inventory/        # Inventory management pages
│   ├── projects/         # Project management pages
│   ├── vendors/          # Vendor management pages
│   ├── team/            # Team management pages
│   └── analytics/       # Analytics and reporting pages
├── globals.css          # Global styles with CSS custom properties
└── layout.tsx          # Root layout with fonts and analytics

components/
├── ui/                  # shadcn/ui base components
├── layout/             # Layout components (Sidebar, Header)
└── charts/             # Chart components using Recharts

lib/
├── supabase/           # Supabase client configurations
│   ├── client.ts       # Browser client
│   ├── server.ts       # Server-side client
│   └── middleware.ts   # Session management
├── types/              # TypeScript definitions
│   └── database.ts     # Database schema types
└── utils/              # Business logic utilities
    ├── analytics.ts    # Analytics calculations
    ├── inventory.ts    # Inventory management utilities
    └── projects.ts     # Project management utilities
```

### Database Schema
The app uses a multi-tenant architecture with the following key entities:
- `companies` - Multi-tenant organization structure
- `profiles` - User profiles linked to companies
- `projects` - Construction projects with budgets and timelines
- `inventory_items` - Materials and supplies with stock tracking
- Additional tables for transactions, work orders, and analytics

### Authentication Flow
1. **Middleware-first approach**: `middleware.ts` handles session management
2. **Route protection**: Dashboard routes auto-redirect to `/auth/login` if unauthenticated
3. **Client/Server separation**: Different Supabase clients for browser vs server rendering
4. **Session persistence**: Automatic session refresh via middleware

### UI Design System
**Base**: shadcn/ui with "New York" style configuration
**Theme**: Custom BuildBuddy color palette in Tailwind config
**Typography**: Geist Sans and Geist Mono fonts
**Icons**: Lucide React icon library
**Responsive**: Mobile-first design with collapsible sidebar

### Key Business Logic Areas

**Inventory Management** (`lib/utils/inventory.ts`):
- Moving average cost calculations
- Stock level status determination (out/low/normal/high)
- Multi-location inventory tracking
- Real-time stock alerts

**Project Management** (`lib/utils/projects.ts`):
- Budget usage calculations
- Project progress tracking via work orders
- Status determination based on completion and budget
- Timeline management

**Analytics** (`lib/utils/analytics.ts`):
- Mock data functions (to be replaced with real Supabase queries)
- Inventory value trends
- Usage pattern analysis
- ROI and cost variance calculations

### Data Flow Patterns
1. **Server Components**: Primary pattern for data fetching using `createClient()` from `@/lib/supabase/server`
2. **Client Components**: Used for interactivity, using `createClient()` from `@/lib/supabase/client`
3. **Route Groups**: `(dashboard)` group enforces authentication via layout
4. **Loading States**: Dedicated `loading.tsx` files for each route

### Environment Configuration
Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Development Notes
- **Mock Data**: Current implementation uses mock data in utils files - replace with Supabase queries
- **Error Handling**: TypeScript strict mode enabled, build errors ignored via Next.js config
- **Image Optimization**: Disabled in Next.js config (likely for static export compatibility)
- **CSS Custom Properties**: Defined in `globals.css` for theme consistency
- **Component Patterns**: Consistent use of Card, Table, and Badge components for data display

### Key Features Implemented
- Multi-tenant dashboard with company-based data isolation  
- Real-time inventory tracking with stock level indicators
- Project budget analysis and progress tracking
- Vendor and team management
- Analytics charts for trends and insights
- Mobile-responsive design with collapsible navigation
- Role-based access patterns (ready for implementation)
