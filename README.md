# Startup Planet API 🚀

A REST API that lets other apps search and filter data on 35 startups by industry, country, continent, funding status and more.

Built with **Node.js and Express**.

---

## Features

- Get all startups, or filter them with **query parameters**
- Filters **stack**, e.g. startups in the USA that have an MVP
- **Search by name** (case-insensitive, partial match)
- **Get one startup by id**
- Filter with **path parameters**, e.g. `/api/country/usa`
- **Input validation** with clear `400` error messages
- **`404` handling** for unknown ids and unknown endpoints
- **CORS enabled**, so other websites and apps can call the API

---

## What I added beyond the course

This project started as a [Scrimba](https://scrimba.com) course project. I then added these improvements myself:

1. **Validation for true/false filters**
   `has_mvp` and `is_seeking_funding` used `JSON.parse`, so a value like `?has_mvp=yes` crashed with a `500` error. They now only accept `true` or `false` (case-insensitive) and return a clear `400` message for anything else.

2. **Get one startup by id** (`GET /api/startups/:id`)
   Returns `400` if the id is not a whole number and `404` if no startup has that id. The route is registered **before** the general `/:field/:term` route, because Express uses the first matching route.

3. **Search by name** (`?search=`)
   Matches startups whose name contains the text, and works together with all other filters.

---

## API endpoints

### Get all startups (with optional filters)

```
GET /api
```

| Query parameter | Example | Description |
|---|---|---|
| `industry` | `?industry=ai` | Exact industry (case-insensitive) |
| `country` | `?country=usa` | Exact country |
| `continent` | `?continent=europe` | Exact continent |
| `is_seeking_funding` | `?is_seeking_funding=true` | `true` or `false` only |
| `has_mvp` | `?has_mvp=false` | `true` or `false` only |
| `search` | `?search=nova` | Name contains the text |

Filters can be combined:

```
GET /api?search=tech&country=usa
→ TechNova AI, Agile Tech
```

### Get one startup by id

```
GET /api/startups/1     → 200, TechNova AI
GET /api/startups/99    → 404, "No startup found with id 99"
GET /api/startups/abc   → 400, "Invalid id..."
```

### Filter with path parameters

```
GET /api/:field/:term
```

`field` must be `country`, `continent` or `industry`.

```
GET /api/country/usa    → startups in the USA
GET /api/city/sydney    → 400, "Search field not allowed..."
```

### Error responses

| Status | When |
|---|---|
| `400 Bad Request` | Invalid input, e.g. `?has_mvp=yes` or `/api/startups/abc` |
| `404 Not Found` | Unknown id or unknown endpoint |

---

## How to run it

1. Install [Node.js](https://nodejs.org).
2. Clone this repository and open the folder in a terminal.
3. Install the packages:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open **http://localhost:8000/api** in your browser.

---

## Project structure

```
server.js                          Starts Express, enables CORS, handles 404s
routes/apiRoutes.js                Maps URLs to controllers (specific routes first)
controllers/getAllData.js          Query parameter filters, validation and search
controllers/getDataById.js         Get one startup by id
controllers/getDataByPathParams.js Path parameter filters with a field whitelist
data/data.js                       The 35 startups
```

---

## Credits

Based on a course project from the [Scrimba](https://scrimba.com) Backend Development Path by Tom Chant. Improvements listed above are my own.

**Yuvitha Suresh**: [LinkedIn](https://www.linkedin.com/in/yuvitha-suresh-a890591b8/) · [GitHub](https://github.com/Yuvitha)
