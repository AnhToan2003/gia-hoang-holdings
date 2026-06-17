<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
# AI Agent Workflow

## Before Every Task

Always:

1. Read CLAUDE.md
2. Understand business requirements
3. Reuse existing components
4. Follow feature-based architecture

## Development Rules

* Never duplicate code
* Prefer reusable components
* Follow TypeScript strict typing
* Optimize for SEO
* Optimize for performance
* Keep files small and focused

## Component Rules

Use:

src/shared/ui

for reusable UI components.

Examples:

* Button
* Input
* Card
* Modal
* Badge
* Container

## Business Logic Rules

Business logic belongs inside:

src/features/*

Never place business logic inside UI components.

## API Rules

All API calls go through:

src/services

Never fetch directly inside pages.

## Performance Rules

Prefer:

* Server Components
* Static Rendering
* Dynamic Imports
* Optimized Images

Avoid:

* Large client components
* Duplicate requests
* Unnecessary state

## SEO Rules

Every page must support:

* Metadata
* Open Graph
* Canonical URL
* Structured Data

## Business Goal

Build the best commercial land leasing and construction service website in Vietnam.

Primary goals:

* Lead generation
* SEO ranking
* High conversion
* Professional branding
