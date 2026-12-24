# EdVyro Task 04 – Secure Application Integration

## Project Overview

InternHub is a responsive internship board integrated with a Node.js and Express.js backend.

This project focuses on secure application integration, server-side validation, API communication, application form security, and automated testing.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Node.js
- Express.js
- SQLite
- Better-SQLite3
- Git and GitHub

## Key Features

### Frontend
- Responsive internship listing interface.
- Live search and domain filtering.
- Work-mode filtering.
- Internship details dialog.
- Application form with validation.
- API integration.
- Loading, error, and retry states.

### Backend
- RESTful API using Express.js.
- Internship CRUD operations.
- Application submission endpoint.
- Server-side input validation.
- SQLite database integration.
- Pagination support.

## Security Implementation

- Security headers.
- Rate limiting.
- Server-side application validation.
- Input type and required-field checks.
- Invalid request handling.
- Centralized error handling.
- Secure application submission flow.

## Project Structure

```text
edvyro-task-04-secure-application-integration/
│
├── README.md
├── .gitignore
│
└── backend/
    ├── database/
    ├── public/
    ├── routes/
    ├── shared/
    ├── src/
    ├── test/
    ├── package.json
    ├── package-lock.json
    ├── server.js
    └── seed.js
```

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/Prashantkumar0987/edvyro-task-04-secure-application-integration.git
```

Navigate to the backend directory:

```bash
cd edvyro-task-04-secure-application-integration/backend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

For production:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/internships` | Get internships |
| GET | `/api/internships/:id` | Get internship by ID |
| POST | `/api/internships` | Create internship |
| PUT | `/api/internships/:id` | Update internship |
| DELETE | `/api/internships/:id` | Delete internship |
| POST | `/api/applications` | Submit an application |

## Testing

Automated tests are included in the `backend/test/` directory.

Run the tests:

```bash
npm test
```

The test suite covers security functionality and application validation.

**Latest previously reported test result:** 10 passed, 0 failed. Rerun the tests before submission to confirm the current result.

## Security Checklist

- [x] Server-side application validation
- [x] Security headers implementation
- [x] Rate limiting implementation
- [x] Application validation tests
- [x] Security tests
- [x] API integration
- [ ] Final production deployment verification

## Deliverables

1. Integrated frontend and backend project.
2. Automated test suite.
3. Security implementation.
4. Security checklist.

## Repository

https://github.com/Prashantkumar0987/edvyro-task-04-secure-application-integration

## Previous Frontend Demo

https://prashantkumar0987.github.io/responsive-internship-board/

## Author

Prashant Kumar
