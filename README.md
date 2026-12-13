# AI Resume Builder

An AI powered resume builder designed to help users create, manage, and preview ATS friendly resumes. The application uses a React and Vite frontend with an Express and MongoDB backend, and integrates Groq for AI assisted resume features.

## Features

- Account registration and login
- Create, edit, preview, and manage resumes
- AI assisted resume content tools
- Resume export and print friendly preview
- Premium plan and enquiry interfaces

## Tech stack

- Frontend: React, Vite, Tailwind CSS, Axios
- Backend: Node.js, Express, Mongoose, JWT
- AI: Groq API
- Database: MongoDB

## Requirements

- Node.js 18 or later
- A MongoDB database
- A Groq API key for AI features

## Run locally

1. Clone the repository.
2. Configure the backend environment:

   ```powershell
   Copy-Item backend/.env.example backend/.env
   ```

   Set `MONGO_URI`, `JWT_SECRET`, and `GROQ_API_KEY` in `backend/.env`.
3. Install and start the backend:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```
4. In a second terminal, install and start the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

The Vite development server runs at `http://localhost:5173`. Set `VITE_API_URL` in `frontend/.env` if your API is hosted somewhere other than the frontend's configured default (`http://localhost:6000`). The backend defaults to port `5000`; set `PORT` in `backend/.env` if needed. Keep secrets in local environment files and never commit them.

## Configuration

`backend/.env.example` documents the backend variables. Create a separate `frontend/.env` only when you need to override `VITE_API_URL`. Frontend variables prefixed with `VITE_` are included in browser code, so do not put secrets there.

## License

No license has been specified yet.
