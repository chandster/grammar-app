# Grammar App

A simple web application for checking and generating text, built with React + TypeScript on the frontend and FastAPI on the backend.

## Prerequisites

- Node.js (v18+)
- npm
- Python 3.10+
- pip

## Project Structure

```
grammar-app/
├── frontend/          # React + TypeScript + Tailwind CSS (Vite)
├── backend/           # FastAPI Python backend
├── README.md          # This file (developer setup)
└── USERGUIDE.md       # End-user documentation
```

## Setup

### .env File
Create and fill in the project root directory.

For example:
```
WEB_APP_URL="http://localhost:5173"
WEB_APP_PORT=5173
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The backend runs on `http://localhost:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `WEB_APP_URL`.

## Running Tests

### E2E Tests (Playwright)

Make sure both the backend and frontend dev server are running, then:

```bash
cd frontend
npx playwright install          # install browsers (first time only)
npx playwright test
```

To run with the UI:

```bash
npx playwright test --ui
```

## API

### `GET /check`

- **Query param:** `text` (string, required, min length 1)
- **Response:** `{"result": "<mock text>"}` (text of similar word count)
- **Error:** `422` if `text` is missing or undefined
