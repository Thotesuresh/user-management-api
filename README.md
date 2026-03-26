# User Management REST API

## Tech Stack
- Node.js
- Express.js

## Features
- Create user (POST /users)
- Get all users with search & sort (GET /users)
- Get user by ID (GET /users/:id)
- Update user (PUT /users/:id)
- Delete user (DELETE /users/:id)

## How to Run

1. Install dependencies:
npm install

2. Run server:
node index.js

3. Server runs at:
http://localhost:3000

## Query Examples

- Search:
GET /users?search=suresh

- Sort:
GET /users?sort=name&order=asc