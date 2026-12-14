# HRMS Portal

A Node.js, Express, and MongoDB backend API for managing employee records.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express (`^5.3.0`)
- **Database:** MongoDB with Mongoose (`^9.13.4`)
- **Middleware:** `express.json()`, `body-parser` (`^2.4.0`)

## Project Structure

```text
HRMS-portal/
├── index.js                                  # Application entry point (port 3000)
├── package.json
└── src/
    ├── app.js                                # Express app setup and middleware
    ├── config/
    │   └── db.config.js                      # MongoDB connection configuration
    ├── controller/
    │   └── employee.controller.js            # Employee route handlers
    ├── model/
    │   └── employee/
    │       └── employee.model.js             # Mongoose Employee schema & model
    └── routes/
        ├── routes.js                         # Root API router (/api)
        └── employee/
            └── employee.route.js             # Employee routes (/api/employee)
```

## Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://localhost:27017`

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start MongoDB:**

   Ensure your local MongoDB instance is running on port `27017`. The application connects to:

   ```text
   mongodb://localhost:27017/hrms-portal
   ```

3. **Run the server:**

   ```bash
   node index.js
   ```

   The server starts on `http://localhost:3000`.

## Data Model

**Employee** (`employees` collection in `src/model/employee/employee.model.js`):

| Field | Type | Required |
| --- | --- | --- |
| `emp_name` | `String` | Yes |
| `emp_email` | `String` | Yes |
| `emp_number` | `Number` | Yes |

## API Endpoints

### Root

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health/welcome check (`{ "message": "welcome to backend" }`) |

### Employee (`/api/employee`)

| Method | Endpoint | Description | Query / Body / Params |
| --- | --- | --- | --- |
| `POST` | `/api/employee/create-employee` | Create a new employee | Body: `emp_name`, `emp_email`, `emp_number` |
| `GET` | `/api/employee/retrieve-employees` | Retrieve all employees | — |
| `GET` | `/api/employee/retrieve-employee/:id` | Retrieve a single employee by ID | Param: `id` |
| `PUT` | `/api/employee/update-employee/:id` | Replace an employee record by ID | Param: `id`; Body: `emp_name`, `emp_email`, `emp_number` |
| `DELETE` | `/api/employee/delete-employee/:id` | Delete an employee by ID | Param: `id` |
| `GET` | `/api/employee/employee-pagination` | Retrieve paginated employees | Query: `page` (default `1`), `limit` (default `10`) |
| `GET` | `/api/employee/search-employees-name` | Search employees by name | Query: `search` |

### Response Format

All `/api/employee` endpoints return JSON responses in the following structure:
 
```json
{
  "message": "string",
  "status": true,
  "data": {}
}
```

The pagination endpoint (`GET /api/employee/employee-pagination`) additionally includes a `pagination` object:

```json
{
  "currentPage": 1,
  "limit": 10,
  "totalRecords": 0,
  "totalPages": 0
}
```

## License

ISC
