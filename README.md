# Tech Events Platform

A full-stack application for managing and discovering tech events.

## Project Structure

```
tech-events/
├── frontend/           # React + Vite frontend
│   ├── src/           # Source files
│   ├── public/        # Static files
│   └── package.json   # Frontend dependencies
└── backend/           # Node.js + Express backend
    ├── controllers/   # Route controllers
    ├── models/        # Database models
    ├── routes/        # API routes
    ├── middlewares/   # Custom middlewares
    ├── config/        # Configuration files
    └── package.json   # Backend dependencies
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:

   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/tech-events
   JWT_SECRET_KEY=your_jwt_secret_key_here
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=development
   COOKIE_SECRET=your_cookie_secret_here
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

## Running the Application

1. Start MongoDB service
2. Start the backend server (runs on http://localhost:5000)
3. Start the frontend development server (runs on http://localhost:3000)

## Available Scripts

### Backend

- `npm run dev`: Start development server
- `npm start`: Start production server

### Frontend

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## API Documentation

The API documentation is available at `/api-docs` when running the backend server.

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request
