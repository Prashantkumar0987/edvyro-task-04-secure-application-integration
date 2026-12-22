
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



# InternHub – Internship Board REST API

## Project Overview

InternHub is a responsive internship board with a REST API built using Node.js, Express.js and SQLite.

The backend allows users to create, view, update and delete internship records. It also supports pagination and input validation.

## Technologies Used

- Node.js
- Express.js
- SQLite
- Better-SQLite3
- JavaScript
- HTML, CSS and JavaScript (Frontend)
- Postman (API Testing)

## Features

- RESTful API development
- Create internship records
- Get all internships
- Get internship details by ID
- Update internship information
- Delete internship records
- Pagination support
- Input validation
- SQLite database persistence
- API health-check endpoint

## Project Structure

```text
responsive-internship-board/
│
├── backend/
│   ├── database/
│   │   ├── db.js
│   │   └── schema.sql
│   │
│   ├── routes/
│   │   └── internships.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── screenshots/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Prashantkumar0987/responsive-internship-board.git
```

### 2. Navigate to the backend folder

```bash
cd responsive-internship-board/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
DATABASE_PATH=./database/internships.db
```

### 5. Start the backend server

```bash
npm run dev
```

Server URL:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Get all internships |
| GET | `/api/internships/:id` | Get internship by ID |
| POST | `/api/internships` | Create an internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |
| GET | `/api/health` | Check API and database health |

### Pagination Example

```text
GET /api/internships?page=1&limit=5
```

## Database

SQLite is used for persistent data storage.

The internship table contains:

- id
- title
- company
- domain
- location
- work_mode
- description
- stipend
- duration
- skills
- created_at
- updated_at

The database schema is available in `backend/database/schema.sql`.

## API Testing

All CRUD operations were tested using Postman:

- GET – Successfully retrieved internship records.
- POST – Successfully created an internship.
- PUT – Successfully updated an internship.
- DELETE – Successfully deleted an internship.

## Live Project

**Frontend Demo:**  
https://prashantkumar0987.github.io/responsive-internship-board/

**GitHub Repository:**  
https://github.com/Prashantkumar0987/responsive-internship-board

## Author

**Prashant Kumar**

GitHub: https://github.com/Prashantkumar0987