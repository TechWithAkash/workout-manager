# API Testing Guide

## Quick Start

Your FastAPI backend is running at: **http://127.0.0.1:8000**

Interactive API Documentation:

- **Swagger UI**: http://127.0.0.1:8000/docs
- **ReDoc**: http://127.0.0.1:8000/redoc

## Testing with cURL (PowerShell)

### 1. Health Check

```powershell
curl http://127.0.0.1:8000/
```

### 2. Register a User

```powershell
$body = @{
    username = "testuser"
    password = "testpass123"
} | ConvertTo-Json

curl -Method POST `
  -Uri "http://127.0.0.1:8000/auth/register" `
  -ContentType "application/json" `
  -Body $body
```

### 3. Login (Get Token)

```powershell
$body = @{
    username = "testuser"
    password = "testpass123"
}

$response = curl -Method POST `
  -Uri "http://127.0.0.1:8000/auth/token" `
  -ContentType "application/x-www-form-urlencoded" `
  -Body $body | ConvertFrom-Json

$token = $response.access_token
echo "Token: $token"
```

### 4. Create a Workout

```powershell
$workoutBody = @{
    name = "Morning Cardio"
    description = "30 min running and stretching"
} | ConvertTo-Json

curl -Method POST `
  -Uri "http://127.0.0.1:8000/workouts" `
  -Headers @{ "Authorization" = "Bearer $token" } `
  -ContentType "application/json" `
  -Body $workoutBody
```

### 5. Get All Workouts

```powershell
curl -Method GET `
  -Uri "http://127.0.0.1:8000/workouts" `
  -Headers @{ "Authorization" = "Bearer $token" }
```

### 6. Create a Routine

```powershell
$routineBody = @{
    name = "Weekly Plan"
    description = "My weekly workout routine"
} | ConvertTo-Json

curl -Method POST `
  -Uri "http://127.0.0.1:8000/routines" `
  -Headers @{ "Authorization" = "Bearer $token" } `
  -ContentType "application/json" `
  -Body $routineBody
```

### 7. Link Workout to Routine

```powershell
# Replace {routine_id} and {workout_id} with actual IDs
curl -Method POST `
  -Uri "http://127.0.0.1:8000/routines/1/workouts/1" `
  -Headers @{ "Authorization" = "Bearer $token" }
```

## Testing with JavaScript (Next.js)

### Setup API Client

```javascript
// lib/api.js
const API_BASE = "http://127.0.0.1:8000";

export async function registerUser(username, password) {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return response.json();
}

export async function loginUser(username, password) {
  const formData = new FormData();
  formData.append("username", username);
  formData.append("password", password);

  const response = await fetch(`${API_BASE}/auth/token`, {
    method: "POST",
    body: formData,
  });
  return response.json();
}

export async function getWorkouts(token) {
  const response = await fetch(`${API_BASE}/workouts`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function createWorkout(token, name, description) {
  const response = await fetch(`${API_BASE}/workouts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, description }),
  });
  return response.json();
}

export async function updateWorkout(token, id, name, description) {
  const response = await fetch(`${API_BASE}/workouts/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, description }),
  });
  return response.json();
}

export async function deleteWorkout(token, id) {
  const response = await fetch(`${API_BASE}/workouts/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function getRoutines(token) {
  const response = await fetch(`${API_BASE}/routines`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function createRoutine(token, name, description) {
  const response = await fetch(`${API_BASE}/routines`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, description }),
  });
  return response.json();
}

export async function linkWorkoutToRoutine(token, routineId, workoutId) {
  const response = await fetch(
    `${API_BASE}/routines/${routineId}/workouts/${workoutId}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.json();
}

export async function unlinkWorkoutFromRoutine(token, routineId, workoutId) {
  const response = await fetch(
    `${API_BASE}/routines/${routineId}/workouts/${workoutId}`,
    {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.json();
}
```

### Usage Example

```javascript
// Example: Complete workflow
async function testWorkflow() {
  try {
    // 1. Register
    await registerUser("john", "password123");

    // 2. Login
    const { access_token } = await loginUser("john", "password123");

    // 3. Create workouts
    const workout1 = await createWorkout(
      access_token,
      "Chest Day",
      "Bench press, flyes"
    );
    const workout2 = await createWorkout(
      access_token,
      "Leg Day",
      "Squats, lunges"
    );

    // 4. Create routine
    const routine = await createRoutine(
      access_token,
      "Upper Body",
      "Focus on chest and arms"
    );

    // 5. Link workout to routine
    await linkWorkoutToRoutine(access_token, routine.id, workout1.id);

    // 6. Get all workouts
    const workouts = await getWorkouts(access_token);
    console.log("All workouts:", workouts);

    // 7. Get all routines
    const routines = await getRoutines(access_token);
    console.log("All routines:", routines);
  } catch (error) {
    console.error("Error:", error);
  }
}
```

## Response Examples

### Successful Registration

```json
{
  "message": "User created successfully",
  "user": {
    "id": 1,
    "username": "testuser"
  }
}
```

### Successful Login

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### Workout Response

```json
{
  "id": 1,
  "user_id": 1,
  "name": "Morning Cardio",
  "description": "30 min running and stretching",
  "routines": []
}
```

### Routine with Workouts

```json
{
  "id": 1,
  "user_id": 1,
  "name": "Weekly Plan",
  "description": "My weekly workout routine",
  "workouts": [
    {
      "id": 1,
      "name": "Morning Cardio",
      "description": "30 min running"
    }
  ]
}
```

## Error Responses

### 401 Unauthorized

```json
{
  "detail": "Not authenticated"
}
```

### 404 Not Found

```json
{
  "detail": "Workout not found"
}
```

### 400 Bad Request

```json
{
  "detail": "Username already registered"
}
```

## Authentication Flow

1. **Register**: `POST /auth/register` → Create user account
2. **Login**: `POST /auth/token` → Get JWT token
3. **Use Token**: Include in Authorization header: `Bearer <token>`
4. **Token Expires**: After 30 minutes, login again

## Database Location

The SQLite database is created at: `fastapi-backend/api/workout_app.db`

You can view it with any SQLite browser tool.
front
