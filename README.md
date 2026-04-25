# ARMRAP Platform

ARMRAP is an online course selling platform with a React (Vite) frontend, FastAPI backend, and Supabase integration.

## Project Structure

- `/frontend`: React application built with Vite and Tailwind CSS.
- `/backend`: Python FastAPI application providing a REST backend.

## Run Instructions

### 1. Start Backend (FastAPI)

Open a terminal, navigate into the `/backend` folder, and start the development server:

```bash
cd backend
python -m venv venv
# On Windows: venv\Scripts\activate
# On mac/Linux: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend API will run on http://localhost:8000.

### 2. Start Frontend (React + Vite)

Open a second terminal, navigate into the `/frontend` folder, install dependencies, and start the development server:

```bash
cd frontend
npm install
npm run dev
```

The application will run on http://localhost:5173.
