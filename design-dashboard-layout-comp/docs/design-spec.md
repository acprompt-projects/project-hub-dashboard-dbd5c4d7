# Project Hub Dashboard — Design Spec & Component Architecture

## 1. Layout Wireframes

### 1.1 Desktop Layout (≥1024px)
```
┌─────────────────────────────────────────────────────────────┐
│  [HeaderBar]  Logo · Search · Notifications · UserAvatar    │
├──────┬──────────────────────────────────────────────────────┤
│      │  [DashboardMain]                                     │
│ [S]  │  ┌─[SummaryBar]─────────────────────────────────┐    │
│ [I]  │  │ Active: 5 │ Completed: 3 │ Overdue: 2 │ ⚙   │    │
│ [D]  │  └──────────────────────────────────────────────┘    │
│ [E]  │  ┌─[ProjectGrid]─────────────────────────────────┐   │
│ [B]  │  │  ┌─[ProjectCard]─┐  ┌─[ProjectCard]─┐  ┌─┐   │   │
│ [A]  │  │  │ 🟢 Active      │  │ 🔴 Overdue     │  │ │   │   │
│ [R]  │  │  │ Project Alpha  │  │ Project Beta    │  │ │   │   │
│      │  │  │ ██████░░ 75%   │  │ ████░░░░ 50%   │  │ │   │   │
│      │  │  │ 4 tasks · 3pm  │  │ 3 tasks · 2pm  │  │ │   │   │
│      │  │  └────────────────┘  └────────────────┘  └─┘   │   │
│      │  │  ┌─[ProjectCard]─┐  ┌─[ProjectCard]─┐           │   │
│      │  │  │ ⚪ Draft       │  │ 🟢 Active      │           │   │
│      │  │  └────────────────┘  └────────────────┘           │   │
│      │  └──────────────────────────────────────────────────┘   │
├──────┴──────────────────────────────────────────────────────┤
│  [FooterBar]  API Docs · Status · © 2024                      │
└─────────────────────────────────────────────────────────────┘
```

Sidebar width: 260px fixed | Main content: flex remainder | Grid: 3 columns

### 1.2 Tablet Layout (768px–1023px)
```
┌──────────────────────────────────────────┐
│ [HeaderBar] Logo · ☰ Menu · Search · ⚙  │
├──────────────────────────────────────────┤
│ [SummaryBar] (horizontal, compact)       │
├──────────────────────────────────────────┤
│ [ProjectGrid] — 2 columns               │
│  ┌─[ProjectCard]───┐ ┌─[ProjectCard]───┐│
│  └─────────────────┘ └─────────────────┘│
│  ┌─[ProjectCard]───┐ ┌─[ProjectCard]───┐│
│  └─────────────────┘ └─────────────────┘│
├──────────────────────────────────────────┤
│ [FooterBar]                              │
└──────────────────────────────────────────┘
```
Sidebar collapses to icon-only rail (48px) or off-canvas overlay via ☰ toggle.

### 1.3 Mobile Layout (<768px)
```
┌──────────────────────────┐
│ [HeaderBar] Logo · ☰ · ⚙│
├──────────────────────────┤
│ [SummaryBar] (stacked)   │
│ Active: 5                │
│ Completed: 3             │
├──────────────────────────┤
│ [ProjectGrid] — 1 column │
│ ┌─[ProjectCard]─────────┐│
│ └────────────────────────┘│
│ ┌─[ProjectCard]─────────┐│
│ └────────────────────────┘│
├──────────────────────────┤
│ [FooterBar]              │
└──────────────────────────┘
```
Sidebar fully hidden; accessed via ☰ slide-in overlay.

---

## 2. Responsive Breakpoints

| Token        | Width       | Columns | Sidebar State         |
|--------------|-------------|---------|-----------------------|
| `mobile`     | 0–767px     | 1       | Hidden (overlay)      |
| `tablet`     | 768–1023px  | 2       | Icon rail / overlay   |
| `desktop`    | 1024–1439px | 3       | Expanded (260px)      |
| `wide`       | ≥1440px     | 4       | Expanded (260px)      |

CSS custom properties:
```css
:root {
  --break-mobile: 0px;
  --break-tablet: 768px;
  --break-desktop: 1024px;
  --break-wide: 1440px;
  --sidebar-width: 260px;
  --sidebar-rail-width: 48px;
  --card-gap: 16px;
}
```

---

## 3. Component Tree

