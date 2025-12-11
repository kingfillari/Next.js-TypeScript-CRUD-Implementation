@echo off
echo Setting up Fullstack CRUD Application on Windows...
echo.

REM Step 1: Check Node.js
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Step 2: Create backend
echo Setting up backend...
if not exist backend mkdir backend
cd backend
call npm init -y
call npm install express mongoose cors dotenv
call npm install -D typescript @types/express @types/node @types/cors @types/mongoose ts-node-dev nodemon

REM Create TypeScript config
echo Creating TypeScript configuration...
echo {
echo   "compilerOptions": {
echo     "target": "ES2020",
echo     "module": "commonjs",
echo     "lib": ["ES2020"],
echo     "outDir": "./dist",
echo     "rootDir": "./src",
echo     "strict": true,
echo     "esModuleInterop": true,
echo     "skipLibCheck": true,
echo     "forceConsistentCasingInFileNames": true,
echo     "resolveJsonModule": true
echo   },
echo   "include": ["src/**/*"],
echo   "exclude": ["node_modules", "dist"]
echo } > tsconfig.json

REM Create .env file
echo Creating environment file...
echo MONGODB_URI=mongodb://localhost:27017/crud_db > .env
echo PORT=5000 >> .env
echo NODE_ENV=development >> .env

cd ..

REM Step 3: Setup frontend
echo Setting up frontend...
npx create-next-app@latest frontend --typescript --tailwind --app --no-eslint --yes

cd frontend
call npm install axios react-hook-form @hookform/resolvers zod

REM Create .env.local
echo Creating frontend environment file...
echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > .env.local

cd ..

REM Step 4: Setup root
echo Setting up root configuration...
echo {
echo   "name": "fullstack-crud-app",
echo   "version": "1.0.0",
echo   "private": true,
echo   "scripts": {
echo     "backend": "cd backend && npm run dev",
echo     "frontend": "cd frontend && npm run dev",
echo     "dev": "concurrently -n \"backend,frontend\" -c \"blue,green\" \"npm run backend\" \"npm run frontend\"",
echo     "install-all": "npm install && cd backend && npm install && cd ../frontend && npm install",
echo     "build": "cd backend && npm run build && cd ../frontend && npm run build",
echo     "start": "cd backend && npm start",
echo     "docker:up": "docker-compose up --build",
echo     "docker:down": "docker-compose down"
echo   },
echo   "devDependencies": {
echo     "concurrently": "^8.2.1"
echo   }
echo } > package.json

call npm install concurrently

echo.
echo Setup complete!
echo.
echo Next steps:
echo 1. Start MongoDB service
echo 2. Run: npm run dev
echo.
pause