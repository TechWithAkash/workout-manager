# Workout Manager - Full Stack Application

A modern, full-stack workout management application built with **FastAPI** (Python) and **Next.js** (React), using **MongoDB** as the database.

## 🚀 Features

### Backend (FastAPI + MongoDB)

- ✅ RESTful API with FastAPI
- ✅ MongoDB with Motor (async driver)
- ✅ JWT Authentication
- ✅ Password hashing with bcrypt
- ✅ CORS enabled for frontend integration
- ✅ Auto-generated API documentation (Swagger/OpenAPI)
- ✅ Pydantic models for data validation

### Frontend (Next.js + React)

- ✅ Modern React with Next.js 15 App Router
- ✅ Responsive design with Tailwind CSS
- ✅ Protected routes with authentication
- ✅ Real-time form validation
- ✅ Beautiful gradient UI
- ✅ Modal dialogs for forms
- ✅ Toast notifications for errors

### Core Functionality

- 👤 User registration and authentication
- 💪 Create, read, update, delete workouts
- 📋 Create, read, update, delete routines
- 🔗 Associate workouts with routines
- 🎯 User-specific data isolation

## 📋 Prerequisites

- Python 3.10+
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Git

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd nextjs+fastapi
```

### 2. Backend Setup (FastAPI)

```bash
# Navigate to backend directory
cd fastapi-backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
```

Create `.env` file in `fastapi-backend/` directory:

```env
# Authentication Configuration
AUTH_SECRET=your-secret-key-here-change-this-in-production-min-32-characters
AUTH_ALGORITHM=HS256

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000

# MongoDB Configuration
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
DATABASE_NAME=workout_app
```

**Important:** Replace the MongoDB connection string with your own from MongoDB Atlas!

```bash
# Start the backend server
cd api
fastapi dev main.py
```

Backend will run on: **http://localhost:8000**
API Documentation: **http://localhost:8000/docs**

### 3. Frontend Setup (Next.js)

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file
```

Create `.env.local` file in `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

```bash
# Start the frontend server
npm run dev
```

Frontend will run on: **http://localhost:3000**

## 📁 Project Structure

```
nextjs+fastapi/
├── fastapi-backend/          # Backend API
│   ├── api/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI app entry point
│   │   ├── database.py      # MongoDB connection
│   │   ├── models.py        # Pydantic models
│   │   ├── dependency.py    # Auth dependencies
│   │   └── routers/
│   │       ├── auth.py      # Auth endpoints
│   │       ├── workouts.py  # Workout endpoints
│   │       └── routines.py  # Routine endpoints
│   ├── .env                 # Environment variables
│   ├── requirements.txt     # Python dependencies
│   └── README.md
│
└── frontend/                 # Frontend application
    ├── app/
    │   ├── layout.js        # Root layout
    │   ├── page.js          # Home page
    │   ├── login/
    │   ├── register/
    │   └── dashboard/
    │       ├── layout.js    # Dashboard layout
    │       ├── page.js      # Dashboard home
    │       ├── workouts/    # Workouts management
    │       └── routines/    # Routines management
    ├── contexts/
    │   └── AuthContext.js   # Authentication context
    ├── lib/
    │   └── api.js           # API client
    ├── .env.local           # Environment variables
    ├── package.json
    └── README.md
```

## 🔌 API Endpoints

### Authentication

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| POST   | `/auth/register` | Register new user        |
| POST   | `/auth/token`    | Login user (returns JWT) |

### Workouts

| Method | Endpoint         | Description           | Auth Required |
| ------ | ---------------- | --------------------- | ------------- |
| GET    | `/workouts/`     | Get all user workouts | ✅            |
| GET    | `/workouts/{id}` | Get workout by ID     | ✅            |
| POST   | `/workouts/`     | Create new workout    | ✅            |
| PUT    | `/workouts/{id}` | Update workout        | ✅            |
| DELETE | `/workouts/{id}` | Delete workout        | ✅            |

### Routines

| Method | Endpoint         | Description           | Auth Required |
| ------ | ---------------- | --------------------- | ------------- |
| GET    | `/routines/`     | Get all user routines | ✅            |
| GET    | `/routines/{id}` | Get routine by ID     | ✅            |
| POST   | `/routines/`     | Create new routine    | ✅            |
| PUT    | `/routines/{id}` | Update routine        | ✅            |
| DELETE | `/routines/{id}` | Delete routine        | ✅            |

## 🎯 Usage Guide

### 1. Register a New Account

1. Navigate to http://localhost:3000
2. Click "Register here"
3. Enter username and password
4. Click "Create Account"

### 2. Login

1. Enter your credentials on the login page
2. Click "Sign In"
3. You'll be redirected to the dashboard

### 3. Create a Workout

1. Click "Workouts" in the navigation
2. Click "+ New Workout"
3. Enter workout name and description
4. Click "Create"

### 4. Create a Routine

1. Click "Routines" in the navigation
2. Click "+ New Routine"
3. Enter routine name and description
4. Click "Create"

### 5. Manage Your Data

- **Edit**: Click the "Edit" button on any card
- **Delete**: Click the "Delete" button (confirmation required)

## 🗄️ Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  username: String (unique),
  hashed_password: String,
  created_at: DateTime
}
```

### Workouts Collection

```javascript
{
  _id: ObjectId,
  user_id: String (ref: Users),
  name: String,
  description: String,
  routine_ids: Array<String>,
  created_at: DateTime,
  updated_at: DateTime
}
```

### Routines Collection

```javascript
{
  _id: ObjectId,
  user_id: String (ref: Users),
  name: String,
  description: String,
  workout_ids: Array<String>,
  created_at: DateTime,
  updated_at: DateTime
}
```

## 🔧 Tech Stack

### Backend

- **FastAPI** - Modern, fast web framework for Python
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation
- **python-jose** - JWT token handling
- **passlib** - Password hashing
- **python-dotenv** - Environment variables

### Frontend

- **Next.js 15** - React framework
- **React 19** - UI library
- **Tailwind CSS** - Utility-first CSS
- **Context API** - State management

### Database

- **MongoDB Atlas** - Cloud-hosted MongoDB

## 🚨 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**

```
Error: MongoServerError: Authentication failed
```

**Solution:** Check your MongoDB connection string in `.env` file

**Import Error:**

```
ModuleNotFoundError: No module named 'motor'
```

**Solution:** Make sure virtual environment is activated and run `pip install -r requirements.txt`

### Frontend Issues

**API Connection Error:**

```
Failed to fetch
```

**Solution:**

1. Ensure backend is running on http://localhost:8000
2. Check CORS settings in backend
3. Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`

**Authentication Not Working:**

- Clear browser localStorage
- Check if token is being saved (DevTools > Application > Local Storage)
- Verify backend JWT settings

## 📈 Future Enhancements

- [ ] Exercise library with images
- [ ] Workout timer and tracking
- [ ] Progress charts and analytics
- [ ] Social features (share routines)
- [ ] Mobile app version
- [ ] Export/Import data
- [ ] Email notifications
- [ ] Multiple user roles
- [ ] Workout history and logs

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ by [Your Name]

## 🙏 Acknowledgments

- FastAPI documentation
- Next.js documentation
- MongoDB documentation
- Tailwind CSS

---

**Happy Coding! 💪🏋️‍♂️**

For questions or issues, please open an issue on GitHub.
