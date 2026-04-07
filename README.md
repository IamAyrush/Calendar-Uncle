# Interactive Calendar Component - Frontend Engineering Challenge

A polished, fully-responsive React/Next.js interactive calendar component with date range selection, integrated notes system, and theme switching.

## 🎯 Features

### Core Requirements Met
- **Wall Calendar Aesthetic**: Clean, professional design inspired by physical wall calendars with a prominent hero image/gradient header
- **Day Range Selector**: Click to select start and end dates. Visual indicators for start, end, and range with hover effects
- **Integrated Notes Section**: Add, view, and delete notes attached to selected date ranges or as general notes
- **Fully Responsive Design**:
  - Desktop: Side-by-side layout with calendar on left, notes on right
  - Mobile: Stacked vertical layout with full functionality
- **Local Storage**: All data persists across browser sessions

### Creative Features (Stand Out!)
- **🌓 Theme Switching**: Toggle between light and dark modes with smooth transitions
- **📌 Today Indicator**: Highlights the current date with a border
- **✨ Interactive Hover Effects**: Smooth hover animations with scale transforms
- **🏷️ Date Range Display**: Shows selected date range at the top of the calendar
- **🎨 Gradient Hero Header**: Beautiful animated SVG header with month label
- **⌨️ Keyboard Shortcuts**: Ctrl+Enter to quickly add notes from textarea
- **📱 Touch-Friendly**: Large, easy-to-tap calendar dates on mobile

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm start
```

## 📋 How to Use

1. **Select Dates**: Click any date to set your start date. Click another to set the end date. Dates between will be highlighted.
2. **Add Notes**: Type in the notes section and click "Add Note" or press Ctrl+Enter
3. **View Notes**: All notes display in the sidebar with their associated date range
4. **Delete Notes**: Click the trash icon on any note
5. **Clear Selection**: Click the "Clear" button to reset your date selection
6. **Toggle Theme**: Use the theme button in the top right to switch between light/dark mode
7. **Navigate Months**: Use arrow buttons to move between months

## 🏗️ Project Structure

```
app/
├── components/
│   └── InteractiveCalendar.tsx    # Main calendar component
├── page.tsx                        # Home page
├── layout.tsx                      # Root layout
├── globals.css                     # Global styles (Tailwind)
└── favicon.ico

package.json                        # Dependencies
tsconfig.json                       # TypeScript config
tailwind.config.js                  # Tailwind CSS config
next.config.js                      # Next.js config
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Persistence**: Browser localStorage

## 💾 Data Persistence

All data is stored locally in your browser - no backend required!
- **Notes**: Automatically saved
- **Date Range**: Selected dates persist
- **Theme**: Light/dark preference remembered

## 📱 Responsive Breakpoints

- **Mobile**: < 1024px - Stacked layout
- **Desktop**: >= 1024px - Side-by-side 3-column grid

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the .next folder
```

---

**Built for the Frontend Engineering Challenge**
