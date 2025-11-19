# Full-Stack Todo Assessment

This is a Full-Stack application built to demonstrate Python (FastAPI) and React integration.

## Features
- Create, Read, Update, and Delete (CRUD) Todos.
- Data is persisted in a backend SQLite database.
- Clean, responsive UI.

## Technology Stack
- **Backend:** Python, FastAPI, SQLite
- **Frontend:** React, Vite

## Setup Instructions

### 1. Start the Backend
1. Navigate to `/backend`
2. Activate virtual environment: `venv\Scripts\activate`
3. Run server: `uvicorn main:app --reload`
4. API will run at: http://127.0.0.1:8000

### 2. Start the Frontend
1. Open a new terminal and navigate to `/frontend`
2. Install dependencies: `npm install`
3. Run client: `npm run dev`
4. App will run at: http://localhost:5173