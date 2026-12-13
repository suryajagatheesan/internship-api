\# Internship Management REST API



\## Project Description

The Internship Management REST API is a backend application developed using Node.js, Express.js, and SQLite. It helps manage internship records and student applications.



\## Technologies Used

\- Node.js

\- Express.js

\- SQLite

\- JavaScript

\- REST API



\## Features

\- Create internship records

\- View all internships

\- View internship by ID

\- Update internship details

\- Delete internship records

\- Submit internship applications

\- View all applications

\- API health check

\- Database readiness check

\- Pagination support

\- Request logging and request ID



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/internships | View all internships |

| GET | /api/internships/:id | View internship by ID |

| POST | /api/internships | Create internship |

| PUT | /api/internships/:id | Update internship |

| DELETE | /api/internships/:id | Delete internship |

| POST | /api/internships/applications | Submit application |

| GET | /api/internships/applications | View applications |

| GET | /api/health | Health check |

| GET | /api/ready | Readiness check |



\## Installation



1\. Clone or download the project.

2\. Install dependencies:



```bash

npm install

```



3\. Start the server:



```bash

node server.js

```



4\. Server runs at:



`http://localhost:3000`



\## Testing

The API endpoints were tested successfully using PowerShell requests.



\## Conclusion

This project demonstrates REST API development, database integration, CRUD operations, input validation, and application management.



