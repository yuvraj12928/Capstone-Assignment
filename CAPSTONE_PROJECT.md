# Personal Finance Tracker - Capstone Project

A comprehensive React-based personal finance management application with real-time transaction tracking, balance calculations, spending visualization, and dark mode support.

## 📋 Features

### Core Functionality
- ✅ **Transaction Management** - Add, view, edit, and delete transactions
- ✅ **Balance Tracking** - Real-time balance calculation (income - expenses)
- ✅ **Transaction Types** - Support for income and expense transactions
- ✅ **Category Classification** - Organize transactions by categories (Food, Transport, Entertainment, Utilities, Healthcare, Shopping, Other)
- ✅ **Date Tracking** - Automatic date assignment to all transactions
- ✅ **Search & Filter** - Search by description and filter by transaction type
- ✅ **Data Persistence** - Local storage integration to save data between sessions

### User Interface
- ✅ **Dashboard** - Overview of all transactions and statistics
- ✅ **Spending Analytics** - Visual chart showing spending distribution by category
- ✅ **Statistics Sidebar** - Quick stats showing total balance, income, and expenses
- ✅ **Dark Mode** - Toggle dark mode with localStorage persistence
- ✅ **Responsive Design** - Mobile, tablet, and desktop optimization
- ✅ **Form Validation** - Input validation with error messages
- ✅ **Success Feedback** - User feedback for successful actions

### Components Structure

```
src/
├── components/
│   ├── Navbar.js              # Top navigation bar
│   ├── Sidebar.js             # Side navigation with statistics
│   ├── Balance.js             # Current balance display
│   ├── TransactionForm.js     # Form to add new transactions
│   ├── TransactionList.js     # List of all transactions
│   ├── TransactionItem.js     # Individual transaction display
│   ├── Chart.js               # Spending chart by category
│   ├── SearchFilter.js        # Search functionality
│   └── DarkModeToggle.js      # Dark mode toggle button
├── pages/
│   ├── Dashboard.js           # Main dashboard page
│   └── Login.js               # Login page (ready for auth)
├── context/
│   └── TransactionContext.js  # Global state management
├── services/
│   └── currencyService.js     # Currency conversion API
├── hooks/
│   └── useLocalStorage.js     # Custom hook for localStorage
├── utils/
│   └── formatCurrency.js      # Utility functions
└── styles/
    ├── App.css                # Main application styles
    └── Dashboard.css          # Dashboard specific styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd /Users/pankaj/personal\ Finance\ Tracker\ 2/finance
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📱 Usage Guide

### Adding a Transaction
1. Fill in the transaction form with:
   - **Type**: Select "Income" or "Expense"
   - **Amount**: Enter the transaction amount
   - **Description**: Brief description of the transaction
   - **Category**: Select the appropriate category
2. Click "Add Transaction"
3. The transaction will appear in the list and balance will update

### Viewing Transactions
- **Recent Transactions**: Displayed in the main list (sorted by date, most recent first)
- **Search**: Use the search box to find transactions by description or category
- **Filter**: Use the filter buttons to view All, Income, or Expense transactions only

### Analyzing Spending
- **Balance Overview**: Check current balance in the sidebar or balance card
- **Statistics**: View total income and expenses in the sidebar
- **Spending Chart**: See spending distribution across categories

### Dark Mode
- Click the moon/sun toggle button in the top-right corner
- Your preference is automatically saved

### Deleting Transactions
- Click the trash icon (🗑️) next to any transaction
- Confirm the deletion
- The balance will automatically update

## 🎨 Styling & Themes

### Light Mode
- Clean white background
- Blue primary color (#3498db)
- High contrast text

### Dark Mode
- Dark background (#1a1a1a)
- Maintained readability
- Same functionality as light mode

### Responsive Breakpoints
- **Desktop**: Full layout with sidebar and main content
- **Tablet (≤1024px)**: Single column layout, reduced sidebar
- **Mobile (≤768px)**: Collapsible sidebar, stacked layout
- **Small Mobile (≤480px)**: Optimized for small screens

## 💾 Data Storage

All data is stored locally using the browser's localStorage API:
- Transactions are automatically saved
- Dark mode preference is saved
- No data is sent to external servers
- Data persists across browser sessions

## 🔧 Technical Stack

- **Framework**: React 19+
- **State Management**: Context API
- **Styling**: CSS with CSS Variables for theming
- **Storage**: LocalStorage API
- **Build Tool**: Create React App

## 📊 Available Scripts

### `npm start`
Runs the app in development mode at `http://localhost:3000`

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

### `npm eject`
Ejects from Create React App (irreversible)

## 🎯 Future Enhancements

Potential features for future versions:
- [ ] Budget setting and alerts
- [ ] Recurring transactions
- [ ] Transaction categories customization
- [ ] Multiple account support
- [ ] Export to CSV/PDF
- [ ] Cloud backup and sync
- [ ] Multi-currency support
- [ ] Advanced analytics and reports
- [ ] Mobile app version
- [ ] User authentication and backend

## 📝 Project Structure

```
project/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/          (Reusable UI components)
│   ├── pages/              (Full page components)
│   ├── context/            (Global state)
│   ├── services/           (API integration)
│   ├── hooks/              (Custom React hooks)
│   ├── utils/              (Helper functions)
│   ├── styles/             (CSS files)
│   ├── App.js              (Root component)
│   └── index.js            (Entry point)
├── package.json
└── README.md
```

## 🐛 Troubleshooting

### Data not persisting
- Check browser's localStorage is enabled
- Clear browser cache if needed
- Try a different browser

### Styling issues
- Clear browser cache (Ctrl+Shift+Delete)
- Try in incognito/private mode
- Check console for CSS errors

### Form validation not working
- Ensure JavaScript is enabled
- Check browser console for errors
- Try refreshing the page

## 📄 License

This project is created as a capstone project for educational purposes.

## 👨‍💻 Author

Created as a personal finance tracking solution.

---

**Happy tracking! 💰📊**
