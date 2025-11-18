# Workout Management API

A FastAPI backend for managing workouts and routines with user authentication.

## Features

- **User Authentication**: JWT-based authentication with secure password hashing
- **Workout Management**: Create, read, update, and delete workouts
- **Routine Management**: Create, read, update, and delete routines
- **Many-to-Many Relationships**: Link workouts to routines and vice versa
- **User Isolation**: Each user can only access their own data

## Setup Instructions

### 1. Create a virtual environment
```bash
python -m venv venv
venv\Scripts\activate  # On Windows
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure environment variables
```bash
# Copy the example file
copy .env.example .env

# Generate a secret key
python -c "import secrets; print(secrets.token_hex(32))"

# Update .env with your generated secret key
```

### 4. Run the application
```bash
cd api
fastapi dev main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/token` - Login and get access token

### Workouts
- `GET /workouts/` - Get all workouts for current user
- `GET /workouts/{workout_id}` - Get specific workout with routines
- `POST /workouts/` - Create a new workout
- `PUT /workouts/{workout_id}` - Update a workout
- `DELETE /workouts/{workout_id}` - Delete a workout
- `POST /workouts/{workout_id}/routines/{routine_id}` - Add routine to workout
- `DELETE /workouts/{workout_id}/routines/{routine_id}` - Remove routine from workout

### Routines
- `GET /routines/` - Get all routines for current user
- `GET /routines/{routine_id}` - Get specific routine with workouts
- `POST /routines/` - Create a new routine
- `PUT /routines/{routine_id}` - Update a routine
- `DELETE /routines/{routine_id}` - Delete a routine
- `POST /routines/{routine_id}/workouts/{workout_id}` - Add workout to routine
- `DELETE /routines/{routine_id}/workouts/{workout_id}` - Remove workout from routine

## Database

SQLite database (`workout_app.db`) is automatically created on first run.

## CORS Configuration

Currently configured for Next.js frontend at `http://localhost:3000`. Modify in `main.py` if needed.

## Integration with Next.js Frontend

This API is ready for integration with a Next.js frontend. All endpoints support CORS for `http://localhost:3000`.

### Example Usage

1. Register a user
2. Login to get access token
3. Use token in Authorization header: `Bearer <token>`
4. Create workouts and routines
5. Link them together as needed
