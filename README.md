
# Blog Management Application

A full-stack Blog Management Application built using React, Node.js, Express.js and MySQL.

## Features

 * Add new blogs
 * View all blogs
 * Edit existing blogs
 * Delete blogs
 * Upload and display blog images
 * Store blog details in MySQL

## Technologies Used

Frontend: React, Vite, Axios

Backend: Node.js, Express.js, Multer

Database: MySQL

## Project Setup

### 1. Clone the Repository

"bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd rx-square-blog"

### 2. Setup the Database

Create a MySQL database:

```sql
CREATE DATABASE blog;
```

Import the database structure:

```bash
mysql -u root -p blog < backend/blog.sql
```

### 3. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and enter your MySQL credentials.

Start the backend:

```bash
node index.js
```

Backend runs at `http://localhost:5000`.

### 4. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Environment Variables

The backend uses environment variables for database configuration. Refer to `backend/.env.example` for the required settings.

## Database

The MySQL database contains a `blogs` table to store blog information, including title, description, image and publish date.
