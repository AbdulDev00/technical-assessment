# Frontend Assessment Documentation

## Overview
This metrics dashboard is built with **Next.js 14 (App Router)** to demonstrate modern frontend practices, server-side rendering, and responsive design. The application visualizes real-time and historical data using custom components and strict TypeScript typing.

## Architecture

### Tech Stack
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Testing**: Jest + React Testing Library

### Directory Structure
- `src/app`: App Router pages and layouts.
    - `page.tsx`: The main dashboard view. It acts as a **Server Component** to fetch initial data on the server, ensuring fast First Contentful Paint (FCP).
    - `layout.tsx`: Root layout defining the HTML structure and global font (Inter).
- `src/components`: Reusable UI components.
    - `MetricsChart.tsx`: A performant, custom SVG-based chart component (Client Component) for visualizing time-series data.
    - `StatusCards.tsx`: Displays system status summaries.
    - `DataGrid.tsx`: A detailed table view of metrics.
    - `ErrorBoundary.tsx`: A wrapper to gracefully handle runtime errors in the dashboard.
- `src/lib`: Utility functions (e.g., class name merging, date formatting).

## Key Implementation Decisions

### 1. Data Fetching
- **Server Components**: The initial data fetch happens in `page.tsx` (a Server Component). This allows the HTML to be pre-rendered with data, improving SEO and initial load performance.
- **Mock API**: Strictly adhered to the provided `api/mock-data.ts` for all data.

### 2. Custom Visualization (`MetricsChart.tsx`)
- Instead of pulling in a heavy charting library (like Recharts or Chart.js) for a simple line chart, I implemented a lightweight **SVG-based chart**.
- **Performance**: drastically reduces bundle size.
- **Control**: Full control over styling and animation.

### 3. Styling & Theming
- **Tailwind CSS**: Used for utility-first styling.
- **Dark Mode**: The design is "Dark Mode" native, with a premium, glassmorphism aesthetic (translucent backgrounds, subtle borders) to stand out.
- **Responsiveness**: Mobile-first approach. The Sidebar is hidden on mobile, and the grid layout adapts from 1 column (mobile) to 3 columns (desktop).

### 4. Error Handling
- **ErrorBoundary**: A React Error Boundary wraps the dashboard content. If a component fails to render, the user sees a friendly error message and a "Reload" button instead of a white screen.
- **Hydration**: Fixed strict mode hydration mismatches by ensuring consistent date formatting between server and client.

## Performance Optimization

- **Zero Client-Side Fetching**: Initial data is passed from the server, avoiding "waterfall" requests on the client.
- **SVG Charts**: No heavy JavaScript execution for canvas rendering.
- **Font Optimization**: Uses `next/font` to automatically optimize and host the Inter font.

## Running the Project

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Run Tests**:
   ```bash
   npm run test
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```
