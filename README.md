# Internship Management REST API

A RESTful API for managing internship records using **Node.js, Express.js, and SQLite**.

## Features

- Create a new internship record
- Get all internship records
- Get an internship by ID
- Update an internship record
- Delete an internship record
- Pagination support
- Input validation
- Persistent data storage using SQLite

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Postman

## Installation

1. Clone the repository:

```bash
git clone https://github.com/suryajagatheesan/internship-api.git
```

2. Navigate to the project folder:

```bash
cd internship-api
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

Server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Get all internships |
| GET | `/api/internships/:id` | Get internship by ID |
| POST | `/api/internships` | Create internship |
| PUT | `/api/internships/:id` | Update internship |
| DELETE | `/api/internships/:id` | Delete internship |

## Internship Status

- Applied
- Interview
- Accepted
- Rejected

## Sample JSON

```json
{
  "name": "Arun",
  "company": "Google",
  "role": "Software Developer",
  "status": "Applied"
}
```

## Pagination Example

`GET /api/internships?page=1&limit=10`

## Author

**Surya Jagatheesan**
