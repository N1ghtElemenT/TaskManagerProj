# Task Manager API

A comprehensive ASP.NET Core backend API for managing todos with JWT authentication.

## Prerequisites

- .NET 8.0 SDK or later
- SQL Server or SQL Server LocalDB
- Visual Studio 2022 or Visual Studio Code

## Setup Instructions

### 1. Install Entity Framework Core CLI (if not already installed)
```bash
dotnet tool install --global dotnet-ef
```

### 2. Create Database and Migrations
```bash
cd backend
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 3. Configure Connection String
Update `appsettings.json` with your SQL Server connection string if needed.

### 4. Configure JWT Secret
Update the `Jwt:Secret` in `appsettings.json` with a secure key (minimum 32 characters).

### 5. Run the API
```bash
dotnet run
```

The API will be available at:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`
- Swagger UI: `https://localhost:5001/`

## API Endpoints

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

## Database Schema

### Users Table
- Id (PK)
- Username (Unique)
- Email (Unique)
- PasswordHash
- CreatedAt
- IsActive

### TodoItems Table
- Id (PK)
- Title
- Description
- IsCompleted
- Priority (1-3)
- DueDate
- CreatedAt
- UpdatedAt
- Category
- UserId (FK)

## Technologies Used

- ASP.NET Core 8.0
- Entity Framework Core
- JWT Authentication
- Swagger/OpenAPI
- BCrypt for password hashing
- SQL Server
