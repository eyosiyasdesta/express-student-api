# Student Management REST API

A REST API built with Node.js and Express.js for the CSEC-ASTU Bootcamp. It supports full CRUD on students. Data is stored in memory, so it resets when the server restarts.

## Endpoints

| Method | Path              | Success | Errors   |
| ------ | ----------------- | ------- | -------- |
| GET    | /api/students     | 200     |          |
| GET    | /api/students/:id | 200     | 404      |
| POST   | /api/students     | 201     | 400      |
| PUT    | /api/students/:id | 200     | 400, 404 |
| DELETE | /api/students/:id | 200     | 404      |

Unknown routes return 404. Invalid JSON returns 400. Unexpected errors return 500.

## Run locally

```bash
npm install
node server.js
```

Server runs at http://localhost:3000

## Test with curl

```bash
curl -i -X POST http://localhost:3000/api/students -H "Content-Type: application/json" -d "{\"name\":\"Meron\"}"
```

## Tech

Node.js, Express.js
