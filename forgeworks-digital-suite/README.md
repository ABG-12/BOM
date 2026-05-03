# ForgeWorks Digital Suite

A complete starter website inspired by the structure and business intent of service/course-led industrial websites, rebuilt with a modern stack:

- **Frontend:** React + Vite
- **Backend:** Java Spring Boot
- **Database:** MySQL
- **Admin console:** Manage text content, gallery, testimonials, courses, services, contact messages

## Project Structure

```text
forgeworks-digital-suite/
├── frontend/
├── backend/
├── mysql/
└── README.md
```

## Quick Start

### 1) MySQL
Create a database:

```sql
CREATE DATABASE forgeworks_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Optional: import `mysql/init.sql`

### 2) Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

### 3) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## Default Admin Login

- Username: `admin`
- Password: `Admin@123`

> Please change the password before using in production.

## Environment Notes

### Backend configuration
Update in `backend/src/main/resources/application.properties`:
- database URL / username / password
- JWT secret
- file upload path if needed

### Frontend configuration
Update `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## Features

### Public website
- Hero section
- About
- Services
- Courses
- Gallery
- Testimonials
- Contact form

### Admin console
- Login with JWT
- Manage site settings
- Manage courses
- Manage services
- Manage gallery
- Manage testimonials
- View contact messages
- Upload images

## Suggested production improvements
- Add refresh tokens
- Use cloud object storage for images
- Add audit logs
- Add role-based access control
- Add image optimization and CDN
- Add pagination and filtering
- Use Docker Compose for deployment
