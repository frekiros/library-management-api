# Library Management System API

A backend REST API for managing library books and members. Built with **Node.js, Express, MongoDB and Mongoose**. No frontend is included.

## Requirements

- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string
- Postman (for testing)

## Setup

1. Extract the ZIP and open the project folder in your terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and set your MongoDB connection string:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/library_management
   NODE_ENV=development
   ```

   For MongoDB Atlas, replace the URI with your Atlas connection string.

4. Start the development server:

   ```bash
   npm run dev
   ```

   Or run `npm start` for normal startup.

The API is available at `http://localhost:3000`.

## API endpoints

All request bodies must be JSON. In Postman, select **Body → raw → JSON**.

### Books

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/books` | Add a book |
| GET | `/api/books` | List all books |
| GET | `/api/books/:id` | Get one book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

Example `POST /api/books` body:

```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "isbn": "9780061122415",
  "publishedYear": 1988,
  "availability": true
}
```

Example update body (send only the fields you want to change):

```json
{
  "availability": false
}
```

### Members

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/members` | Add a member |
| GET | `/api/members` | List all members |
| GET | `/api/members/:id` | Get one member |
| PUT | `/api/members/:id` | Update a member |
| DELETE | `/api/members/:id` | Delete a member |

Example `POST /api/members` body:

```json
{
  "name": "Sara Ahmed",
  "email": "sara@example.com",
  "phone": "+251911123456"
}
```

Example update body:

```json
{
  "phone": "+251922123456"
}
```

## Postman testing checklist

Set a Postman environment variable named `baseUrl` to `http://localhost:3000`.

1. Create a book with `POST {{baseUrl}}/api/books`.
2. Copy the returned `_id`; use it in `GET`, `PUT` and `DELETE {{baseUrl}}/api/books/:id`.
3. Repeat the same CRUD sequence for members at `/api/members`.
4. Try creating a second book with the same ISBN and a second member with the same email. Both should return **400**.
5. Try invalid values (for example, a future published year or malformed email). They should return **400**.
6. Request a valid-looking but nonexistent MongoDB ID. It should return **404**.
7. Try a malformed JSON body. It should return **400**, not crash the server.

## Validation and error handling

- Required fields and field formats are validated with Mongoose.
- ISBN and email have unique database indexes; duplicate-key errors are converted to HTTP 400.
- Updates run schema validators (`runValidators: true`).
- Invalid MongoDB IDs return HTTP 400.
- Missing records return HTTP 404.
- Async route errors and malformed JSON are handled centrally; bad requests do not terminate the server.

## Response format

Successful responses use JSON with `success: true`. Errors use `success: false` and a useful `message`; validation errors may also include an `errors` array.

## Project structure

```text
library-management-system-api/
├── src/
│   ├── config/db.js
│   ├── middleware/
│   │   ├── asyncHandler.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Book.js
│   │   └── Member.js
│   ├── routes/
│   │   ├── bookRoutes.js
│   │   └── memberRoutes.js
│   ├── utils/validateObjectId.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Push to GitHub

Create an empty repository on GitHub, then run these commands from this project directory:

```bash
git init
git add .
git commit -m "Build library management system API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/library-management-system-api.git
git push -u origin main
```

Do not commit your `.env` file. It contains your database credentials.
