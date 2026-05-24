# ChatApp - Modern Messaging Application

A beautiful, fully-functional chat application inspired by Telegram and WhatsApp, built entirely with React and vanilla CSS. No backend, database, or external APIs required - everything runs on the frontend with localStorage persistence.

## ✨ Features

### Core Messaging
- **Real-time Chat Interface** - Send and receive messages instantly
- **Multiple Conversations** - 8 preloaded chats with full message history
- **Message Timestamps** - Each message includes sent time
- **Delivery Status** - Double tick indicators for sent messages
- **Auto-scroll** - Automatically scrolls to the latest message
- **Message History** - All messages persist using localStorage

### User Interface
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile
- **Dark Mode Toggle** - Seamless light/dark theme switching
- **Modern Aesthetics** - Clean, professional design inspired by modern messaging apps
- **Smooth Animations** - Elegant transitions and micro-interactions
- **Online Status Indicators** - Visual indicators showing user availability
- **Unread Badges** - Shows count of unread messages per chat

### Chat Management
- **Contact Search** - Real-time search filtering through conversations
- **Chat List** - Organized sidebar with all conversations
- **Group Chats** - Support for group conversations with member names
- **Last Message Preview** - Quick glance at most recent message
- **Timestamp Display** - Shows when each conversation was last active

### Mobile Features
- **Mobile Sidebar Toggle** - Tap to open/close chat list on mobile
- **Touch Optimized** - Larger tap targets for mobile devices
- **Responsive Navigation** - Optimized navbar for all screen sizes
- **Fluid Layout** - Adapts gracefully from mobile to desktop

### Additional Features
- **Profile Settings Modal** - Popup for editing profile information
- **Empty States** - Helpful messaging when no chat is selected
- **Emoji Support** - Full emoji support in messages
- **localStorage Persistence** - Chat history saved locally
- **No Dependencies** - Only React and React DOM, no heavy libraries

## 📁 Project Structure

```
chatapp/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Sidebar.jsx         # Left chat list sidebar
│   │   ├── ChatListItem.jsx    # Individual chat item
│   │   ├── ChatWindow.jsx      # Main chat area
│   │   ├── Message.jsx         # Individual message
│   │   └── MessageInput.jsx    # Message input area
│   ├── styles/
│   │   ├── App.css             # Global styles & theme
│   │   ├── Navbar.css
│   │   ├── Sidebar.css
│   │   ├── ChatListItem.css
│   │   ├── ChatWindow.css
│   │   ├── Message.css
│   │   └── MessageInput.css
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom localStorage hook
│   ├── data/
│   │   └── chatsData.js        # Preloaded chat data
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # React entry point
├── index.html                  # HTML template
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies & scripts
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
```bash
cd chatapp
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open in browser**
- The app will automatically open at `http://localhost:5173`
- If not, navigate there manually

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Fast build tool
- **CSS3** - Styling (no frameworks)
- **localStorage** - Client-side persistence
- **React Hooks** - State management

## ⚙️ Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome Android

## Live
https://chatapplication-omega.vercel.app/
