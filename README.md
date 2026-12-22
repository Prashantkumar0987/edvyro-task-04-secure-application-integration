
# InternHub – Responsive Internship Board

## Project Overview

InternHub is a responsive internship listing website developed using HTML, CSS and JavaScript.

It helps students explore fictional internship opportunities across multiple domains.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Git and GitHub

## Features

- Responsive mobile, tablet and desktop design
- Internship listing cards
- Live search functionality
- Domain-based filtering
- Work-mode filtering
- Combined search and filters
- Internship details dialog
- Application form with validation
- Empty state
- Loading state
- Error and retry state
- Keyboard accessibility
- Reduced-motion support

## Internship Domains

1. Full Stack Development
2. UI/UX
3. Data Analytics
4. Cyber Security

## Project Structure

responsive-internship-board/
│
├── index.html
├── style.css
├── script.js
└── README.md

## How to Run

1. Clone this repository.
2. Open the folder in VS Code.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.

## Testing Error State

Open the website with:

?demoError=1

This demonstrates the error and retry functionality.

## Data Source

The project uses five fictional internship records
provided in the EdVyro project pack.

## Application Form

The application form is a frontend demonstration.
No real applications are transmitted or stored.

## Screenshots

Add screenshots of:
- Desktop homepage
- Mobile homepage
- Search results
- Filtered results
- Internship details

## Live Demo

Add your deployed website URL here.

## GitHub Repository

[Add your GitHub repository URL here.](https://github.com/Prashantkumar0987/responsive-internship-board.git)

## Author

Prashant Kumar

## Screenshots

### Desktop Homepage
![Desktop](c:\Users\prash\OneDrive\Pictures\Screenshots\desktop.png.png)

### Mobile Homepage
![Mobile](c:\Users\prash\OneDrive\Pictures\Screenshots\mobile.png.jpeg )

### Search Results
![Search](c:\Users\prash\OneDrive\Pictures\Screenshots\search,domain.png.png)

### Filtered Results
![Filter](c:\Users\prash\OneDrive\Pictures\Screenshots\search,domain.png.png)

### Internship Details
![Details](c:\Users\prash\OneDrive\Pictures\Screenshots\details.png.png)

## Live Demo
https://prashantkumar0987.github.io/responsive-internship-board/



# Backend – REST API Documentation

## Overview

The InternHub backend is a RESTful API developed using Node.js, Express.js and SQLite. It supports internship management through CRUD operations, input validation and pagination.

## Technologies

- Node.js
- Express.js
- SQLite
- Better-SQLite3
- JavaScript
- Postman

## Installation

```bash
git clone https://github.com/Prashantkumar0987/responsive-internship-board.git

cd responsive-internship-board/backend

npm install
```

## Environment Configuration

Create a `.env` file inside the backend folder:

```env
PORT=5000
NODE_ENV=development
DATABASE_PATH=./internships.db
```

## Run the Application

Start development server:

```bash
npm run dev
```

Start production server:

```bash
npm start
```

API Base URL:

`http://localhost:5000`

## Database Setup

The project uses SQLite with Better-SQLite3.

The database table is automatically created using:

`database/schema.sql`

To insert sample internship records:

```bash
npm run seed
```

Five sample internship records are included.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Get all internships |
| GET | `/api/internships/:id` | Get internship by ID |
| POST | `/api/internships` | Create internship |
| PUT | `/api/internships/:id` | Update internship |
| DELETE | `/api/internships/:id` | Delete internship |
| GET | `/api/health` | Database health check |

## Pagination

Example:

`GET /api/internships?page=1&limit=5`

Response includes:

- Current page
- Records per page
- Total records
- Total pages

Maximum page limit: 100 records.

## POST Request Example

Endpoint:

`POST /api/internships`

Content-Type: `application/json`

```json
{
  "title": "Backend Developer Intern",
  "company": "Example Technologies",
  "domain": "Full Stack Development",
  "location": "Remote",
  "work_mode": "Remote",
  "description": "Work with Node.js and Express.",
  "stipend": "8000/month",
  "duration": "3 Months",
  "skills": "Node.js, Express, SQLite"
}
```

## PUT Request Example

Endpoint:

`PUT /api/internships/INT001`

Use the same JSON structure as the POST example, with updated values.

## DELETE Request Example

`DELETE /api/internships/INT001`

## Validation

The API validates:

- Required fields
- Text data types
- Allowed work modes: Remote, Hybrid and On-site
- Optional field data types
- Pagination parameters

## HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request data |
| 404 | Internship not found |
| 500 | Internal server error |

## Health Check

`GET /api/health`

Checks whether the API and SQLite database are working.

## Testing

CRUD operations and API endpoints were tested locally using Postman.

## Repository

https://github.com/Prashantkumar0987/responsive-internship-board

## Author

Prashant Kumar