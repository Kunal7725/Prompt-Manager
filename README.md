# Prompt Manager

A modern, production-ready React application for creating, managing, and organizing AI prompts with a beautiful purple and gold color scheme.

## Features

- ✨ **Create & Save Prompts**: Large textarea with category selection and validation
- 📋 **Copy to Clipboard**: Fixed clipboard functionality that works across all browsers
- 🎨 **Category-Based Suggestions**: Pre-written prompt templates for different categories
- 💾 **Local Storage**: All data persists locally with no backend required
- 🌙 **Dark/Light Mode**: Theme toggle with persistent preference
- 📱 **Responsive Design**: Mobile-first approach with Tailwind CSS
- 🎭 **Smooth Animations**: Framer Motion animations throughout
- 📄 **PDF Export**: Export saved prompts to PDF with jsPDF
- 🔍 **Search & Filter**: Find prompts by content or category
- ⌨️ **Keyboard Shortcuts**: Ctrl+S to save, Ctrl+C to copy

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework with purple/gold theme
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **jsPDF** - PDF generation for exports
- **Local Storage** - Data persistence without backend

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment to Vercel, Netlify, or any static hosting service.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation with theme toggle
│   ├── PromptCard.jsx  # Individual prompt display
│   ├── CategorySelector.jsx # Dropdown for categories
│   ├── CopyButton.jsx  # Copy to clipboard functionality
│   └── ThemeToggle.jsx # Dark/light mode switcher
├── pages/              # Main application pages
│   ├── Home.jsx        # Prompt creation interface
│   ├── Suggestions.jsx # Category-based templates
│   └── SavedPrompts.jsx # Saved prompts management
├── data/               # Static data and configurations
│   └── categories.js   # Categories and suggestion templates
├── hooks/              # Custom React hooks
│   └── useLocalStorage.js # localStorage operations
├── context/            # React context providers
│   └── ThemeContext.jsx # Theme management
├── utils/              # Utility functions
│   └── helpers.js      # Helper functions including clipboard
├── App.jsx             # Main app component with routing
└── main.jsx           # React entry point
```

## Key Features Explained

### Fixed Clipboard Functionality
The copy button now works reliably across all browsers using both modern Clipboard API and fallback methods.

### Purple & Gold Color Scheme
- Primary colors: Various shades of purple (#a855f7, #9333ea, etc.)
- Accent colors: Gold/amber shades (#f59e0b, #d97706, etc.)
- Configured in `tailwind.config.js` with custom color palette

### PDF Export
Export your saved prompts to a professionally formatted PDF with:
- Organized layout with categories
- Creation dates
- Proper typography and spacing
- Purple/gold branding

### Local Storage Management
- Automatic saving and loading
- Data validation and error handling
- Graceful handling of storage limits
- Persistent theme preferences

## Usage

1. **Create Prompts**: Use the home page to write and categorize new prompts
2. **Browse Suggestions**: Explore pre-made templates by category
3. **Manage Collection**: View, search, filter, and export your saved prompts
4. **Copy & Use**: One-click copying to clipboard for any prompt

## Browser Support

- Chrome/Edge 66+
- Firefox 63+
- Safari 13.1+
- Mobile browsers with modern JavaScript support

## License

MIT License - feel free to use this project for personal or commercial purposes.