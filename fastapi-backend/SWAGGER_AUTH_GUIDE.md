# 🔐 How to Use Swagger UI Authentication

## Understanding the OAuth2 Dialog

When you click "Authorize" in Swagger UI, you see a dialog asking for:

- **username** ✅ (Required)
- **password** ✅ (Required)
- **client_id** ❌ (NOT needed - leave empty)
- **client_secret** ❌ (NOT needed - leave empty)

### Why client_id and client_secret?

These fields appear because OAuth2 supports different authentication flows:

1. **Password Flow** (what we're using) - only needs username & password
2. **Client Credentials Flow** - needs client_id & client_secret
3. **Authorization Code Flow** - used by third-party apps

**For our API, you only need username and password!**

---

## ✅ Step-by-Step: How to Authenticate

### Step 1: Register a User

1. Go to http://127.0.0.1:8000/docs
2. Find `POST /auth/register`
3. Click "Try it out"
4. Enter:
   ```json
   {
     "username": "testuser",
     "password": "testpass123"
   }
   ```
5. Click "Execute"
6. You should see: `"User created successfully"`

### Step 2: Login via Swagger UI

1. Click the **"Authorize"** button (🔓 lock icon at top right)
2. In the dialog that appears:
   - **username**: `testuser`
   - **password**: `testpass123`
   - **client_id**: _(leave empty)_
   - **client_secret**: _(leave empty)_
3. Click **"Authorize"**
4. Click **"Close"**
5. The lock icon should now be closed (🔒)

### Step 3: Test Protected Endpoints

Now you can test any protected endpoint:

- `GET /routines/` - Get your routines
- `POST /routines/` - Create a routine
- `GET /workouts/` - Get your workouts
- etc.

---

## 🔧 Alternative: Using curl or Postman

### 1. Get Token via curl:

```bash
curl -X POST "http://127.0.0.1:8000/auth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=testuser&password=testpass123"
```

**Response:**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### 2. Use Token in Requests:

```bash
curl -X GET "http://127.0.0.1:8000/routines/" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

---

## 🐛 Troubleshooting

### Error: "Auth Error: Internal Server Error"

**Cause:** `.env` file missing or has incorrect values

**Solution:**

1. Check `.env` file exists in `fastapi-backend/` directory
2. Verify it contains:
   ```
   AUTH_SECRET=your-secret-key-here-change-this-in-production-min-32-characters
   AUTH_ALGORITHM=HS256
   FRONTEND_URL=http://localhost:3000
   ```
3. Restart the server

### Error: "Could not validate user"

**Cause:** Invalid or expired token

**Solution:**

1. Click "Authorize" again
2. Re-enter username and password
3. Try the request again

### Error: "Username already exists"

**Cause:** User already registered

**Solution:** Use a different username or login with existing credentials

---

## 📝 Quick Reference

| Action                 | Endpoint                                       | Method | Auth Required |
| ---------------------- | ---------------------------------------------- | ------ | ------------- |
| Register               | `/auth/register`                               | POST   | ❌ No         |
| Login                  | `/auth/token`                                  | POST   | ❌ No         |
| Get Routines           | `/routines/`                                   | GET    | ✅ Yes        |
| Create Routine         | `/routines/`                                   | POST   | ✅ Yes        |
| Update Routine         | `/routines/{id}`                               | PUT    | ✅ Yes        |
| Delete Routine         | `/routines/{id}`                               | DELETE | ✅ Yes        |
| Get Workouts           | `/workouts/`                                   | GET    | ✅ Yes        |
| Create Workout         | `/workouts/`                                   | POST   | ✅ Yes        |
| Add Workout to Routine | `/routines/{routine_id}/workouts/{workout_id}` | POST   | ✅ Yes        |

---

## 🎯 Token Details

- **Expiration:** 60 minutes (1 hour)
- **Algorithm:** HS256 (HMAC-SHA256)
- **Token Type:** Bearer
- **Location:** Authorization header

**Token Format:**

```
Authorization: Bearer <token>
```

---

## 🔒 Security Notes

1. **Change AUTH_SECRET in production!**

   - Use a strong, random 32+ character string
   - Never commit it to version control

2. **HTTPS in Production**

   - Always use HTTPS in production
   - Never send passwords over HTTP

3. **Token Storage** (for frontend)
   - Store tokens securely (httpOnly cookies or secure storage)
   - Never store in localStorage for sensitive apps
   - Implement token refresh for long sessions

---

**Need help?** Check `API_TESTING_GUIDE.md` for complete API documentation!
