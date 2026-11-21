# Library Management System

A full-stack web application for managing and browsing a library's book collection. The system provides a patron-facing catalog where users can browse books, search by title or author, filter by genre, sort results and view individual book details.

## Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- CSS
- Axios
- React Router

**Backend**
- NestJS
- TypeScript
- Prisma ORM

**Database**
- PostgreSQL
- Neon Database

## Features

### Book Catalog
- Browse available books in a responsive grid layout.
- View individual book details.
- Display book information, including title, author, ISBN, genre and available copies.

### Search and Filtering
- Live search by book title or author.
- Debounced search to reduce unnecessary API requests.
- Filter books by genre.
- Sort books by title or author in ascending and descending order.

### User Experience
- Responsive layouts for desktop, tablet and mobile devices.
- Skeleton loading states while books are being fetched.
- Graceful loading, error and empty states.

### Backend API
- REST API built with NestJS.
- Book and genre management endpoints.
- User registration and login endpoints.
- PostgreSQL database integration through Prisma.

## Database Schema

The database contains three main models:

- **User:** Stores user information, including name, unique email and role.
- **Genre:** Stores book categories with unique names and slugs.
- **Book:** Stores book details, ISBN, copy counts and its associated genre.

The `Role` enum defines two user roles: `PATRON` and `LIBRARIAN`.

### Schema Decisions

The database uses a relational structure to maintain data consistency and reduce duplication.

The `Book` model contains a `genreId` foreign key that references the `id` field in the `Genre` model. This creates a one-to-many relationship: one genre can have multiple books, while each book belongs to one genre.

Storing genres separately avoids repeating genre names in every book record. It also makes it easier to update genre information and maintain referential integrity.

Unique constraints on user emails, genre names, genre slugs and book ISBNs help prevent duplicate records.

## Project Structure

```text
library-management-system/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   └── prisma/
│   └── package.json
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Prerequisites

Before running the application, ensure you have:

- Node.js and npm installed.
- A PostgreSQL database (a Neon PostgreSQL database can also be used).
- Git installed.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ruthie-jk/library-management-system.git
cd library-management-system
```

### 2. Set Up the Backend

Navigate to the API directory:

```bash
cd api
npm install
```

Create a `.env` file inside the `api/` directory and configure your database connection:

```env
DATABASE_URL="your_postgresql_connection_string"
```

Generate the Prisma client:

```bash
npx prisma generate
```

Apply the existing database migrations:

```bash
npx prisma migrate deploy
```

Seed the database with sample genres and books:

```bash
npx prisma db seed
```

Start the backend development server:

```bash
npm run start:dev
```

The API runs at:

`http://localhost:3000`

### 3. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## Running the Application

Both the backend and frontend development servers must be running simultaneously.

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

## Building for Production

Build the backend from the `api/` directory:

```bash
npm run build
```

Build the frontend from the `client/` directory:

```bash
npm run build
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Retrieve books |
| GET | `/books/:id` | Retrieve a specific book |
| POST | `/books` | Create a book |
| PATCH | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |
| GET | `/genres` | Retrieve genres |
| GET | `/genres/:id` | Retrieve a specific genre |
| POST | `/genres` | Create a genre |
| PATCH | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre |
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |

## Notes

- Environment files containing credentials should never be committed to version control.
- Database migrations are stored in `api/prisma/migrations/`.
- Sample data can be populated using the Prisma seed script.

## Author

**Ruthie JK**

GitHub: [@ruthie-jk](https://github.com/ruthie-jk)
