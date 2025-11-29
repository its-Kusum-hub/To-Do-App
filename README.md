# Todo Application Backend

A RESTful API backend for a todo application built with Node.js, Express, and MongoDB.

## Features

- Basic CRUD operations (Create, Read, Update, Delete)
- Task categories and tags
- Priority levels (low, medium, high)
- Due dates
- Status management (pending/completed)
- Input validation
- Error handling
- CORS support
- Filtering and querying capabilities

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- express-validator for validation
- dotenv for environment variables
- cors for cross-origin requests

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env` file in the root directory with the following:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todo-app
NODE_ENV=development
```

3. Start MongoDB:
```bash
# If using local MongoDB
mongod
```

4. Run the application:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api/todos
```

### 1. Get All Todos
**GET** `/api/todos`

Query parameters (optional):
- `status` - Filter by status (pending/completed)
- `priority` - Filter by priority (low/medium/high)
- `category` - Filter by category
- `tag` - Filter by tag

**Example:**
```bash
GET /api/todos?status=pending&priority=high
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

### 2. Get Single Todo
**GET** `/api/todos/:id`

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Complete project",
    "description": "Finish the todo backend",
    "category": ["work"],
    "tags": ["urgent"],
    "priority": "high",
    "dueDate": "2024-12-31",
    "status": "pending",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### 3. Create New Todo
**POST** `/api/todos`

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the todo backend",
  "category": ["work"],
  "tags": ["urgent", "important"],
  "priority": "high",
  "dueDate": "2024-12-31",
  "status": "pending"
}
```

**Required fields:**
- `title` (string, max 100 characters)

**Optional fields:**
- `description` (string, max 500 characters)
- `category` (array of strings)
- `tags` (array of strings)
- `priority` (enum: low, medium, high - default: medium)
- `dueDate` (ISO date string)
- `status` (enum: pending, completed - default: pending)

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

### 4. Update Todo
**PUT** `/api/todos/:id`

**Request Body:**
Same as Create Todo (all fields optional)

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

### 5. Delete Todo
**DELETE** `/api/todos/:id`

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully",
  "data": {}
}
```

### 6. Toggle Todo Status
**PATCH** `/api/todos/:id/status`

Toggles between pending and completed status.

**Response:**
```json
{
  "success": true,
  "data": {...}
}
```

## Example Usage with cURL

### Create a todo:
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "category": ["personal"],
    "tags": ["shopping"],
    "priority": "medium",
    "dueDate": "2024-12-25"
  }'
```

### Get all todos:
```bash
curl http://localhost:5000/api/todos
```

### Get todos with filters:
```bash
curl "http://localhost:5000/api/todos?status=pending&priority=high"
```

### Update a todo:
```bash
curl -X PUT http://localhost:5000/api/todos/TODO_ID \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated title",
    "priority": "low"
  }'
```

### Toggle status:
```bash
curl -X PATCH http://localhost:5000/api/todos/TODO_ID/status
```

### Delete a todo:
```bash
curl -X DELETE http://localhost:5000/api/todos/TODO_ID
```

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Server Error

**Error Response Format:**
```json
{
  "success": false,
  "message": "Error message here",
  "errors": [...]
}
```

## Project Structure

```
todo-backend/
├── src/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   └── todoController.js  # Business logic
│   ├── middleware/
│   │   └── errorHandler.js    # Error handling middleware
│   ├── models/
│   │   └── Todo.js            # Mongoose schema
│   ├── routes/
│   │   └── todoRoutes.js      # API routes
│   └── server.js              # Application entry point
├── .env                       # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## License

ISC
