# Finance Dashboard UI

## Features

- Dashboard with summary cards (Balance, Income, Expenses)
- Balance Trend chart (time-based visualization)
- Spending Breakdown chart (category-based visualization)
- Transactions table with search and filtering
- Role-based UI (Viewer and Admin)
- Insights section with highest spending and monthly comparison

## How It Meets Requirements

### 1. Dashboard Overview
- Implemented summary cards for balance, income, and expenses
- Added balance trend line chart (time-based)
- Added spending breakdown pie chart (category-based)

### 2. Transactions Section
- Displayed transactions with date, amount, category, and type
- Implemented search and filtering functionality

### 3. Role-Based UI
- Viewer role: can only view data
- Admin role: can add/edit transactions
- Role switching implemented using dropdown

### 4. Insights Section
- Shows highest spending category
- Shows monthly expense comparison using chart

### 5. State Management
- Used React Context API
- Managed transactions data, filters, and selected role

### 6. UI and UX
- Clean and modern UI using Material UI
- Responsive design for different screen sizes



## Tech Stack
- React.js
- Material UI (MUI)
- Recharts
- Context API



## Setup Instructions

1. Clone the repository


2. Install dependencies
npm install

3. Run the project
npm start

