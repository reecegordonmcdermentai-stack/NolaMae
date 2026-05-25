# 👶 NolaMae - Baby Feed & Nappy Time Tracker

A shared, real-time baby care tracking application built with modern web technologies. Track feeding times, nappy changes, and other important milestones without requiring login credentials or data sharing. Perfect for caregivers who need a simple, shared view of baby's daily activities.

![TypeScript](https://img.shields.io/badge/TypeScript-96.8%25-3178C6?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-2.6%25-563D7C?style=flat-square)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Replit-blueviolet?style=flat-square)](https://replit.com/@reecehappydays/NolaMae)

---

## 🌟 Features

- **No Login Required** - Share a link and start tracking immediately
- **Real-Time Updates** - WebSocket-powered live synchronization across all viewers
- **Feed Tracking** - Record feeding times, amounts, and types
- **Nappy Changes** - Log wet and soiled nappy changes
- **Shared View** - Multiple caregivers can view the same dashboard
- **Privacy First** - Data stays local, no account or data sharing needed
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Dark Mode** - Built-in theme support with Radix UI

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Accessible component library
- **React Hook Form** - Form state management
- **TanStack Query** - Data fetching & caching
- **Framer Motion** - Smooth animations
- **Wouter** - Lightweight routing

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **WebSocket (ws)** - Real-time communication
- **Passport.js** - Authentication (optional)
- **Drizzle ORM** - Database toolkit
- **PostgreSQL** - Database

### Build & Development
- **Vite** - Lightning-fast build tool
- **esbuild** - JavaScript bundler
- **TypeScript** - Static type checking
- **TSX** - TypeScript executor

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/reecegordonmcdermentai-stack/NolaMae.git
   cd NolaMae
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   DATABASE_URL=postgresql://user:password@localhost:5432/nolaMae
   ```

4. **Push database schema**
   ```bash
   npm run db:push
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

---

## 📝 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Type checking
npm run check

# Build for production
npm run build

# Start production server
npm start

# Push database changes
npm run db:push
```

---

## 📁 Project Structure

```
NolaMae/
├── server/              # Express backend
│   └── index.ts        # Server entry point
├── client/             # React frontend
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   └── App.tsx         # Main app component
├── script/             # Build scripts
├── dist/               # Production build output
├── package.json        # Dependencies & scripts
└── tsconfig.json       # TypeScript configuration
```

---

## 🎯 Usage

1. **Open the shared link** - Multiple people can access the same tracker
2. **Add a feed entry** - Click "Log Feed" and enter details
3. **Add a nappy change** - Click "Log Nappy Change" 
4. **View history** - See all entries in chronological order
5. **Export data** - Download tracking records (if enabled)

---

## 🔒 Privacy & Security

- **No User Accounts** - No email, password, or personal data collection
- **No Authentication Required** - Direct shared access
- **Local Storage** - Data stored securely without third-party tracking
- **WebSocket Encryption** - Real-time updates over secure connections
- **Open Source** - Full code transparency

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📋 Roadmap

- [ ] Milestone tracking (first smile, first laugh, etc.)
- [ ] Growth chart tracking (weight, height)
- [ ] Medication reminders
- [ ] Photo memories
- [ ] Custom notifications
- [ ] PDF report generation
- [ ] Mobile app (React Native)

---

## 🐛 Bug Reports

Found a bug? Please open an [issue](https://github.com/reecegordonmcdermentai-stack/NolaMae/issues) with:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)

---

## 📞 Support

For questions or support, please open a [GitHub Discussion](https://github.com/reecegordonmcdermentai-stack/NolaMae/discussions) or check the [project homepage](https://replit.com/@reecehappydays/NolaMae).

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Radix UI](https://www.radix-ui.com/) - Accessible component primitives
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [React](https://react.dev/) - UI library
- [Express.js](https://expressjs.com/) - Web framework

---

## 🌐 Live Demo

Check out the live application: [NolaMae on Replit](https://replit.com/@reecehappydays/NolaMae)

---

Made with ❤️ for caregivers everywhere
