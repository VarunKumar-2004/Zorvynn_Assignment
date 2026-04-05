# Financial Dashboard (Zorvyn Assignment)

A modern, responsive Financial Dashboard built with React, Vite, and Material UI. This application allows users to track their transactions, view spending insights, and manage their personal finances through an intuitive interface.

## 🚀 Features

- **Dashboard Overview**: Get a high-level view of your finances with summary cards and trend charts.
- **Transaction Management**: View, filter, and add/edit transactions.
- **Financial Insights**: Detailed visual analytics of spending habits.
- **Dark/Light Themes**: Full theme customization with a toggleable dark mode.
- **Responsive Design**: Optimized for both desktop and mobile viewing.

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v7
- **UI Component Library**: Material UI (MUI) v7
- **Data Visualization**: MUI X-Charts
- **Styling**: Emotion
- **Date Handling**: Day.js

## 📂 Project Structure Details

The codebase is organized modularly into logical domains. Here is exactly what is inside the application:

### `src/components/`
Contains modular, reusable UI pieces.
- **`Cards/`**
  - `SummaryCard.jsx`: Reusable component displaying key performance indicators (KPIs) like Total Balance, Income, or Expenses.
- **`Charts/`**
  - `BalanceTrendChart.jsx`: Data visualization showing balance fluctuations or cash flow trends over time using MUI X-Charts.
  - `SpendingPieChart.jsx`: Pie chart showing expenditure breakdown by category.
- **`Layout/`**
  - `Layout.jsx`: Master wrapper establishing the structural foundation of the app (combining sidebar + main content area).
  - `Sidebar.jsx`: The side navigation menu to switch between Dashboard, Transactions, and Insights.
  - `TopBar.jsx`: The top header containing app branding, user profile actions, and the dark/light mode toggle.
- **`Transactions/`**
  - `TransactionDialog.jsx`: A modal (popup) form used across the app to add new transactions or edit existing ones.
  - `TransactionFilters.jsx`: Controls allowing users to sort and filter transaction lists by date, amount, or category.

### `src/pages/`
The main functional views of the application rendered by React Router in `App.jsx`.
- **`Dashboard.jsx`**: The default landing view. It aggregates `SummaryCard` elements and `BalanceTrendChart` to provide an immediate overview of financial health.
- **`Transactions.jsx`**: A comprehensive ledger view. It uses `TransactionFilters` to manage a detailed list/table of all financial activities and invokes the `TransactionDialog` for data entry.
- **`Insights.jsx`**: A dedicated analytics page. It displays deeper visual breakdowns, like the `SpendingPieChart`, to help users understand their spending patterns.

### `src/context/`
Manages global application state to prevent prop drilling.
- **`AppContext.jsx`**: The central data store. It likely holds the user's transactions array and provides functions to add, update, or remove transactions globally across all pages.

### `src/theme/`
Controls the visual appearance of the MUI components.
- **`theme.js`**: Contains the custom Material UI design tokens (color palettes for light/dark mode, typography settings, and component style overrides).
- **`ThemeContext.jsx`**: Provides the context wrapper that actively applies the selected theme from `theme.js` and provides the toggle function to switch modes dynamically.

### `src/data/`
- **`mockData.js`**: Holds initial seeded payload data (like a pre-filled array of transaction objects) so the app has content to display on first run during development.

### Application Entry points
- **`App.jsx`**: Sets up the React Router `Routes` and maps URLs (`/`, `/transactions`, `/insights`) to their respective page components wrapped inside the `Layout`.
- **`main.jsx`**: The React root. It wraps the `App` in the `AppContext` and `ThemeContext` providers and mounts it to the DOM.

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```
