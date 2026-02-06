# TaskFlow - Quick Reference Card

## 🚀 Quick Start (5 min)

```bash
# Windows
setup.bat

# Mac/Linux
bash setup.sh

# Then start both servers in separate terminals:
cd backend && dotnet run      # Terminal 1
npm run dev                   # Terminal 2
```

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | https://localhost:5001 |
| API Docs | https://localhost:5001/ (Swagger) |

## 👤 Test Account

After setup, register with:
- Username: `testuser`
- Email: `test@example.com`
- Password: `TestPassword123`

## 📁 Key Files

### Frontend
| File | Purpose |
|------|---------|
| `src/App.tsx` | Main app routing |
| `src/pages/DashboardPage.tsx` | Todo dashboard |
| `src/services/api.ts` | API client |
| `src/context/AuthContext.tsx` | Auth state |
| `src/context/TodoContext.tsx` | Todo state |

### Backend
| File | Purpose |
|------|---------|
| `backend/Program.cs` | App configuration |
| `backend/Controllers/AuthController.cs` | Auth endpoints |
| `backend/Controllers/TodoController.cs` | Todo endpoints |
| `backend/Services/AuthService.cs` | Auth logic |
| `backend/Services/TodoService.cs` | Todo logic |
| `backend/Data/TaskManagerContext.cs` | Database context |

## 🔌 API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
```

### Todos (Auth required)
```
GET    /api/todo
GET    /api/todo/{id}
GET    /api/todo/category/{category}
POST   /api/todo
PUT    /api/todo/{id}
DELETE /api/todo/{id}
```

## 🗄️ Database

**Database:** `TaskManagerDb`
**Server:** `(localdb)\mssqllocaldb`

**Tables:**
- `Users` - User accounts
- `TodoItems` - User's todo items

## 🔑 Environment Variables

### Frontend (src/services/api.ts)
```typescript
const API_BASE_URL = 'https://localhost:5001/api';
```

### Backend (appsettings.json)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=TaskManagerDb;..."
  },
  "Jwt": {
    "Secret": "your-secret-key-min-32-characters",
    "Issuer": "TaskManagerAPI",
    "Audience": "TaskManagerClient",
    "ExpiryMinutes": 1440
  }
}
```

## 📦 Dependencies

### Frontend
```bash
npm install react react-dom react-router-dom axios tailwindcss
```

### Backend
```bash
dotnet add package Microsoft.EntityFrameworkCore
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
dotnet add package BCrypt.Net-Next
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port 5173 in use | `npm run dev -- --port 5174` |
| Port 5001 in use | Change in `launchSettings.json` |
| DB connection fails | Verify SQL Server running |
| CORS error | Check backend CORS config |
| Auth fails | Clear localStorage, re-login |

## 🎯 Features Checklist

- [x] User Registration
- [x] User Login
- [x] Create Todos
- [x] Edit Todos
- [x] Delete Todos
- [x] Mark Complete
- [x] Filter by Status
- [x] Filter by Category
- [x] Search Todos
- [x] Priority Levels
- [x] Due Dates
- [x] Statistics Dashboard
- [x] Responsive Design
- [x] Dark Color Support

## 📊 Tech Stack

**Frontend:**
- React 19 + TypeScript
- Tailwind CSS
- React Router
- Axios
- Lucide Icons

**Backend:**
- ASP.NET Core 8
- Entity Framework Core
- SQL Server
- JWT Auth
- Swagger

## 🚀 Deployment

### Frontend
```bash
npm run build
# Deploy dist/ folder
```

### Backend
```bash
cd backend
dotnet publish -c Release
# Deploy publish/ folder
```

## 📚 Documentation

- `README.md` - Full overview
- `QUICKSTART.md` - Setup guide
- `INTEGRATION.md` - Architecture
- `PROJECT_SUMMARY.md` - Feature details
- `backend/README.md` - Backend docs
- `INDEX.md` - Doc navigation

## 💡 Tips

1. **Development**: Keep both servers running
2. **Testing**: Use Swagger UI for API testing
3. **Styling**: Edit `tailwind.config.ts` for colors
4. **Database**: Use SSMS to view database
5. **Debugging**: Check browser console and terminal

## 🔄 Workflow

```
1. Register → 2. Login → 3. Create Todo → 4. View Dashboard
5. Filter/Search → 6. Edit Todo → 7. Mark Complete → 8. Delete
```

## ⚡ Performance Tips

- Use browser DevTools (F12)
- Check Network tab for API calls
- Monitor Console for errors
- Use React DevTools extension

## 🎨 Customize

### Colors
Edit `tailwind.config.ts` for brand colors

### Layout
Modify components in `src/components/`

### API
Change `src/services/api.ts`

## 📞 Support

1. Check documentation files
2. Review error messages
3. Check browser console (F12)
4. Review terminal output

## ✨ What's Next?

1. ✅ Run setup script
2. ✅ Start both servers
3. ✅ Create an account
4. ✅ Create some tasks
5. ✅ Test all features
6. ✅ Explore the code
7. ✅ Read documentation
8. ✅ Customize/deploy

---

**Quick Access:** `https://localhost:5001/` (Swagger) | `http://localhost:5173` (App)

**Happy Task Managing! 🎉**
