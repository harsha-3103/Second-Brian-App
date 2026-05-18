# Second Brain

A personal content management app — save tweets, videos, links, and notes in one place, organize them with tags, and optionally share your entire collection with others via a public link.

---

## Features

- Save and manage tweets, YouTube videos, links, and documents
- Tag-based organization and filtering
- Shareable public brain — share your collection with anyone via a unique link
- Clean card-based dashboard UI
- User authentication with JWT

---

## Tech Stack

**Frontend** — React, TypeScript, Vite, Tailwind CSS, Context API

**Backend** — Node.js, Express.js, MongoDB, JWT

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)

### Clone the repo

```bash
git clone https://github.com/harsha-3103/Second-Brian-App.git
cd Second-Brian-App
```

### Backend setup

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
```

```bash
npm run dev
```

### Frontend setup

```bash
cd Frontend
npm install
npm run dev
```

Frontend → `http://localhost:5173`  
Backend → `http://localhost:3000`

---

## Folder Structure

```
Second-Brian-App/
├── Backend/
│   ├── src/
│   │   ├── db.ts
│   │   ├── index.ts
│   │   └── types/
│   ├── package.json
│   └── tsconfig.json
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
└── .gitignore
```

---
