# Mini Zendesk

A simplified ticketing system connected to a Django REST Framework backend and a React frontend.

## Project Structure
- `backend/`: Django project (Django 5.0, DRF)
- `frontend/`: React project (Vite, TailwindCSS)

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL (optional, defaults to SQLite for dev)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python3 manage.py migrate
   ```

5. (Optional) Seed the database with sample users:
   ```bash
   python3 manage.py seed_users
   ```

6. Start the development server:
   ```bash
   python3 manage.py runserver
   ```
   The API will be available at http://localhost:8000.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm run dev
   ```
   The app will be available at http://localhost:5173.

## Features
- **Auth**: JWT Authentication with Role-Based Access Control (Requester, Agent, Admin).
- **Tickets**: Create, view, update, and delete tickets.
- **Comments**: Threaded conversations with support for Internal Notes.
- **Filtering**: Agents can filter tickets by status and priority.

## API Documentation
Once the backend is running, visit:
- Swagger UI: http://localhost:8000/api/docs/
- Schema: http://localhost:8000/api/schema/

### Running Tests
To run the automated test suite and verify permissions/business rules:
1. Navigate to the backend: `cd backend`
2. Run pytest: `pytest`
