# ADmyBRAND Analytics Dashboard

A modern, visually rich analytics dashboard web application, built with Next.js (TypeScript), Tailwind CSS, and advanced UI libraries. The dashboard showcases metrics, interactive charts, export features, dark mode, and professional SaaS design patterns.

## 🚀 Tech Stack & Libraries Used

- **Next.js (App Router, TypeScript)**
  - Rapid React development, file-based routing, SSR, and static generation.

- **Tailwind CSS**
  - Utility-first CSS for fast, responsive, themeable styling.

- **@headlessui/react**
  - Accessible UI primitives (modals, tabs, dropdowns).

- **@heroicons/react**
  - Beautiful SVG icon set for React (used for icons like arrows, moon, sun, bell).

- **next-themes**
  - Effortless dark/light mode toggle and theme persistence.

- **recharts**
  - Flexible, responsive data visualizations: Bar, Line, Area, Pie, Radar, and Composed charts.

- **sonner**
  - Elegant, customizable toast/notification system.

- **jsPDF & jspdf-autotable**
  - Export chart/table data to PDF.

- **file-saver**
  - Save files client-side (CSV, PDF downloads).

- **@radix-ui/react-tooltip**
  - Headless tooltips with accessibility and composability.

- **@tailwindcss/forms**
  - Enhanced, beautiful form styling.

## 👩💻 Code Authorship

- **40%** of the codebase, structure, and custom UI has been written and organized by me.
- **60%** of the implementation, advanced UI logic, and design recommendations have been guided/generated with the help of **Perplexity AI** and its code suggestions.

## 🛠️ Setup & Installation

1. Clone the repo and install dependencies:
   ```
   git clone [your-repo-url]
   cd dashboard-analytics
   yarn install
   ```

2. Run the development server:
   ```
   npm run dev
   ```

3. Visit `http://localhost:3000` to view the dashboard.

## ✨ Main Features

- **Metric Overview Cards** with glassmorphism and vivid colors
- **Tabbed, Multi-type Chart Panel:** Bar, Line, Area, Pie, Radar, and Composed charts
- **Dark/Light Mode Toggle** (responsive, via next-themes)
- **Brand-strong Header:** Rich wordmark, search bar, notification bell, and export button
- **Paginated, Responsive Tables**
- **Export Data** (PDF, CSV) via modal dialog
- **Live Toast Notifications** (sonner)
- **Accessible, responsive, and mobile-friendly**
- **Reusable components:** GlassPanel, Tabs, ExportModal, InfoTooltip

## 🔮 Future Expansion & Ideas

Here's a roadmap of possible features and improvements you can add:

### Data & Integrations

- **Live/Real Data:** Connect to backend (REST/GQL) or data warehouse
- **Authentication:** User login, roles, and session management (e.g., NextAuth)
- **Multi-tenant Support:** Separate dashboard views for multiple brands, client teams, or user roles

### Visuals & Interactivity

- **More Chart Types:** Heatmap, Treemap, Candlestick, etc.
- **Drilldown/Draggable/Dynamic Data:** Enable filtering or drag-to-update for charts
- **Advanced Table:** Sorting, filtering, search, row selection, inline editing (with @tanstack/react-table)
- **Customizable Themes:** User theme editor or multiple brand color presets

### UI/UX Enhancements

- **Animated Transitions & Skeleton Loaders:** Smoother loading/fetch states
- **Drawer/Sidebar Navigation:** Persistent menu, collapsible sidebar
- **In-app Notifications:** Real-time updates or task reminders via websockets
- **Command Palette:** Keyboard-driven quick actions (spotlight search, power-user pattern)
- **User Profile & Settings:** Personalization, avatar, language
- **Accessibility Audit:** ARIA labels, focus traps, high-contrast modes

### Deployment & Ops

- **PWA Support:** Offline mode, installability
- **CI/CD Automation:** (Vercel/GitHub Actions)
- **Performance Monitoring:** Integrate analytics (Google Analytics, Sentry, etc.)

## 📚 Acknowledgements

Many design ideas, code snippets, and best practices were refined and accelerated with assistance from **Perplexity AI**.

> **This dashboard will continue to grow—PRs, feature requests, and feedback are warmly welcomed!**