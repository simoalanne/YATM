# YATM - Yet Another Time Manager

> *Because the world definitely needed another TODO app.*

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite)
![MUI](https://img.shields.io/badge/MUI-6.1-007FFF?logo=mui)
![Express](https://img.shields.io/badge/Express-5.2-000000?logo=express)

## What is this?

This is my first React project. Yes, it's a time tracker / TODO app. Yes, every developer has one of these in their portfolio. No, it doesnt offer anything new.

## Screenshots
![tasks](./screenshots/tasks.png)
**Tasks page**
![chart](./screenshots/chart.png)
**Statistics page**
![about and settings](./screenshots/about-and-settings.png)
**About page + settings**


## Features

- **Tasks** — Add, edit, delete, and reorder tasks. Tag them. Filter them. The usual.
- **Time Tracking** — Track how long you spend on tasks with activity intervals
- **Statistics** — Pretty charts showing where your time went. Yes you would have to actually use this app for a long time to see that they work as expected
- **Tags** — Organize tasks with tags and filter by them
- **Themes** — Light/dark mode, because it's 2025 and that's mandatory now
- **Alternative Mode** — Only one task can be active at a time (for those who can't multitask)
- **Language support** - Only in Finnish because I didn't bother adding i18n and cause no English support in that case is definitely a great choise.

- For backend single server.ts file is good enough. First version of backend was not implemented by me, and as that version was so terrible, I had to quickly write my own version.

## Tech Stack

### Frontend
> *When theres a problem what better way to solve it than adding a new package...*

- React 18 + Vite
- Material UI (MUI) for components
- Recharts & MUI X-Charts for statistics
- Framer Motion for animations
- React Router for navigation
- Axios for API calls
- Day.js for date handling

### Backend
- Express.js
- LowDB (JSON file database, because not everything needs PostgreSQL)

## Getting Started

### Prerequisites
- Node.js

### Installation

1. Clone the repo
```bash
git clone https://github.com/yourusername/YATM.git
cd YATM
```

2. Install dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

3. Run the app
```bash
# Start the backend (from /backend)
npm start

# Start the frontend (from /frontend)
npm run dev
```

4. Open http://localhost:5173 and pretend to be productive

## Project Structure

```
YATM/
├── backend/
│   ├── server.ts      # Express server
│   ├── db.json        # "Database"
│   └── package.json
└── frontend/
    └── src/
        ├── App.jsx           # Main app component
        ├── Tasks.jsx         # Task management view
        ├── Statistics.jsx    # Statistics view
        ├── About.jsx         # About page
        ├── Settings.jsx      # Settings
        └── util/             # Helper functions
```

## Future improvements

Forget about it. now kindly back away and go see my other projects that actually do something meaningful.
