# Overview

This is a modern full-stack web application for JM WHOLESALE & DISTRIBUTION LIMITED, a London-based wholesale supplier of cosmetics, skincare, and perfumes. The application features a glassmorphic, elegant landing page design with a responsive layout targeting beauty industry retailers and businesses.

The project uses a monorepo structure with separate client and server directories, implementing a React frontend with Express.js backend. The application is designed to showcase the company's wholesale services and facilitate customer inquiries through an elegant, professional interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Library**: Radix UI components with shadcn/ui for consistent, accessible design system
- **Styling**: Tailwind CSS with custom CSS variables for theming and glassmorphic effects
- **Typography**: Playfair Display (serif) for headings and Poppins (sans-serif) for body text
- **State Management**: TanStack Query for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation through Hookform resolvers

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with `/api` prefix for all endpoints
- **Database Integration**: Drizzle ORM configured for PostgreSQL with Neon Database serverless
- **Development Setup**: Hot reload with Vite middleware integration
- **Error Handling**: Centralized error middleware with proper HTTP status codes

## Data Storage
- **Database**: PostgreSQL via Neon Database serverless connection
- **ORM**: Drizzle ORM with TypeScript schema definitions
- **Migrations**: Drizzle Kit for database schema management
- **Fallback Storage**: In-memory storage implementation for development/testing

## Design System
- **Component Library**: Comprehensive shadcn/ui component set with Radix UI primitives
- **Theme System**: CSS custom properties with light/dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Animations**: Subtle CSS transitions and hover effects for glassmorphic design
- **Color Palette**: Professional beauty industry colors (blush, champagne, ivory, peach, gold)

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Build Tools**: Vite with TypeScript support and React plugin
- **Development**: tsx for TypeScript execution, esbuild for production builds

## Database & ORM
- **Database**: Neon Database (PostgreSQL serverless)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod for schema validation and Drizzle-Zod integration

## UI & Styling
- **UI Components**: Complete Radix UI primitive set (dialog, dropdown, tooltip, etc.)
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Fonts**: Google Fonts (Playfair Display, Poppins)
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx and tailwind-merge for conditional styling

## Development Tools
- **Replit Integration**: Vite plugins for Replit development environment
- **Error Handling**: Runtime error overlay for development debugging
- **Code Quality**: TypeScript strict mode with comprehensive type checking

## Business Context
The application serves as a digital storefront for a wholesale beauty product distributor, focusing on B2B relationships with retailers, salons, and beauty businesses. The glassmorphic design emphasizes premium quality and trustworthiness in the beauty industry market.

# Deployment Configuration

## Deployment Setup (August 13, 2025)
The application is configured as a full-stack Express.js application requiring Autoscale deployment:

### Key Deployment Requirements:
1. **Deployment Type**: Must use "Autoscale" (not Static) since this is a full-stack application
2. **Build Process**: Run `npm run build` to create production assets
3. **Run Command**: Use `npm run start` to start the production server
4. **Port Configuration**: Application serves on port 5000 (configurable via PORT environment variable)

### Build Output Structure:
- Frontend assets: Built to `dist/public/` directory
- Server bundle: Built to `dist/index.js`
- Static file serving: Server expects files in `server/public/`

### Deployment Fix Applied:
Created `build-deploy.sh` script that:
1. Runs the standard build process
2. Copies `dist/public/` contents to `server/public/` where the server expects them
3. Ensures proper file structure for production deployment

### Manual Deployment Steps:
1. Run `./build-deploy.sh` or `npm run build && cp -r dist/public server/`
2. Deploy with Autoscale configuration
3. Set run command to `npm run start`
4. Ensure DATABASE_URL environment variable is configured