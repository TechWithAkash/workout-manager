# 🚀 Quick Setup Guide

## Step-by-Step Instructions

### ✅ Step 1: Backend Setup (5 minutes)

1. **Open Terminal 1** and navigate to backend:

```bash
cd fastapi-backend
```

2. **Install Python dependencies** (if not already done):

```bash
pip install -r requirements.txt
```

3. **Verify .env file exists** with MongoDB connection:

```bash
# Check if .env has your MongoDB URL
cat .env  # macOS/Linux
type .env  # Windows
```

4. **Start the backend**:

```bash
cd api
fastapi dev main.py
```

✅ **Backend running at:** http://localhost:8000
📚 **API Docs at:** http://localhost:8000/docs

---

### ✅ Step 2: Frontend Setup (3 minutes)

1. **Open Terminal 2** and navigate to frontend:

```bash
cd frontend
```

2. **Install Node dependencies** (if not already done):

```bash
npm install
```

3. **Verify .env.local file exists**:

```bash
# Check if .env.local exists
cat .env.local  # macOS/Linux
type .env.local  # Windows
```

Should contain:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. **Start the frontend**:

```bash
npm run dev
```

✅ **Frontend running at:** http://localhost:3000

---

### ✅ Step 3: Test the Application (2 minutes)

1. **Open browser** and go to: http://localhost:3000

2. **Register a new account:**

   - Click "Register here"
   - Username: `testuser`
   - Password: `testpass123`
   - Click "Create Account"

3. **Login:**

   - Enter your credentials
   - Click "Sign In"

4. **Test features:**
   - Create a workout
   - Create a routine
   - Edit and delete items

---

## 🎉 You're Done!

### Quick Reference

| Service     | URL                        | Purpose        |
| ----------- | -------------------------- | -------------- |
| Frontend    | http://localhost:3000      | User interface |
| Backend API | http://localhost:8000      | REST API       |
| API Docs    | http://localhost:8000/docs | Swagger UI     |
| MongoDB     | Cloud Atlas                | Database       |

### Common Commands

**Backend:**

```bash
# Start backend
cd fastapi-backend/api && fastapi dev main.py

# Stop backend
Ctrl + C
```

**Frontend:**

```bash
# Start frontend
cd frontend && npm run dev

# Stop frontend
Ctrl + C

# Build for production
npm run build
```

---

## 🐛 Quick Fixes

### Backend not starting?

```bash
# Make sure you're in the right directory
cd fastapi-backend/api

# Check if virtual environment is activated
# (venv) should appear in terminal

# Reinstall dependencies
pip install -r ../requirements.txt
```

### Frontend not starting?

```bash
# Delete node_modules and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Can't login?

1. Clear browser localStorage (F12 > Application > Local Storage > Clear)
2. Make sure both servers are running
3. Check browser console for errors

---

## 📝 Next Steps

1. ✅ Explore the API documentation at http://localhost:8000/docs
2. ✅ Create your first workout
3. ✅ Organize workouts into routines
4. ✅ Check the main README.md for advanced features

---

**Need help?** Check the main [README.md](README.md) for detailed documentation!
