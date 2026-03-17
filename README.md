# Forestince Prototype (Taigoa)

Working prototype for the Taigoa assignment using a web implementation.

## Implemented Scope

- **Dashboard view**
  - Operations KPIs (pending requests, approved count, high-priority alerts)
  - Facility usage panel with utilization bars (color-coded: green/orange/red)
  - Recent bookings table with status badges
  - Campus Map placeholder with "Full Map" link
- **Additional use case #1: Booking request review flow**
  - Filter by search, priority, and status
  - Approve/reject pending requests
  - Updated status reflected immediately in both dashboard and request table
  - Empty state when no results match filters
- **Additional use case #2: Reports & Analytics**
  - Financial summary (total revenue, bookings, utilization, damage incidents)
  - Monthly revenue bar chart (CSS-only, no charting library)
  - Computed statistics (peak month, peak revenue, avg monthly)
  - Facility performance table (sortable by bookings, revenue, utilization)
  - Damage incident tracking per facility

## UI Implementation Approach

- Built with **Ant Design 6** component library for consistent, polished UI:
  - `Card`, `Table`, `Tag`, `Progress`, `Button`, `Input`, `Select`, `Avatar`, `Badge`, `Dropdown`, `Statistic`, `Empty`, `Spin`
  - `Layout`, `Menu` (dark theme sidebar), `Row`/`Col` responsive grid
- **Design system** via CSS custom properties (`:root` variables) for colors, spacing, shadows, radii, and transitions
- **Micro-animations**: staggered card entrances, hover lift effects, page transitions, progress bar animations
- Kept **lucide-react** for custom icons (lighter than `@ant-design/icons`)
- Split layout into `Sidebar` (Ant `Layout.Sider` + `Menu`) + `TopBar` + feature views
- Configured Ant Design's `ConfigProvider` with custom green brand theme
- **Responsive behavior**:
  - Desktop: split layout with sidebar and two-column dashboard content
  - Tablet/mobile: single-column flow, mobile header, and fixed bottom navigation
- All buttons and links are interactive — unimplemented features show "Coming soon" toast

## Architecture Decisions

The code is organized by responsibility:

```
src/
├── domain/          # Core types/models (BookingRequest, Facility, ReportSummary, etc.)
├── data/            # Seed/mock data + repository layer (simulates async data access)
├── services/        # Business logic (dashboardService, reportService)
├── hooks/           # UI-facing orchestration (useForestinceData)
├── components/
│   ├── layout/      # Sidebar, TopBar
│   ├── dashboard/   # DashboardView, MetricCard, FacilityUsagePanel, RecentBookingsPanel
│   ├── requests/    # RequestsView, RequestFilters, RequestBoard
│   ├── reports/     # ReportsView (stats, chart, facility table)
│   └── ui/          # Shared presentational components (Badge, MetricCard)
└── utils/           # Formatting helpers
```

This separation keeps UI independent from data persistence details and allows easy replacement of the mock repository with a real backend API.

**Path aliases**: `@/` alias configured in both Vite and TypeScript for clean imports.

## What I Prioritized

- End-to-end flow quality over broad feature count
- Clear separation between UI, data access, and business logic
- Readable, maintainable component structure
- Fast iteration with realistic mocked async behavior
- All interactive elements produce a visible response
- Design system consistency (CSS variables, not ad-hoc values)
- **Unit test coverage** for service and data layers

## Intentionally Left Out

- Authentication/authorization
- Real backend/database integration
- Real-time updates (WebSocket/SSE)
- Advanced analytics charts (kept pure CSS bar chart for simplicity)
- Complete map/report modules

## AI Usage During Development

- Used AI-assisted coding for:
  - project scaffolding acceleration
  - component and CSS structure generation
  - Ant Design migration from vanilla CSS
  - service/repository split and refactor suggestions
  - consistency checks between data model and UI state flow
  - unit test generation and architecture review
- Where AI helped most:
  - speeding up boilerplate and repetitive view wiring
  - surfacing architecture options quickly
  - migrating from vanilla CSS to Ant Design components
  - creating comprehensive unit tests
- Where AI helped less:
  - visual fine-tuning still required manual adjustment
  - final naming/UX wording needed human editing
- Validation approach:
  - manual review of generated code
  - lint/build verification
  - sanity-checking request state transitions in UI
  - **36 unit tests** covering utils, repositories, and services

## Setup Instructions

Requirements:

- Node.js 20+ (tested with Node 24)
- pnpm 10+

Install and run:

```bash
pnpm install
pnpm dev
```

Quality checks:

```bash
pnpm lint
pnpm build
pnpm test
```

## Submission Items

- Source code repository
- This README
- Setup instructions (above)
- Demo link/video walkthrough (optional, can be added later)
