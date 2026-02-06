# Getting Started with TaskFlow

## Quick Start Guide

### 1. Prerequisites Installation

Make sure you have installed:
- **.NET 8.0 SDK** - [Download](https://dotnet.microsoft.com/download)
- **Node.js 18+** - [Download](https://nodejs.org/)
- **SQL Server LocalDB** (included with Visual Studio)
- **Visual Studio 2022** or **VS Code**

### 2. Backend Setup (5 minutes)

```bash
# Navigate to backend folder
cd backend

# Install EF Core CLI (one-time)
dotnet tool install --global dotnet-ef

# Create migrations
dotnet ef migrations add InitialCreate

# Update database
dotnet ef database update

# Run the server
dotnet run
```

✅ Backend will start at `https://localhost:5001`
- Swagger UI: `https://localhost:5001/`

### 3. Frontend Setup (3 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend will start at `http://localhost:5173`

### 4. First Use

1. Open `http://localhost:5173`
2. Click "Create one" to register
3. Enter username, email, and password
4. Start creating tasks!

## API Testing

### Using Swagger UI
- Go to `https://localhost:5001/`
- All endpoints are documented
- Click "Try it out" to test endpoints

### Using cURL

```bash
# Register
curl -X POST https://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"test123"}'

# Login
curl -X POST https://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test123"}'

# Get Todos (use token from login response)
curl -X GET https://localhost:5001/api/todo \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Database

**Connection String:** `(localdb)\mssqllocaldb`
**Database Name:** `TaskManagerDb`

To view database:
- Open SQL Server Management Studio
- Connect to: `(localdb)\mssqllocaldb`
- Find `TaskManagerDb` database

## Common Issues & Solutions

### Port 5173 Already in Use
```bash
npm run dev -- --port 5174
```

### Port 5001 Already in Use
- Edit `Properties/launchSettings.json` in backend
- Change the port number

### Database Migration Failed
```bash
cd backend
dotnet ef database drop
dotnet ef database update
```

### CORS Error
- Verify backend is running
- Check `Program.cs` CORS configuration
- Ensure frontend URL is whitelisted

### Token Invalid
- Token may have expired (24 hours default)
- Re-login to get a new token
- Check browser storage for saved token

## Environment Variables

### Backend (appsettings.json)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=TaskManagerDb;Trusted_Connection=true;TrustServerCertificate=true;"
  },
  "Jwt": {
    "Secret": "your-secret-key-min-32-characters",
    "Issuer": "TaskManagerAPI",
    "Audience": "TaskManagerClient",
    "ExpiryMinutes": 1440
  }
}
```

### Frontend (src/services/api.ts)
```typescript
const API_BASE_URL = 'https://localhost:5001/api';
```

## Project Structure Overview

```
TaskManagerProject/
├── backend/          ← ASP.NET Core API
├── src/              ← React Frontend
│   ├── components/   ← Reusable UI components
│   ├── pages/        ← Page components
│   ├── context/      ← React Context (Auth, Todos)
│   ├── services/     ← API integration
│   ├── types/        ← TypeScript types
│   └── utils/        ← Helper functions
└── package.json
```

## Building for Production

### Frontend
```bash
npm run build
```
Output: `dist/` folder (ready for deployment)

### Backend
```bash
cd backend
dotnet publish -c Release
```
Output: `bin/Release/net8.0/publish/` folder

## Next Steps

1. ✅ Complete initial setup
2. ✅ Test authentication (register/login)
3. ✅ Create a few test tasks
4. ✅ Test filtering and search
5. ✅ Explore API documentation (Swagger)

## Documentation

- **Full README**: See `README.md`
- **Backend API**: Visit `https://localhost:5001/` (Swagger)
- **Backend Details**: See `backend/README.md`

## Need Help?

1. Check the main README.md
2. Review error messages in:
   - Browser console (F12)
   - Terminal output
   - `backend/` folder logs
3. Verify prerequisites are installed
4. Try restarting both servers

---

🎉 **You're ready to use TaskFlow!**
