# Modern React Dashboard

A clean, modern dashboard built with React and TailwindCSS.

## Features

- ✨ Modern, minimal design
- 📱 Fully responsive layout
- 🎨 TailwindCSS styling
- 🔍 Search and filter functionality
- 📊 Interactive data tables with sorting and pagination
- 📈 Statistics cards with trend indicators
- 🎯 Collapsible sidebar for mobile

## Project Structure

```
src/
  components/
    Header.jsx          # Top navigation bar
    Sidebar.jsx         # Left navigation sidebar
    StatCard.jsx        # Reusable stat card component
    Table.jsx           # Data table with pagination
  pages/
    Dashboard.jsx       # Main dashboard page
  data/
    dummyStats.js       # Dummy statistics data
    dummyTable.js       # Dummy table data
  App.jsx               # Main app component
  main.jsx              # Entry point
  index.css             # Global styles
```

## Installation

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

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Utility-first CSS framework
- **React Icons** - Icon library

## Color Palette

- Background: `#f5f5f5`
- Primary Dark: `#1e293b`
- Secondary: `#64748b`
- Accent colors for stats cards

## License

MIT
