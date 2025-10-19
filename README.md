# Todo Application Backend

A full-stack todo application with authentication, authorization, and advanced features.

## Features

- User authentication with JWT
- Role-based access control (Admin, Manager, User)
- Advanced todo management with filtering, sorting, pagination
- Bulk operations
- Comprehensive testing
- Security best practices

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- Mocha/Chai for testing

## Setup Instructions

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env` file based on `.env.example`
4. Start MongoDB
5. Run the server: `npm run dev`

## API Documentation

### Authentication Endpoints
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- POST `/api/auth/refresh-token` - Refresh JWT token
- GET `/api/auth/profile` - Get user profile
- PUT `/api/auth/profile` - Update profile
- POST `/api/auth/change-password` - Change password
- DELETE `/api/auth/account` - Delete account

### Todo Endpoints
- GET `/api/todos` - Get todos with filtering
- POST `/api/todos` - Create todo
- GET `/api/todos/:id` - Get single todo
- PUT `/api/todos/:id` - Update todo
- DELETE `/api/todos/:id` - Delete todo
- PATCH `/api/todos/bulk/update` - Bulk update
- POST `/api/todos/bulk/delete` - Bulk delete
- POST `/api/todos/:id/comments` - Add comment

### User Management (Admin only)
- GET `/api/users` - Get all users
- GET `/api/users/:id` - Get user by ID
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

## Testing

Run tests: `npm test`
Run tests with coverage: `npm run test:coverage`

## Environment Variables

See `.env.example` for all required environment variables.