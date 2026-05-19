# ChatApp - Quick Reference Card

## 🚀 Commands

```bash
# Install dependencies
npm install

# Start development (auto-reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Key Files Quick Lookup

| File | Purpose | Customize |
|------|---------|-----------|
| `src/App.jsx` | Root component, state | Chat selection logic |
| `src/styles/App.css` | Global theme, variables | Colors, fonts, theme |
| `src/data/chatsData.js` | Sample conversations | Add/edit sample chats |
| `src/components/*.jsx` | 6 React components | Component logic |
| `src/styles/*.css` | Component styling | Component appearance |
| `index.html` | HTML template | Page title, meta tags |
| `package.json` | Dependencies, scripts | Add new packages |

---

## 🎨 Colors & Theme

**Primary Blue**: `#0088cc`
**Secondary Green**: `#31a24c` (online status)
**Accent Red**: `#ff6b6b` (alerts)

Edit all colors in `src/styles/App.css`:
```css
:root[data-theme="light"] {
  --color-primary: #0088cc;  /* ← Change here */
}
```

---

## 🔑 localStorage Keys

| Key | Value | Type |
|-----|-------|------|
| `chats` | All conversations | JSON Array |
| `darkMode` | Theme preference | Boolean |

**Clear all data:**
```javascript
localStorage.clear()
location.reload()
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) { ... }

/* Tablet */
@media (max-width: 1023px) { ... }

/* Mobile Extra Small */
@media (max-width: 480px) { ... }
```

---

## 🧪 Browser DevTools Tips

**Check localStorage:**
- Open DevTools (F12)
- Application tab → Storage → localStorage
- See all saved data

**Check theme:**
```javascript
// In console
localStorage.getItem('darkMode')
```

**Check chats:**
```javascript
// In console
const chats = JSON.parse(localStorage.getItem('chats'))
console.log(chats)
```

**Clear everything:**
```javascript
// In console
localStorage.clear()
location.reload()
```

---

## 📊 Component Sizes

| Component | Lines | Props |
|-----------|-------|-------|
| Navbar | ~100 | 5 |
| Sidebar | ~30 | 4 |
| ChatListItem | ~50 | 3 |
| ChatWindow | ~90 | 2 |
| Message | ~60 | 2 |
| MessageInput | ~80 | 1 |

**Total: ~410 lines of React code**

---

## 🎯 Common Customizations

### Change Sidebar Width
**File**: `src/styles/Sidebar.css`
```css
.sidebar {
  width: 320px;  /* ← Change this */
}
```

### Change Primary Color
**File**: `src/styles/App.css`
```css
--color-primary: #0088cc;  /* ← Change this */
```

### Add Sample Chat
**File**: `src/data/chatsData.js`
```javascript
{
  id: 9,
  name: 'Your Name',
  avatar: '👤',
  isGroup: false,
  isOnline: true,
  // ... add more properties
}
```

### Change Theme Toggle
**File**: `src/components/Navbar.jsx`
- Line ~30: Theme toggle button
- Customize icon or placement

---

## 🚀 Deployment Checklist

- [ ] Run `npm run build`
- [ ] Check `dist/` folder created
- [ ] Test dark mode works
- [ ] Test messages send
- [ ] Test on mobile
- [ ] Push to GitHub
- [ ] Deploy to Vercel/Netlify
- [ ] Test live URL

---

## 📖 Documentation Files

| File | Purpose | Read Time |
|------|---------|-----------|
| **PROJECT_SUMMARY.md** | Overview & highlights | 10 min |
| **SETUP.md** | Quick start guide | 5 min |
| **README.md** | Complete documentation | 20 min |
| **ARCHITECTURE.md** | System design & flow | 15 min |
| **DEPLOYMENT.md** | Hosting instructions | 10 min |
| **QUICK_REFERENCE.md** | This file | 2 min |

---

## 🔗 Useful Links

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **localStorage API**: https://mdn.io/localStorage
- **Vercel Deploy**: https://vercel.com/docs
- **Netlify Deploy**: https://docs.netlify.com

---

## 💬 Quick Troubleshooting

| Issue | Fix |
|-------|-----|
| Port 5173 in use | Kill the process or let Vite use different port |
| Messages not saving | Check localStorage enabled, clear cache |
| Styles not loading | Hard refresh (Ctrl+Shift+R), check file paths |
| Build fails | Check Node.js 16+, delete node_modules, npm install |
| Dark mode not working | Check localStorage.setItem('darkMode') |

---

## 📱 Test Checklist

- [ ] Desktop view (1920x1080)
- [ ] Tablet view (768x1024)
- [ ] Mobile view (375x667)
- [ ] Message sending
- [ ] Search filtering
- [ ] Dark/light mode toggle
- [ ] Online status indicators
- [ ] Unread badges
- [ ] Auto-scroll
- [ ] localStorage persistence
- [ ] Responsive navbar

---

## 🎓 Component Data Flow

```
App (state)
  ├─ Navbar (search)
  ├─ Sidebar (chat list)
  │   └─ ChatListItem (individual chat)
  └─ ChatWindow (main chat)
      ├─ Messages (display)
      └─ MessageInput (user input)
