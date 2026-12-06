# Products CRUD — Node.js + Express + PostgreSQL + React

## Structure
```
crud-app/
  server/   Express REST API + pg
  client/   React (Vite)
```

## 1. Database
```bash
createdb crud_db
psql -d crud_db -f server/schema.sql
```

## 2. Server
```bash
cd server
cp .env.example .env      # edit DATABASE_URL if needed
npm install
npm run dev               # http://localhost:5000
```

## 3. Client
```bash
cd client
npm install
npm run dev               # http://localhost:3000
```
Vite proxies `/api` to the server, so no CORS setup is needed in the browser.

## REST API
| Method | Endpoint            | Description     |
|--------|---------------------|-----------------|
| GET    | /api/products       | List all        |
| GET    | /api/products/:id   | Get one         |
| POST   | /api/products       | Create          |
| PUT    | /api/products/:id   | Update          |
| DELETE | /api/products/:id   | Delete          |

Example:
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Keyboard","price":49.9,"description":"Mechanical"}'
```
