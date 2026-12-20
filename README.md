# MERN Stack Development Environment

A clean, beginner-friendly MERN stack starter template with React (Vite), Tailwind CSS, Express.js, MongoDB (Mongoose), and Docker Compose.

## Project Structure

```text
├── client/          # React + Vite + Tailwind CSS frontend
├── server/          # Express + Mongoose backend API
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Quick Start

### 1. Environment Setup

Copy `.env.example` to `.env` and adjust values if needed:

```bash
cp .env.example .env
```

### 2. Run Locally (without Docker)

Start the backend:

```bash
cd server
npm install
npm run dev
```

Start the frontend:

```bash
cd client
npm install
npm run dev
```

### 3. Run with Docker Compose

```bash
docker compose up --build
```

## Available Scripts

### Backend (`server/`)
- `npm start`: Run production server
- `npm run dev`: Run development server with watch mode
- `npm test`: Run Jest unit tests
- `npm run lint`: Run ESLint

### Frontend (`client/`)
- `npm run dev`: Start Vite dev server
- `npm run build`: Build for production
- `npm run lint`: Run ESLint
