# Polling System 🎯🗳️

A lightweight real-time polling system built with Node.js, Socket.IO, and React + Vite.

**Live Demo:**

- **Frontend:** https://polling-system-intervue-tau.vercel.app/ 🚀
- **Backend:** https://polling-system-intervu.onrender.com 🔗

**Features**

- **Create & Join Polls:** Teachers create polls; students join and respond instantly. ✅
- **Real-time Updates:** Uses Socket.IO for live results and teacher-student interactions. ⚡
- **Poll History:** View past polls and results. 📚
- **Simple UI:** Built with React and Vite for fast development. 🎨

**Quick Start (Development)**

1. Backend

   - Open a terminal, then:

   ```bash
   cd backend
   npm install
   npm start
   ```

   - The backend will typically run on `http://localhost:3000` (or as defined in the project).

2. Frontend

   - Open another terminal, then:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   - The frontend runs via Vite, usually at `http://localhost:5173` (check terminal output).

**Notes**

- If you run the frontend in production, it is already deployed at the demo URL above. Use the backend demo URL in `src/socket.js` if you want to connect to the hosted backend:

  - `frontend/src/socket.js` currently uses: `https://polling-system-intervu.onrender.com`

- To connect to a local backend, update `frontend/src/socket.js` to point at your local server (e.g., `http://localhost:3000`).

**Project Structure (high-level)**

- `backend/` — Node.js server, Socket.IO handlers, poll management logic. 🖥️
- `frontend/` — React + Vite app, UI components, Socket.IO client. 🎧

**Built With**

- Node.js
- Socket.IO
- React
- Vite

**Contributing**

- Feel free to submit issues or pull requests. For local development, follow the Quick Start steps.

**License**

This project is provided as-is. Add a license file if needed. 📝

---

Made with ❤️ and a sprinkle of emojis ✨
