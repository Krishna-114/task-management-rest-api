# Task Management REST API

A backend learning project built to understand REST API development, backend fundamentals, and database integration using Node.js.

The project contains two implementations of a Task Management API:

1. **Native HTTP API** – Built using Node.js core HTTP module with an in-memory array.
2. **Express API** – Built using Express.js, MongoDB, and Mongoose for database integration.

## Tech Stack

- Node.js
- JavaScript
- Node.js HTTP Module
- Express.js
- MongoDB
- Mongoose
- Postman
- Git & GitHub

## Project Structure

```text
TASK MANAGEMENT - REST API/
│
├── native-http/
│   └── server.js
│
├── express-api/
│   └── server.js
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Features

### Native HTTP API

- HTTP server creation
- Request and response handling
- REST API fundamentals
- Route parameters
- Query parameters
- CRUD operations
- JSON handling
- HTTP status codes and headers
- Input validation
- Error handling
- In-memory data storage

### Express API

- Express server setup
- RESTful API development
- CRUD operations
- MongoDB database integration
- Mongoose schema and models
- Data validation
- Route parameters
- JSON request handling
- HTTP status codes
- Error handling

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update an entire task |
| PATCH | `/tasks/:id` | Partially update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Task Schema

Each task contains:

| Field | Type | Description |
|---|---|---|
| title | String | Task title (required) |
| status | String | Task status: `pending` or `completed` |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

## Database

- **Native HTTP API:** Uses an in-memory JavaScript array for temporary data storage.
- **Express API:** Uses MongoDB with Mongoose for persistent data storage.

Database name: `TaskManagement`

## Running the Project

Install dependencies:

```bash
npm install
```

Run the Native HTTP API:

```bash
node native-http/server.js
```

Run the Express API:

```bash
node express-api/server.js
```

Make sure your local MongoDB server is running before starting the Express API.

## Testing

API endpoints can be tested using Postman by sending HTTP requests and checking their responses.

## Project Status

🚧 Learning project — currently includes Native HTTP and Express-based REST API implementations. Future improvements may include React frontend integration, authentication, and additional backend features.
ect — backend development in progress.
