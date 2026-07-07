# Quiz Builder

Full-stack quiz creation platform.

## Technologies

### Backend

- Node.js
- Express
- TypeScript
- Prisma
- SQLite

### Frontend

- Next.js
- React
- TypeScript
- Axios


# Project structure
```
quiz-builder/

├── backend/
│
├── frontend/
│
└── README.md
```

# Backend setup


Go to backend:

```bash
cd backend

Install dependencies:

npm install
```

Create database:
```bash
npx prisma migrate dev

Run server:

npm run dev
```
Backend runs on:

http://localhost:5000
# Frontend setup

Go to frontend:
```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```
Frontend runs on:

http://localhost:3000
# API
## Create quiz

POST
```
/quizzes
```
## Get quizzes

GET
```
/quizzes
```
## Get quiz details

GET
```
/quizzes/:id
```
## Delete quiz

DELETE
```
/quizzes/:id
```