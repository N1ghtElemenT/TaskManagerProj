# TaskFlow Integration Guide

## Architecture Overview

This guide explains how the frontend and backend work together to create a seamless ToDo application.

```
┌─────────────────────────────────────────────────────────────┐
│                     Web Browser                              │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           React + TypeScript Application              │   │
│  │  ┌─────────────┐  ┌──────────┐  ┌──────────────┐    │   │
│  │  │   Components │  │  Context │  │   Services   │    │   │
│  │  │  (UI Layers) │  │ (State)  │  │ (API Calls)  │    │   │
│  │  └─────────────┘  └──────────┘  └──────────────┘    │   │
│  └────────────────────────┬─────────────────────────────┘   │
└───────────────────────────┼───────────────────────────────────┘
                            │
                    (HTTP/HTTPS)
                    Port 5173 (dev)
                            │
┌───────────────────────────┼───────────────────────────────────┐
│                 Server (localhost:5001)                       │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │      ASP.NET Core 8.0 Application                    │   │
│  │  ┌──────────────┐  ┌──────────┐  ┌────────────────┐ │   │
│  │  │ Controllers  │  │ Services │  │ Entity Manager │ │   │
│  │  │ (API Routes) │  │(Business)│  │  (ORM)         │ │   │
│  │  └──────────────┘  └──────────┘  └────────────────┘ │   │
│  └──────────────────────────┬───────────────────────────┘   │
│                             │                                 │
│                    (DbContext)                                │
│                             │                                 │
│  ┌──────────────────────────┴───────────────────────────┐   │
│  │         SQL Server Database                          │   │
│  │  ┌──────────────┐  ┌──────────────────────────────┐ │   │
│  │  │  Users Table │  │   TodoItems Table            │ │   │
│  │  ├──────────────┤  ├──────────────────────────────┤ │   │
│  │  │ Id           │  │ Id                           │ │   │
│  │  │ Username     │  │ Title                        │ │   │
│  │  │ Email        │  │ Description                  │ │   │
│  │  │ PasswordHash │  │ Priority                     │ │   │
│  │  │ CreatedAt    │  │ DueDate                      │ │   │
│  │  │ IsActive     │  │ IsCompleted                  │ │   │
│  │  └──────────────┘  │ Category                     │ │   │
│  │                    │ UserId (Foreign Key)         │ │   │
│  │                    └──────────────────────────────┘ │   │
│  └───────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
User Registration/Login
         ↓
    React Form
         ↓
  ApiService.register()
  ApiService.login()
         ↓
  POST /api/auth/register
  POST /api/auth/login
         ↓
  AuthController receives request
         ↓
  AuthService validates & creates user
         ↓
  BCrypt hashes password
         ↓
  JWT token generated
         ↓
  Response: Token + User Data
         ↓
  AuthContext stores token & user
         ↓
  Token saved to localStorage
         ↓
  Token added to API headers
         ↓
  User redirected to Dashboard
```

## Todo Management Flow

```
User Creates/Updates/Deletes Todo
         ↓
    React Form
         ↓
  TodoContext actions
         ↓
  ApiService.createTodo()
  ApiService.updateTodo()
  ApiService.deleteTodo()
         ↓
  POST/PUT/DELETE /api/todo
  Authorization: Bearer {token}
         ↓
  TodoController receives request
         ↓
  Extracts User ID from JWT token
         ↓
  TodoService performs operation
         ↓
  Database is updated
         ↓
  Response: Updated/Created/Deleted Todo
         ↓
  TodoContext updates local state
         ↓
  UI re-renders with new data
```

## Frontend Data Flow

```
┌─────────────────────────────────────────┐
│      DashboardPage Component            │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │   useAuth() Hook                 │  │
│  │   - Gets user info               │  │
│  │   - Manages authentication       │  │
│  └──────────────────────────────────┘  │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │   useTodos() Hook                │  │
│  │   - Gets all todos               │  │
│  │   - Handles CRUD operations      │  │
│  │   - Manages loading/error states │  │
│  └──────────────────────────────────┘  │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │   Components Rendered             │  │
│  │   - Header (logout, user info)   │  │
│  │   - Stats (totals, active, done) │  │
│  │   - Filter Controls              │  │
│  │   - Todo List                    │  │
│  │   - Todo Form (modal)            │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
         ↓
    User Interactions
         ↓
    State Updates
         ↓
    Re-renders UI
```

## Backend Request Processing

```
HTTP Request arrives
         ↓
  Middleware Pipeline:
  - CORS checking
  - Exception handling setup
         ↓
  Authentication Middleware:
  - Extracts JWT token
  - Validates token signature
  - Verifies expiration
  - Sets user claims
         ↓
  Authorization Check:
  - [Authorize] attribute checked
  - If no token → 401 Unauthorized
         ↓
  Route Matching:
  - Finds appropriate controller
  - Finds appropriate action
         ↓
  Model Binding:
  - JSON deserialized to objects
  - Validation performed
         ↓
  Controller Action Executes:
  - Gets UserId from claims
  - Calls appropriate service
         ↓
  Service Executes:
  - Performs business logic
  - Validates data
  - Calls DbContext
         ↓
  DbContext:
  - Builds SQL queries
  - Executes against database
  - Returns results
         ↓
  Response Serialized:
  - Objects → JSON
         ↓
  Response Sent to Client
```

## API Communication

### Request Structure

