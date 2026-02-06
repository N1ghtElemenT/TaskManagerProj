#!/bin/bash

# TaskFlow - Full Stack Setup Script
# This script sets up both the backend and frontend

echo ""
echo "========================================"
echo "TaskFlow - Full Stack Setup"
echo "========================================"
echo ""

# Check if .NET is installed
if ! command -v dotnet &> /dev/null; then
    echo "ERROR: .NET SDK is not installed or not in PATH"
    echo "Please install .NET 8.0 SDK from https://dotnet.microsoft.com/download"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo ".NET Version:"
dotnet --version
echo ""
echo "Node Version:"
node --version
echo ""

# Setup Backend
echo ""
echo "========================================"
echo "Setting up Backend..."
echo "========================================"
cd backend

echo "Installing EF Core Tools..."
dotnet tool install --global dotnet-ef 2>/dev/null

echo "Creating database migrations..."
dotnet ef migrations add InitialCreate

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to create migrations"
    exit 1
fi

echo "Updating database..."
dotnet ef database update

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to update database"
    exit 1
fi

cd ..

echo "Backend setup completed successfully!"
echo ""

# Setup Frontend
echo ""
echo "========================================"
echo "Setting up Frontend..."
echo "========================================"

echo "Installing npm packages..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install npm packages"
    exit 1
fi

echo "Frontend setup completed successfully!"
echo ""

# Print instructions
echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To start the application:"
echo ""
echo "1. Backend (Terminal 1):"
echo "   cd backend"
echo "   dotnet run"
echo ""
echo "   The API will be available at:"
echo "   https://localhost:5001"
echo "   Swagger UI: https://localhost:5001/"
echo ""
echo "2. Frontend (Terminal 2):"
echo "   npm run dev"
echo ""
echo "   The app will be available at:"
echo "   http://localhost:5173"
echo ""
echo "3. Open your browser and go to: http://localhost:5173"
echo "   Register a new account and start creating tasks!"
echo ""
echo "For more information, see QUICKSTART.md and README.md"
echo ""
