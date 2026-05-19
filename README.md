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

## 💻 Usage

### Sending Messages
1. Click on a conversation from the sidebar
2. Type your message in the input field
3. Press `Enter` or click the send button
4. Message appears immediately with timestamp

### Searching Chats
1. Use the search bar at the top
2. Type contact name to filter conversations
3. Results update in real-time

### Switching Themes
1. Click the theme toggle button (sun/moon icon) in the navbar
2. Theme preferences are saved automatically

### Accessing Profile Settings
1. Click the profile icon in the navbar
2. Edit your name, status, and bio
3. Click Save to apply changes

### Mobile Navigation
1. Click the menu icon (≡) on mobile to open sidebar
2. Click a chat to select it
3. Sidebar closes automatically after selection

## 🎨 Design Highlights

### Color Scheme
- **Primary Blue**: `#0088cc` - Main brand color
- **Secondary Green**: `#31a24c` - Online status indicator
- **Accent Red**: `#ff6b6b` - Attention/alerts
- **Light/Dark Backgrounds** - Automatic theme switching

### Typography
- **System fonts** - Uses native system font stack for optimal performance
- **Semantic sizing** - Responsive font sizes that scale with screen size

### Animations
- **Message slide-in** - Smooth animation as messages appear
- **Hover effects** - Interactive feedback on buttons and items
- **Theme transitions** - Smooth dark mode toggle
- **Online indicator pulse** - Subtle animation for online status

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+ - Full sidebar + chat + profile
- **Tablet**: 769px-1023px - Optimized layout
- **Mobile**: ≤768px - Collapsible sidebar, optimized touch

## 💾 Data Persistence

All data is stored in browser's localStorage:
- Chat history persists across sessions
- Theme preference is remembered
- Message history maintained per conversation

Clear localStorage to reset the app:
```javascript
localStorage.clear()
```

## 🔒 Privacy & Security

- **No backend**: All data stays on your device
- **No tracking**: No analytics or external services
- **Open source logic**: Review the code anytime
- **localStorage only**: Data cleared when browser storage is cleared

## 🎯 Preloaded Chats

The app comes with 8 sample conversations:

1. **Alex Johnson** - Professional colleague chat
2. **Sarah Williams** - Design-related messages
3. **John Smith** - Project discussion
4. **Emma Watson** - Conference planning
5. **Team Project** - Group team discussion
6. **College Friends** - Friend group chat
7. **Family Group** - Family conversation
8. **Tech Community** - Tech enthusiast community

Each chat includes realistic message history and timestamps.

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

## 📝 Component Documentation

### App.jsx
Main application component managing global state, theme, and chat selection.

### Navbar.jsx
Top navigation with logo, search, dark mode toggle, and profile access.

### Sidebar.jsx
Left sidebar displaying all conversations with filtering support.

### ChatWindow.jsx
Main chat area displaying messages and message input.

### Message.jsx
Individual message component with sender info, timestamp, and delivery status.

### MessageInput.jsx
Input area with file attachment and emoji buttons.

## 🐛 Known Limitations

- No automatic replies from other users
- No actual network connectivity (frontend only)
- No user authentication
- No message editing or deletion
- No file uploads (UI only)

## 🚀 Future Enhancement Ideas

- Message reactions (emoji reactions)
- Typing indicator simulation
- Message deletion/editing
- Pin important messages
- Voice message UI
- Call history
- Sticker pack support
- Custom themes

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 About

Created as a portfolio project demonstrating:
- React functional components and hooks
- Complex state management
- Responsive CSS design
- Component architecture
- localStorage API usage
- Modern UI/UX principles

## 🙏 Acknowledgments

Design inspiration from:
- Telegram
- WhatsApp
- Signal
- Modern messaging apps

## 📞 Support

For questions or issues:
1. Check the code comments
2. Review the file structure
3. Inspect component props
4. Check browser console for errors

---

**Enjoy using ChatApp! 🎉**