```
<App>
 ├── <ThemeProvider>          // dark/light + brand tokens
 │    └── <LayoutProvider>    // sidebar state, breakpoint context
 │         └── <Layout>
 │              ├── <HeaderBar>
 │              │    ├── <Logo />
 │              │    ├── <SearchInput />
 │              │    ├── <NotificationBell badgeCount={n} />
 │              │    └── <UserAvatar name="…" />
 │              │
 │              ├── <Sidebar>
 │              │    ├── <SidebarNav>
 │              │    │    ├── <NavItem icon="dashboard" label="Dashboard" active />
 │              │    │    ├── <NavItem icon="projects" label="Projects" />
 │              │    │    ├── <NavItem icon="tasks"    label="All Tasks" />
 │              │    │    ├── <NavItem icon="members"  label="Members" />
 │              │    │    └── <NavItem icon="api"      label="API Status" />
 │              │    ├── <SidebarFooter>
 │              │    │    └── <ThemeToggle />
 │              │
 │              ├── <MainContent>
 │              │    ├── <SummaryBar>
 │              │    │    ├── <StatBadge label="Active"      value={n} color="green" />
 │              │    │    ├── <StatBadge label="Completed"   value={n} color="blue"  />
 │              │    │    ├── <StatBadge label="Overdue"     value={n} color="red"   />
 │              │    │    ├── <StatBadge label="In Review"   value={n} color="amber" />
 │              │    │    └── <FilterToggle />
 │              │    │
 │              │    ├── <ProjectGrid>
 │              │    │    ├── <ProjectCard project={…} />   // repeated
 │              │    │    │    ├── <StatusDot status="active" />
 │              │    │    │    ├── <CardTitle />
 │              │    │    │    ├── <ProgressBar pct={75} />
 │              │    │    │    ├── <TaskCount count={4} />
 │              │    │    │    ├── <MemberAvatars members={[…]} max={3} />
 │              │    │    │    ├── <LastUpdated timestamp="…" />
 │              │    │    │    └── <CardActions>
 │              │    │    │         ├── <ActionBtn icon="view"   label="View" />
 │              │    │    │         └── <ActionBtn icon="refresh" label="Sync" />
 │              │    │
 │              │    ├── <EmptyState />        // shown when no projects
 │              │
 │              ├── <FooterBar>
 │              │    ├── <Link href="/api-docs">API Docs</Link>
 │              │    ├── <Link href="/status">System Status</Link>
 │              │    └── <Copyright />
 │              │
 │              └── <ModalOverlay />          // for project detail view
 │                   └── <ProjectDetailModal project={…} />
 │                        ├── <ProjectHeader />
 │                        ├── <TaskList>
 │                        │    └── <TaskRow task={…} />
 │                        ├── <MemberList>
 │                        │    └── <MemberRow member={…} />
 │                        └── <TimelineChart />
```

---

## 4. Component Specs

### 4.1 Sidebar
- Collapsible: expanded (labels+icons) ↔ rail (icons only) ↔ hidden (mobile)
- State managed via `LayoutProvider` context: `{ mode: 'expanded'|'rail'|'hidden' }`
- Active item highlighted with brand accent border-left
- Keyboard: Tab through items, Enter to navigate

### 4.2 ProjectCard
- Dimensions: fluid within grid cell, min-height 180px
- Hover: subtle lift (translateY -2px + shadow increase)
- Click: opens `ProjectDetailModal`
- Status dot colors: active=🟢, overdue=🔴, draft=⚪, completed=🔵, in-review=🟡
- ProgressBar: linear, 0–100%, with gradient fill based on status
- MemberAvatars: stacked circles, overflow → "+N" badge after `max` threshold

### 4.3 SummaryBar
- Horizontal flex on desktop/tablet; vertical stack on mobile
- Each `StatBadge`: icon + label + count, tap to filter grid
- `FilterToggle`: dropdown for status filter (All / Active / Overdue / Completed)

### 4.4 HeaderBar
- Sticky top, z-index 100, height 56px
- Search: debounced input (300ms), searches project names + member names
- NotificationBell: red badge for count of overdue tasks, click opens dropdown
- UserAvatar: initials circle, click → profile menu dropdown

### 4.5 ProjectDetailModal
- Full-screen on mobile; 640px centered overlay on desktop
- Tabs: Tasks | Members | Timeline | API
- Close: Esc key, click outside, or ✕ button

---

## 5. Design Tokens (Base Palette)

