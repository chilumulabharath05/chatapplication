# ChatApp - Quick Setup Guide

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will automatically open at `http://localhost:5173`

### Step 3: Start Chatting!
- Click any conversation from the sidebar
- Type a message and press Enter
- Theme toggles with the sun/moon icon

---

## 📦 What You Get

✅ **8 Preloaded Conversations** with realistic message history  
✅ **Full Message History** stored in localStorage  
✅ **Dark Mode** with automatic persistence  
✅ **Search** conversations in real-time  
✅ **Responsive Design** - Works on all devices  
✅ **100% Frontend** - No server, database, or APIs needed  
✅ **Clean Code** - Well-organized React components  

---

## 🎯 Key Features at a Glance

| Feature | Details |
|---------|---------|
| **Messages** | Send, receive, timestamps, delivery status |
| **Contacts** | 8 preloaded with avatars, status, last messages |
| **Search** | Filter conversations by name in real-time |
| **Theme** | Light/dark mode toggle with localStorage save |
| **Mobile** | Fully responsive sidebar toggle for mobile |
| **Persistence** | All data saved using localStorage |

---

## 📂 Project Structure at a Glance

```
src/
├── components/     # React components (6 files)
├── styles/         # CSS files (7 files) - NO TAILWIND
├── hooks/          # Custom hooks (1 file)
├── data/           # Sample chat data (1 file)
├── App.jsx         # Main app component
└── main.jsx        # React entry point
```

---

## 🚀 Available Commands

```bash
# Start development server (auto-refresh)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎨 Customization Quick Tips

### Change Primary Color
Edit in `src/styles/App.css`:
```css
:root[data-theme="light"] {
  --color-primary: #0088cc;  /* Change this */
  --color-primary-dark: #0078b8;
  /* ... rest of variables */
}
```

### Add More Chats
Edit `src/data/chatsData.js`:
```javascript
export const initialChats = [
  // Add new chat objects here
  {
    id: 9,
    name: 'New Chat',
    avatar: '👤',
    // ... rest of properties
  }
];
```

### Modify Chat Layout
- Sidebar width: Edit `src/styles/Sidebar.css` (width: 320px)
- Chat header height: Edit `src/styles/ChatWindow.css` (height: 70px)
- Message padding: Edit `src/styles/Message.css`

---

## 💾 Data & Storage

### localStorage Keys
- `chats` - All conversation messages and metadata
- `darkMode` - Theme preference (true/false)

### Reset App Data
```javascript
// In browser console
localStorage.clear();
location.reload();
```

### Export Chat Data
```javascript
// In browser console
const chats = JSON.parse(localStorage.getItem('chats'));
console.log(JSON.stringify(chats, null, 2));
```

---

## 🔍 Debugging Tips

### Check Console
- Open DevTools (F12)
- Look for any errors in Console tab
- Check Network tab for any blocked resources

### Test Dark Mode
- Click theme toggle button
- Check `localStorage.getItem('darkMode')`
- Should be `true` or `false`

### Inspect Components
- Use React DevTools extension
- Check component props and state
- Verify localStorage Hook working

---

## ❌ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173 or let Vite use a different port
```

### Messages Not Saving
- Check if localStorage is enabled in browser
- Clear browser cache and reload
- Check localStorage in DevTools (Application > Storage)

### Styles Not Loading
- Hard refresh page (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache
- Check CSS files are in `src/styles/` folder

### Components Not Rendering
- Check browser console for errors
- Verify all imports use correct file paths
- Ensure all .jsx files use proper React syntax

---

## 📱 Testing on Mobile

### Using Local Network
```bash
# Your machine's IP (e.g., 192.168.1.100)
http://YOUR_IP:5173
```

### Using DevTools Mobile Emulation
- Open DevTools
- Click device toggle (Ctrl+Shift+M)
- Rotate device orientation
- Test responsive behavior

---

## 🎯 Next Steps

1. ✅ Get it running with `npm run dev`
2. 📝 Explore the code structure
3. 🎨 Try customizing colors/fonts
4. 👤 Add more sample chats
5. 🚀 Build and deploy

---

## 🏗️ Production Build

```bash
# Build optimized version
npm run build

# Output will be in 'dist/' folder
# Deploy dist/ to hosting (Vercel, Netlify, GitHub Pages, etc.)
```

---

## 📖 Learn More

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **localStorage API**: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

---

## ✨ Pro Tips

1. **Use React DevTools** - Install browser extension for better debugging
2. **Enable localStorage in DevTools** - Application tab shows all stored data
3. **Test with Lighthouse** - Check performance metrics
4. **Use dark mode extensively** - CSS variables make theming easy
5. **Responsive testing** - Always test at 375px, 768px, 1024px widths

---

**Happy coding! 🚀**

Questions? Check the README.md for more detailed documentation.