```

**All data flows from App down via props**

---

## ⚡ Quick Performance Tips

```bash
# Check build size
npm run build

# Should be:
# - JS: ~150KB
# - CSS: ~30KB
# - HTML: ~5KB
```

---

## 🔐 Security Notes

⚠️ **This is a demo app**:
- No authentication
- No data encryption
- All data in localStorage (browser-accessible)
- No backend validation
- Don't use for sensitive data

---

## 📊 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift+Enter` | New line in message |
| `Ctrl+K` | Focus search (if implemented) |
| `Ctrl+Shift+R` | Hard refresh browser |

---

## 🎨 CSS Variables Reference

```css
/* Colors */
--color-primary: #0088cc
--color-primary-dark: #0078b8
--color-secondary: #31a24c
--color-accent: #ff6b6b

/* Backgrounds */
--bg-primary: #ffffff (light) / #1a1a1a (dark)
--bg-secondary: #f5f5f5 (light) / #2a2a2a (dark)

/* Text */
--text-primary: #000000 (light) / #ffffff (dark)
--text-secondary: #656565 (light) / #b0b0b0 (dark)

/* Shadows */
--shadow-light: 0 1px 3px rgba(...)
--shadow-medium: 0 4px 12px rgba(...)
```

---

## 🚀 Deployment Quick Links

- **Vercel**: https://vercel.com → Import GitHub repo
- **Netlify**: https://netlify.com → Drag & drop dist/
- **GitHub Pages**: Enable in Settings → Pages
- **Custom Domain**: Add domain in platform settings

---

## 📝 Common Code Snippets

### Add New Chat
```javascript
// In src/data/chatsData.js
{
  id: 9,
  name: 'Chat Name',
  avatar: '👤',
  isGroup: false,
  isOnline: true,
  lastMessage: 'Hello!',
  lastMessageTime: new Date(),
  unreadCount: 0,
  messages: []
}
```

### Change Theme Programmatically
```javascript
// In React component
document.documentElement.setAttribute('data-theme', 'dark')
localStorage.setItem('darkMode', 'true')
```

### Get All Messages
```javascript
// In console
const chats = JSON.parse(localStorage.getItem('chats'))
chats.forEach(chat => console.log(chat.name, chat.messages.length))
```

---

## ✅ Feature Checklist

- [x] Send messages
- [x] Search chats
- [x] Dark mode
- [x] Responsive design
- [x] Message history
- [x] Online status
- [x] Unread badges
- [x] Group chats
- [x] Timestamps
- [x] localStorage persistence

---

**Need more info? Read the full documentation files!** 📚
