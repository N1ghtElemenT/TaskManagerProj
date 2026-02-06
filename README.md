# TaskFlow - Full-Stack ToDo List Application

A professional, fully-functional ToDo list application built with ASP.NET Core backend and React TypeScript frontend.

## 🚀 Features

### Authentication
- User registration with email validation
- JWT-based authentication
- Secure password hashing with BCrypt
- Token-based API authorization

### Todo Management
- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- Set priority levels (Low, Medium, High)
- Assign due dates
- Categorize todos
- Search and filter functionality

### User Interface
- Professional, responsive design
- Real-time task statistics
- Advanced filtering (active, completed, by category)
- Search functionality
- Mobile-friendly layout
- Beautiful gradient backgrounds
- Intuitive task management

### Backend Features
- RESTful API with Swagger documentation
- Entity Framework Core for database management
- SQL Server integration
- Exception handling middleware
- CORS support
- Clean architecture with services and controllers

## 📁 Project Structure

```
TaskManagerProject/
├── backend/                          # ASP.NET Core Backend
│   ├── Models/                       # Data models
│   ├── Controllers/                  # API controllers
│   ├── Services/                     # Business logic
│   ├── Data/                         # Database context
│   ├── Middleware/                   # Custom middleware
│   ├── Program.cs                    # Application startup
│   └── appsettings.json
├── src/                              # React Frontend
│   ├── components/                   # Reusable components
│   ├── pages/                        # Page components
│   ├── services/                     # API integration
│   ├── context/                      # React context
│   ├── types/                        # TypeScript types
│   └── utils/                        # Utility functions
├── package.json
├── tailwind.config.ts
└── index.html
```

## 🛠️ Quick Start

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

### Prerequisites
- .NET 8.0 SDK
- Node.js 18+
- SQL Server LocalDB
- npm or yarn

### Backend Setup
```bash
cd backend
dotnet ef migrations add InitialCreate
dotnet ef database update
dotnet run
```

### Frontend Setup
```bash
npm install
npm run dev
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Todos (Requires JWT Token)
- `GET /api/todo` - Get all todos
- `GET /api/todo/{id}` - Get a specific todo
- `GET /api/todo/category/{category}` - Get todos by category
- `POST /api/todo` - Create a new todo
- `PUT /api/todo/{id}` - Update a todo
- `DELETE /api/todo/{id}` - Delete a todo

## 🎨 Technologies

**Frontend:**
- React 19.2
- TypeScript
- Tailwind CSS
- React Router
- Axios
- Lucide React Icons

**Backend:**
- ASP.NET Core 8.0
- Entity Framework Core
- SQL Server
- JWT Authentication
- Swagger/OpenAPI

## 📝 Features Detail

### Authentication
- Secure registration with email
- Login with username/password
- JWT token generation
- Automatic logout on token expiry

### Task Management
- Create tasks with title, description
- Set priority levels (Low, Medium, High)
- Assign due dates
- Add categories
- Mark as complete/incomplete
- Edit and delete tasks
- Search by title or description
- Filter by status or category

### User Interface
- Dashboard with task statistics
- Real-time task counter
- Responsive design for all devices
- Professional color scheme
- Smooth animations
- Intuitive controls

## 🔒 Security

- Passwords hashed with BCrypt
- JWT tokens with expiration
- CORS protection
- Input validation
- SQL injection prevention
- Exception handling

## 📖 Documentation

- [QUICKSTART.md](./QUICKSTART.md) - Quick setup guide
- [backend/README.md](./backend/README.md) - Backend documentation
- Swagger API Docs: `https://localhost:5001/` (when backend is running)

## 🚀 Deployment

### Frontend Build
```bash
npm run build
```

### Backend Publish
```bash
cd backend
dotnet publish -c Release
```

## 📦 Dependencies

All dependencies are automatically installed via:
- `npm install` (frontend)
- `dotnet restore` (backend)

## 🐛 Troubleshooting

See [QUICKSTART.md](./QUICKSTART.md#need-help) for common issues and solutions.

## 🎯 Next Steps

1. Follow the [QUICKSTART.md](./QUICKSTART.md)
2. Register an account
3. Create your first task
4. Explore filtering and search
5. Check API documentation at Swagger UI

---

**Happy Task Managing! 🎉**

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
