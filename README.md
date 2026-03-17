# Forestince Prototype (Taigoa)

Working prototype for the Taigoa assignment using a web implementation.

## Tech Stack

- React 19
- TypeScript 5
- Vite 8
- Ant Design 6
- React Router DOM 7
- TanStack Query 5
- Lucide React
- ESLint 9

## Implemented Scope

- Dashboard view
  - Operations KPIs (pending requests, approved count, high-priority alerts)
  - Facility usage table with utilization bars and maintenance status
  - Pending queue preview
- Additional use case: booking request review flow
  - Filter by search, priority, and status
  - Approve/reject pending requests
  - Updated status reflected immediately in both dashboard and request table

## UI Implementation Approach

- Built with **Ant Design 6** component library for consistent, polished UI:
  - `Card`, `Table`, `Tag`, `Progress`, `Button`, `Input`, `Select`, `Avatar`, `Badge`, `Dropdown`
  - `Layout`, `Menu` (dark theme sidebar), `Row`/`Col` responsive grid
- Kept **lucide-react** for custom icons (lighter than `@ant-design/icons`)
- Split layout into `Sidebar` (Ant `Layout.Sider` + `Menu`) + `TopBar` + feature views
- Configured Ant Design's `ConfigProvider` with custom green brand theme
- Added responsive behavior:
  - Desktop: split layout with sidebar and two-column dashboard content
  - Tablet/mobile: single-column flow and stacked controls/actions
- All buttons and links are interactive — unimplemented features show "Coming soon" toast

## Architecture Decisions

The code is organized by responsibility:

- `src/domain`
  - Core types/models (`BookingRequest`, `Facility`, `DashboardSnapshot`, filters)
- `src/data`
  - Seed/mock data
  - Repository layer that simulates async data access and updates (`bookingRepository`)
- `src/services`
  - Business logic (`dashboardService`) to compute metrics, aggregate snapshot data, and apply filtering
- `src/hooks`
  - UI-facing orchestration (`useForestinceData`) for loading, error handling, and decision actions
- `src/components`
  - Presentational and view components (all using Ant Design)

This separation keeps UI independent from data persistence details and allows easy replacement of the mock repository with a real backend API.

## What I Prioritized

- End-to-end flow quality over broad feature count.
- Clear separation between UI, data access, and business logic.
- Readable, maintainable component structure.
- Fast iteration with realistic mocked async behavior.
- All interactive elements produce a visible response.

## Intentionally Left Out

- Authentication/authorization.
- Real backend/database integration.
- Real-time updates (WebSocket/SSE).
- Advanced analytics charts and file export.
- Complete map/report modules (only one additional use case was required).

## AI Usage During Development

- Used AI-assisted coding for:
  - project scaffolding acceleration
  - component and CSS structure generation
  - Ant Design migration from vanilla CSS
  - service/repository split and refactor suggestions
  - consistency checks between data model and UI state flow
- Where AI helped most:
  - speeding up boilerplate and repetitive view wiring
  - surfacing architecture options quickly
  - migrating from vanilla CSS to Ant Design components
- Where AI helped less:
  - visual fine-tuning still required manual adjustment
  - final naming/UX wording needed human editing
- Validation approach:
  - manual review of generated code
  - lint/build verification
  - sanity-checking request state transitions in UI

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
```

## Submission Items

- Source code repository
- This README
- Setup instructions (above)
- Demo link/video walkthrough (optional, can be added later)