| Token                | Light Value       | Dark Value        |
|----------------------|-------------------|-------------------|
| `--color-bg`         | #F8F9FA           | #0D1117           |
| `--color-surface`    | #FFFFFF           | #161B22           |
| `--color-border`     | #D0D7DE           | #30363D           |
| `--color-text`       | #1F2328           | #E6EDF3           |
| `--color-text-muted` | #656D76           | #8B949E           |
| `--color-accent`     | #2DA44E           | #3FB950           |
| `--color-danger`     | #CF222E           | #F85149           |
| `--color-warning`    | #BF8700           | #D29922           |
| `--color-info`       | #0969DA           | #58A6FF           |
| `--radius-sm`        | 6px               | 6px               |
| `--radius-md`        | 8px               | 8px               |
| `--radius-lg`        | 12px              | 12px              |
| `--shadow-sm`        | 0 1px 2px rgba(0,0,0,.08) | 0 1px 2px rgba(0,0,0,.3) |
| `--shadow-md`        | 0 4px 12px rgba(0,0,0,.12)| 0 4px 12px rgba(0,0,0,.4) |
| `--font-sans`        | system-ui, -apple-system, sans-serif | same |

---

## 6. Interaction Patterns

- **Real-time updates**: WebSocket pushes project state changes → `useProjectStore` (Zustand) → components re-render targeted cards only
- **Filter flow**: SummaryBar filter click → sets `statusFilter` in store → ProjectGrid filters visible cards
- **Search flow**: HeaderBar SearchInput → debounce → sets `searchQuery` in store → ProjectGrid matches on name/members
- **Detail drill-down**: Card click → sets `selectedProjectId` → ModalOverlay renders ProjectDetailModal → data fetched or read from store
- **Sidebar toggle**: ☰ button or `Cmd+B` shortcut → toggles sidebar mode in `LayoutProvider`

---

## 7. Folder Structure (Proposed)

```
src/
 ├── components/
 │    ├── layout/
 │    │    ├── Layout.tsx
 │    │    ├── HeaderBar.tsx
 │    │    ├── Sidebar.tsx
 │    │    ├── SidebarNav.tsx
 │    │    ├── NavItem.tsx
 │    │    ├── FooterBar.tsx
 │    │    ├── MainContent.tsx
 │    ├── dashboard/
 │    │    ├── SummaryBar.tsx
 │    │    ├── StatBadge.tsx
 │    │    ├── FilterToggle.tsx
 │    │    ├── ProjectGrid.tsx
 │    │    ├── ProjectCard.tsx
 │    │    ├── StatusDot.tsx
 │    │    ├── ProgressBar.tsx
 │    │    ├── MemberAvatars.tsx
 │    │    ├── EmptyState.tsx
 │    ├── detail/
 │    │    ├── ProjectDetailModal.tsx
 │    │    ├── TaskList.tsx
 │    │    ├── TaskRow.tsx
 │    │    ├── MemberList.tsx
 │    │    ├── MemberRow.tsx
 │    │    ├── TimelineChart.tsx
 │    ├── common/
 │    │    ├── SearchInput.tsx
 │    │    ├── NotificationBell.tsx
 │    │    ├── UserAvatar.tsx
 │    │    ├── ThemeToggle.tsx
 │    │    ├── ActionBtn.tsx
 │    │    ├── ModalOverlay.tsx
 │    │    ├── Logo.tsx
 ├── providers/
 │    ├── ThemeProvider.tsx
 │    ├── LayoutProvider.tsx
 ├── store/
 │    ├── useProjectStore.ts
 │    ├── useLayoutStore.ts
 ├── hooks/
 │    ├── useBreakpoint.ts
 │    ├── useRealtimeUpdates.ts
 ├── styles/
 │    ├── tokens.css
 │    ├── global.css
 ├── App.tsx
 ├── main.tsx
```

---

## 8. Accessibility Notes

- All interactive elements: visible focus ring (`outline: 2px solid var(--color-accent)`)
- StatusDot: supplemented with `aria-label` text (not just color)
- Sidebar: `role="navigation"`, `aria-label="Main navigation"`
- Modal: focus trap active, `aria-modal="true"`, `role="dialog"`
- Cards: `role="article"`, `aria-label="{project name} – {status}"`, keyboard Enter/Space to open
- ProgressBar: `role="progressbar"`, `aria-valuenow`, `aria-valuemin=0`, `aria-valuemax=100`
- Responsive: no content hidden on mobile; sidebar overlays are accessible via menu button