```typescript
// All authenticated requests include:
headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIs...'
}

// Example todo creation:
POST /api/todo
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": 2,
  "dueDate": "2024-01-25T00:00:00Z",
  "category": "Shopping"
}
```

### Response Structure

```typescript
// Success Response
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "isCompleted": false,
  "priority": 2,
  "dueDate": "2024-01-25T00:00:00Z",
  "createdAt": "2024-01-20T10:30:00Z",
  "updatedAt": null,
  "category": "Shopping",
  "userId": 1
}

// Error Response
{
  "message": "Todo not found",
  "detail": "The requested todo does not exist"
}
```

## State Management

### Authentication State (AuthContext)

```typescript
{
  user: {
    id: number,
    username: string,
    email: string,
    createdAt: string
  },
  token: string | null,
  isAuthenticated: boolean,
  loading: boolean,
  error?: string,
  
  // Functions:
  login(username, password),
  register(username, email, password),
  logout()
}
```

### Todo State (TodoContext)

```typescript
{
  todos: TodoItem[],
  loading: boolean,
  error?: string,
  
  // Functions:
  fetchTodos(),
  addTodo(todo),
  updateTodo(id, updates),
  deleteTodo(id),
  toggleTodo(id)
}
```

## Error Handling

### Frontend Error Handling

```
API Error
  ↓
  ├─ 401 Unauthorized
  │   ├─ Clear token
  │   ├─ Clear user
  │   └─ Redirect to login
  │
  ├─ 404 Not Found
  │   └─ Show error message
  │
  ├─ 400 Bad Request
  │   └─ Show validation errors
  │
  └─ 500 Server Error
      └─ Show generic error
         (log details to console)
```

### Backend Error Handling

```
Exception Thrown
  ↓
ExceptionHandlingMiddleware
  ↓
  ├─ Log error
  ├─ Format response
  └─ Send 500 Internal Server Error
```

## Security Implementation

### Token Generation

```
User Credentials
  ↓
Verify with BCrypt
  ↓
Create JWT Claims:
  - NameIdentifier (UserId)
  - Name (Username)
  - Email
  ↓
Sign with Secret Key (HMAC-SHA256)
  ↓
Add Expiration (24 hours)
  ↓
Return to Client
```

### Token Validation

```
Request Received
  ↓
Extract Token from Header
  ↓
Validate Signature
  ↓
Check Expiration
  ↓
Extract Claims
  ↓
Set User Principal
```

## Real-Time Updates

While this app doesn't use WebSockets, it provides real-time feel through:

1. **Optimistic Updates**: UI updates before server response
2. **Immediate Refetch**: Refreshes data after operations
3. **Auto-Refresh**: Can be configured to poll server

## Performance Considerations

1. **Frontend**
   - Components memoized where appropriate
   - Efficient re-renders
   - Lazy loading ready (can be added)

2. **Backend**
   - EF Core tracking optimization
   - Indexed database queries
   - CORS headers cached

3. **Network**
   - JWT reduces database lookups
   - JSON payload compression possible
   - Can be deployed with CDN

## Deployment Architecture

```
┌──────────────────────────────────────────────────┐
│         Internet / Users                         │
└──────────────────────────────────────────────────┘
                     ↓
        ┌────────────────────────────┐
        │   CDN (Optional)           │
        │   - Static files cached    │
        └────────────────────────────┘
                     ↓
        ┌────────────────────────────┐
        │   Frontend Hosting         │
        │   - Vercel / Netlify       │
        │   - Static files (React)   │
        └────────────────────────────┘
                     ↓
        ┌────────────────────────────┐
        │   API Gateway (Optional)   │
        │   - Rate limiting          │
        │   - Monitoring             │
        └────────────────────────────┘
                     ↓
        ┌────────────────────────────┐
        │   Backend Server           │
        │   - Azure App Service      │
        │   - AWS EC2 / ECS          │
        │   - Heroku                 │
        └────────────────────────────┘
                     ↓
        ┌────────────────────────────┐
        │   Database Server          │
        │   - Azure SQL Database     │
        │   - AWS RDS                │
        │   - SQL Server             │
        └────────────────────────────┘
```

## Troubleshooting Integration Issues

### Frontend Can't Reach Backend

1. Verify backend is running on port 5001
2. Check `API_BASE_URL` in `src/services/api.ts`
3. Verify CORS is configured in backend
4. Check browser console for exact error

### Authentication Not Working

1. Verify JWT secret is consistent
2. Check token is being stored in localStorage
3. Verify token is being sent in Authorization header
4. Check token expiration time

### Database Not Updating

1. Verify SQL Server is running
2. Check connection string
3. Review migrations have been applied
4. Check EF Core doesn't have exceptions

### CORS Errors

Frontend error: `Access to XMLHttpRequest blocked by CORS policy`

Solution:
```csharp
// In backend Program.cs
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", builder =>
    {
        builder
            .WithOrigins("http://localhost:5173", "http://localhost:3000")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
    });
});
```

## Further Enhancement Ideas

1. **Real-time Updates**: Add SignalR for live notifications
2. **Caching**: Implement Redis for improved performance
3. **Pagination**: Add to large todo lists
4. **Offline Support**: Add service workers
5. **Push Notifications**: Remind users of due tasks
6. **Drag & Drop**: Reorder todos visually
7. **Collaboration**: Share todos with others
8. **Analytics**: Track productivity metrics

---

This architecture provides a solid, scalable foundation for the TodoFlow application!
